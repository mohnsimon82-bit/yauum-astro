#!/usr/bin/env node
/**
 * Keep the X-Robots-Tag for /blank-hoodies-manufacturer/ in sync with the
 * page-level indexing switch in src/lib/indexing.mjs.
 *
 * Cloudflare Pages reads dist/_headers after the build; public/_headers is
 * copied there by Astro. This script removes any old block and re-adds it only
 * while blankHoodiesNoindex is true, so switching indexing on is one edit.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blankHoodiesNoindex } from "../src/lib/indexing.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(ROOT, "dist/_headers");
const BEGIN = "# BEGIN blank-hoodies-manufacturer noindex";
const END = "# END blank-hoodies-manufacturer noindex";

if (!fs.existsSync(FILE)) {
  console.warn("dist/_headers not found; skip X-Robots-Tag sync");
  process.exit(0);
}

let text = fs.readFileSync(FILE, "utf8");
text = text.replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}\\n?`, "g"), "");

if (blankHoodiesNoindex) {
  text = `${text.trimEnd()}

${BEGIN}
/blank-hoodies-manufacturer
  X-Robots-Tag: noindex
/blank-hoodies-manufacturer/*
  X-Robots-Tag: noindex
${END}
`;
}

fs.writeFileSync(FILE, text);
console.log(
  `_headers: X-Robots-Tag ${blankHoodiesNoindex ? "added" : "removed"} for /blank-hoodies-manufacturer/`,
);
