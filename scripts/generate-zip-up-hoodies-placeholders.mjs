#!/usr/bin/env node
/**
 * Generate neutral placeholder images for /zip-up-hoodie-manufacturer/.
 *
 * These are temporary stand-ins until real photos are supplied. Each file is
 * 1248x1248 webp on the sand background used by the page, with the file name
 * shown in small dark text so the final photo can replace it by path alone.
 *
 * Run: node scripts/generate-zip-up-hoodies-placeholders.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/uploads/zip-up-hoodie-manufacturer");
const SIZE = 1248;
const FILES = [
  "hero-zip-up-hoodie.webp",
  "zip-style-comparison.webp",
  "style-classic-full-zip.webp",
  "style-heavyweight-zip-up.webp",
  "style-oversized-zip-up.webp",
  "style-two-way-zip.webp",
  "style-half-zip-hoodie.webp",
  "style-cropped-zip-up.webp",
  "hoodie-zipper-types.webp",
  "zip-up-fabric-placket.webp",
  "zip-up-construction-details.webp",
  "zip-up-placket-check.webp",
];

fs.mkdirSync(OUT, { recursive: true });

for (const file of FILES) {
  const svg = `<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <text x="${SIZE / 2}" y="${SIZE / 2 - 8}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="#1c1b18">${file}</text>
  <text x="${SIZE / 2}" y="${SIZE / 2 + 42}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#6b675e">PLACEHOLDER · ${SIZE} × ${SIZE}</text>
</svg>`;
  await sharp({
    create: { width: SIZE, height: SIZE, channels: 3, background: "#f6f4ef" },
  })
    .composite([{ input: Buffer.from(svg) }])
    .webp({ quality: 82 })
    .toFile(path.join(OUT, file));
  console.log(`placeholder: ${file}`);
}
