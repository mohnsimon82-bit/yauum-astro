#!/usr/bin/env node
/**
 * Keep per-page X-Robots-Tag rules in sync with the page-level indexing
 * switches in src/lib/indexing.mjs.
 *
 * Cloudflare Pages reads dist/_headers after the build; public/_headers is
 * copied there by Astro. Each target removes its old block and re-adds it only
 * while its switch is noindex.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blankHoodiesNoindex, puffPrintHoodiesNoindex } from "../src/lib/indexing.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(ROOT, "dist/_headers");

const TARGETS = [
  { path: "/blank-hoodies-manufacturer", noindex: blankHoodiesNoindex },
  { path: "/puff-print-hoodie-manufacturer", noindex: puffPrintHoodiesNoindex },
];

if (!fs.existsSync(FILE)) {
  console.warn("dist/_headers not found; skip X-Robots-Tag sync");
  process.exit(0);
}

let text = fs.readFileSync(FILE, "utf8");

for (const target of TARGETS) {
  const begin = `# BEGIN ${target.path.slice(1)} noindex`;
  const end = `# END ${target.path.slice(1)} noindex`;
  text = text.replace(new RegExp(`${begin}[\\s\\S]*?${end}\\n?`, "g"), "");

  if (target.noindex) {
    text = `${text.trimEnd()}

${begin}
${target.path}
  X-Robots-Tag: noindex
${target.path}/*
  X-Robots-Tag: noindex
${end}
`;
  }
  console.log(
    `_headers: X-Robots-Tag ${target.noindex ? "added" : "removed"} for ${target.path}/`,
  );
}

fs.writeFileSync(FILE, text);
