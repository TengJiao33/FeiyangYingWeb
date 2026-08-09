import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import heartHandler from "../api/heart.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number.parseInt(process.argv[2] || "4173", 10);
const host = "127.0.0.1";

const contentTypes = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff2": "font/woff2",
};

const resolveRequest = (requestUrl) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, "http://localhost").pathname);
  } catch {
    return null;
  }

  const relativePath = pathname.replace(/^\/+/, "");
  let target = path.resolve(root, relativePath);
  if (target !== root && !target.startsWith(root + path.sep)) return null;

  if (existsSync(target) && statSync(target).isDirectory()) {
    target = path.join(target, "index.html");
  }
  return existsSync(target) && statSync(target).isFile() ? target : null;
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;
  if (pathname === "/api/heart") {
    await heartHandler(request, response);
    return;
  }

  const target = resolveRequest(request.url || "/");
  const file = target || path.join(root, "404.html");
  const status = target ? 200 : 404;
  const contentType = contentTypes[path.extname(file).toLowerCase()] || "application/octet-stream";

  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": contentType,
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(file).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Local preview: http://${host}:${port}`);
  console.log("Press Ctrl+C to stop.");
});
