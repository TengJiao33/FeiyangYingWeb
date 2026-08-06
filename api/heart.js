import { createHash, randomUUID } from "node:crypto";

const COOKIE_NAME = "fy-heart-visitor";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const COUNT_KEY = "fy:profile-heart:v1:count";
const VISITORS_KEY = "fy:profile-heart:v1:visitors";

const json = (response, status, body) => {
  response.statusCode = status;
  response.setHeader("Cache-Control", "private, no-store, max-age=0");
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(JSON.stringify(body));
};

const parseCookies = (header = "") =>
  Object.fromEntries(
    header
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const separator = part.indexOf("=");
        if (separator < 0) return [part, ""];
        const rawValue = part.slice(separator + 1);
        try {
          return [part.slice(0, separator), decodeURIComponent(rawValue)];
        } catch {
          return [part.slice(0, separator), rawValue];
        }
      }),
  );

const getVisitor = (request, response) => {
  const cookies = parseCookies(request.headers.cookie);
  const saved = cookies[COOKIE_NAME];
  const visitorId = /^[0-9a-f-]{36}$/i.test(saved || "") ? saved : randomUUID();

  if (visitorId !== saved) {
    const secure = process.env.VERCEL === "1" || request.headers["x-forwarded-proto"] === "https";
    response.setHeader(
      "Set-Cookie",
      `${COOKIE_NAME}=${visitorId}; Path=/; Max-Age=${COOKIE_MAX_AGE}; HttpOnly;${secure ? " Secure;" : ""} SameSite=Lax`,
    );
  }

  return createHash("sha256").update(`feiyang-heart-v1:${visitorId}`).digest("hex");
};

const getRedisConfig = () => {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  )?.replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
};

const runRedis = async (config, path, commands) => {
  const response = await fetch(`${config.url}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result || result.error) {
    throw new Error(result?.error || `Redis request failed with ${response.status}`);
  }
  return result;
};

const isCrossSitePost = (request) => {
  if (request.method !== "POST") return false;
  if (request.headers["sec-fetch-site"] === "cross-site") return true;
  const origin = request.headers.origin;
  const host = request.headers["x-forwarded-host"] || request.headers.host;
  if (!origin || !host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
};

const readHeart = async (config, visitorHash) => {
  const result = await runRedis(config, "/pipeline", [
    ["GET", COUNT_KEY],
    ["SISMEMBER", VISITORS_KEY, visitorHash],
  ]);
  return {
    count: Math.max(0, Number.parseInt(result[0]?.result || "0", 10) || 0),
    liked: Number(result[1]?.result) === 1,
  };
};

const addHeart = async (config, visitorHash) => {
  const script = `
    if redis.call("SISMEMBER", KEYS[1], ARGV[1]) == 1 then
      return {tonumber(redis.call("GET", KEYS[2]) or "0"), 0}
    end
    redis.call("SADD", KEYS[1], ARGV[1])
    local count = redis.call("INCR", KEYS[2])
    return {count, 1}
  `;
  const result = await runRedis(config, "", [
    "EVAL",
    script,
    2,
    VISITORS_KEY,
    COUNT_KEY,
    visitorHash,
  ]);
  const [count, added] = Array.isArray(result.result) ? result.result : [0, 0];
  return {
    count: Math.max(0, Number(count) || 0),
    liked: true,
    added: Number(added) === 1,
  };
};

export default async function handler(request, response) {
  if (!["GET", "POST"].includes(request.method)) {
    response.setHeader("Allow", "GET, POST");
    json(response, 405, { error: "Method not allowed" });
    return;
  }

  if (isCrossSitePost(request)) {
    json(response, 403, { error: "Cross-site request rejected" });
    return;
  }

  const config = getRedisConfig();
  if (!config) {
    json(response, 503, { error: "Heart storage is not configured" });
    return;
  }

  const visitorHash = getVisitor(request, response);
  try {
    const state =
      request.method === "POST"
        ? await addHeart(config, visitorHash)
        : await readHeart(config, visitorHash);
    json(response, 200, state);
  } catch (error) {
    console.error("[heart-api] Redis request failed", error);
    json(response, 503, { error: "Heart counter is temporarily unavailable" });
  }
}
