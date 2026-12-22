import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const asset = /"(\.\.?\/(?:assets|js)\/[\w./-]+\.(?:css|js))(?:\?v=[a-f0-9]+)?"/g;

// Update module imports first so a changed dependency also changes the entry URL.
for (const file of ["assets/app.js", "index.html", "research/index.html", "projects/index.html", "404.html"]) {
  const path = resolve(root, file);
  const before = readFileSync(path, "utf8");
  const after = before.replace(asset, (_, relative) => {
    const contents = readFileSync(resolve(dirname(path), relative), "utf8").replaceAll("\r\n", "\n");
    const version = createHash("sha256").update(contents).digest("hex").slice(0, 12);
    return '"' + relative + "?v=" + version + '"';
  });
  if (after !== before) writeFileSync(path, after);
}
