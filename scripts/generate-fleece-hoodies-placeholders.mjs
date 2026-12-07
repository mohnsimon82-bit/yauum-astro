#!/usr/bin/env node
/**
 * Generate neutral placeholder images for /fleece-hoodie-manufacturer/.
 *
 * These are temporary stand-ins until real photos are supplied. Each file is
 * 1248x1248 webp on the sand background used by the page, with the file name
 * shown in small dark text so the final photo can replace it by path alone.
 *
 * Run: node scripts/generate-fleece-hoodies-placeholders.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/uploads/fleece-hoodie-manufacturer");
const SIZE = 1248;
const FILES = [
  "hero-fleece-hoodie.webp",
  "fleece-types-comparison.webp",
  "style-classic-fleece-pullover.webp",
  "style-heavyweight-fleece.webp",
  "style-fleece-zip-up.webp",
  "style-oversized-fleece.webp",
  "style-garment-dyed-fleece.webp",
  "style-fleece-set.webp",
  "fleece-brushing-before-after.webp",
  "fleece-weight-comparison.webp",
  "fleece-pilling-shrinkage-check.webp",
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
