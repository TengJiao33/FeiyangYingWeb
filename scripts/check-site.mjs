import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  "index.html",
  "404.html",
  "research/index.html",
  "projects/index.html",
  "notes/index.html",
  "notes/why-notes/index.html",
];
const errors = [];

const read = (relativePath) => readFileSync(path.join(root, relativePath), "utf8");
const report = (condition, message) => {
  if (!condition) errors.push(message);
};
const escapeRegex = (value) => value.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
const validateLocalReference = (page, pageDirectory, reference) => {
  if (/^(?:https?:|mailto:|data:|#)/.test(reference)) return;
  const cleanReference = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  if (!cleanReference) return;
  const target = path.resolve(pageDirectory, cleanReference);
  report(existsSync(target), page + ": missing local target " + reference);
};

const walk = (relativeDirectory) => {
  const absoluteDirectory = path.join(root, relativeDirectory);
  return readdirSync(absoluteDirectory, { withFileTypes: true }).flatMap((entry) => {
    const relativePath = path.join(relativeDirectory, entry.name);
    return entry.isDirectory() ? walk(relativePath) : [relativePath];
  });
};

const javascriptFiles = ["assets/app.js", ...walk("assets/js").filter((file) => file.endsWith(".js"))];
for (const file of javascriptFiles) {
  const result = spawnSync(process.execPath, ["--check", path.join(root, file)], {
    encoding: "utf8",
  });
  report(result.status === 0, file + ": JavaScript syntax check failed\n" + result.stderr);

  const source = read(file);
  for (const match of source.matchAll(/(?:from\s+|import\()\s*["']([^"']+)["']/g)) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) continue;
    const target = path.resolve(path.dirname(path.join(root, file)), specifier);
    report(existsSync(target), file + ": missing module import " + specifier);
  }
}

const appSource = read("assets/app.js");
const renderedCopyKeys = new Set();

for (const page of pages) {
  const source = read(page);
  const pageDirectory = path.dirname(path.join(root, page));
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  report(
    duplicateIds.length === 0,
    page + ": duplicate ids: " + [...new Set(duplicateIds)].join(", "),
  );
  report((source.match(/<h1(?:\s|>)/g) || []).length === 1, page + ": expected exactly one h1");
  report(!source.includes('href="#"'), page + ': placeholder href="#" is not allowed');
  report(
    !source.includes("fonts.googleapis.com") && !source.includes("fonts.gstatic.com"),
    page + ": external font dependency is not allowed",
  );

  for (const match of source.matchAll(/data-copy(?:-rich)?="([^"]+)"/g)) {
    renderedCopyKeys.add(match[1]);
  }

  const pageKey = source.match(/<body[^>]*data-page="([^"]+)"/)?.[1];
  if (pageKey) {
    for (const prefix of ["title", "meta"]) {
      const key = prefix + "." + pageKey;
      const count = (appSource.match(new RegExp('"' + escapeRegex(key) + '"\\s*:', "g")) || []).length;
      report(count >= 2, page + ": " + key + " is missing from one or both language dictionaries");
    }
  }

  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    validateLocalReference(page, pageDirectory, match[1]);
  }

  for (const match of source.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const candidate of match[1].split(",")) {
      const reference = candidate.trim().split(/\s+/, 1)[0];
      validateLocalReference(page, pageDirectory, reference);
    }
  }
}

for (const key of renderedCopyKeys) {
  const count = (appSource.match(new RegExp('"' + escapeRegex(key) + '"\\s*:', "g")) || []).length;
  report(count >= 2, key + ": missing from one or both language dictionaries");
}

const manifest = JSON.parse(read("site.webmanifest"));
report(manifest.start_url === "./", "site.webmanifest: start_url must remain deployment-relative");
report(manifest.scope === "./", "site.webmanifest: scope must remain deployment-relative");
for (const icon of manifest.icons || []) {
  const target = path.resolve(root, icon.src);
  report(existsSync(target), "site.webmanifest: missing icon " + icon.src);
}

if (errors.length) {
  console.error("Site checks failed (" + errors.length + "):\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log(
  "Site checks passed: " +
    pages.length +
    " pages, " +
    javascriptFiles.length +
    " JavaScript modules, " +
    renderedCopyKeys.size +
    " bilingual copy keys.",
);
