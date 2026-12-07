#!/usr/bin/env node
/**
 * Keep the X-Robots-Tag blocks for temporary noindex pages in sync with the
 * page-level indexing switches in src/lib/indexing.mjs.
 *
 * Cloudflare Pages reads dist/_headers after the build; public/_headers is
 * copied there by Astro. This script removes any old block and re-adds it only
 * while the matching switch is false, so switching indexing on is one edit.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  blankHoodiesNoindex,
  fleeceHoodiesNoindex,
  oversizedHoodiesNoindex,
  puffPrintHoodiesNoindex,
  zipUpHoodiesNoindex,
} from "../src/lib/indexing.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(ROOT, "dist/_headers");

const TARGETS = [
  {
    path: "/blank-hoodies-manufacturer",
    marker: "blank-hoodies-manufacturer",
    noindex: blankHoodiesNoindex,
  },
  {
    path: "/puff-print-hoodie-manufacturer",
    marker: "puff-print-hoodie-manufacturer",
    noindex: puffPrintHoodiesNoindex,
  },
  {
    path: "/zip-up-hoodie-manufacturer",
    marker: "zip-up-hoodie-manufacturer",
    noindex: zipUpHoodiesNoindex,
  },
  {
    path: "/oversized-hoodie-manufacturer",
    marker: "oversized-hoodie-manufacturer",
    noindex: oversizedHoodiesNoindex,
  },
  {
    path: "/fleece-hoodie-manufacturer",
    marker: "fleece-hoodie-manufacturer",
    noindex: fleeceHoodiesNoindex,
  },
];

if (!fs.existsSync(FILE)) {
  console.warn("dist/_headers not found; skip X-Robots-Tag sync");
  process.exit(0);
}

let text = fs.readFileSync(FILE, "utf8");

for (const target of TARGETS) {
  const begin = `# BEGIN ${target.marker} noindex`;
  const end = `# END ${target.marker} noindex`;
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
}

fs.writeFileSync(FILE, text);

for (const target of TARGETS) {
  console.log(
    `_headers: X-Robots-Tag ${target.noindex ? "added" : "removed"} for ${target.path}/`,
  );
}
