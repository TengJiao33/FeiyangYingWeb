import assert from "node:assert/strict";
import heartHandler from "../api/heart.js";

const originalFetch = globalThis.fetch;
const originalUrl = process.env.UPSTASH_REDIS_REST_URL;
const originalToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const originalKvUrl = process.env.KV_REST_API_URL;
const originalKvToken = process.env.KV_REST_API_TOKEN;
const originalVercel = process.env.VERCEL;

let count = 0;
const visitors = new Set();

globalThis.fetch = async (url, options) => {
  const commands = JSON.parse(options.body);
  if (String(url).endsWith("/pipeline")) {
    const visitorHash = commands[1][2];
    return new Response(
      JSON.stringify([
        { result: count ? String(count) : null },
        { result: visitors.has(visitorHash) ? 1 : 0 },
      ]),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }

  assert.equal(commands[0], "EVAL");
  const visitorHash = commands.at(-1);
  const added = visitors.has(visitorHash) ? 0 : 1;
  if (added) {
    visitors.add(visitorHash);
    count += 1;
  }
  return new Response(JSON.stringify({ result: [count, added] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

process.env.UPSTASH_REDIS_REST_URL = "https://redis.example.test";
process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
delete process.env.VERCEL;

const invoke = async (method, headers = {}) => {
  let body = "";
  const responseHeaders = new Map();
  const response = {
    statusCode: 200,
    setHeader(name, value) {
      responseHeaders.set(name.toLowerCase(), value);
    },
    end(value = "") {
      body = value;
    },
  };
  await heartHandler({ method, headers }, response);
  return {
    status: response.statusCode,
    headers: responseHeaders,
    body: body ? JSON.parse(body) : null,
  };
};

try {
  const firstRead = await invoke("GET");
  assert.equal(firstRead.status, 200);
  assert.deepEqual(firstRead.body, { count: 0, liked: false });
  const cookie = firstRead.headers.get("set-cookie").split(";", 1)[0];
  assert.match(cookie, /^fy-heart-visitor=/);

  const firstLike = await invoke("POST", {
    cookie,
    host: "www.feiyangying.com",
    origin: "https://www.feiyangying.com",
  });
  assert.equal(firstLike.status, 200);
  assert.deepEqual(firstLike.body, { count: 1, liked: true, added: true });

  const repeatedLike = await invoke("POST", {
    cookie,
    host: "www.feiyangying.com",
    origin: "https://www.feiyangying.com",
  });
  assert.equal(repeatedLike.status, 200);
  assert.deepEqual(repeatedLike.body, { count: 1, liked: true, added: false });

  const secondVisitor = await invoke("GET");
  assert.deepEqual(secondVisitor.body, { count: 1, liked: false });

  const malformedCookie = await invoke("GET", {
    cookie: "fy-heart-visitor=%E0%A4%A",
  });
  assert.equal(malformedCookie.status, 200);
  assert.match(malformedCookie.headers.get("set-cookie"), /^fy-heart-visitor=/);

  const crossSite = await invoke("POST", {
    host: "www.feiyangying.com",
    origin: "https://example.com",
  });
  assert.equal(crossSite.status, 403);
  assert.equal(count, 1);

  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.KV_REST_API_URL = "https://redis.example.test";
  process.env.KV_REST_API_TOKEN = "test-token";
  const marketplaceVariables = await invoke("GET", { cookie });
  assert.equal(marketplaceVariables.status, 200);
  assert.deepEqual(marketplaceVariables.body, { count: 1, liked: true });

  delete process.env.KV_REST_API_URL;
  delete process.env.KV_REST_API_TOKEN;
  const unavailable = await invoke("GET");
  assert.equal(unavailable.status, 503);

  const disallowed = await invoke("PUT");
  assert.equal(disallowed.status, 405);

  console.log(
    "Heart API checks passed: shared count, duplicate prevention, cookie recovery, origin guard, and fallback.",
  );
} finally {
  globalThis.fetch = originalFetch;
  if (originalUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL;
  else process.env.UPSTASH_REDIS_REST_URL = originalUrl;
  if (originalToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
  else process.env.UPSTASH_REDIS_REST_TOKEN = originalToken;
  if (originalKvUrl === undefined) delete process.env.KV_REST_API_URL;
  else process.env.KV_REST_API_URL = originalKvUrl;
  if (originalKvToken === undefined) delete process.env.KV_REST_API_TOKEN;
  else process.env.KV_REST_API_TOKEN = originalKvToken;
  if (originalVercel === undefined) delete process.env.VERCEL;
  else process.env.VERCEL = originalVercel;
}
