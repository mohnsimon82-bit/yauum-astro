#!/usr/bin/env node
/**
 * Neutral placeholders for /puff-print-hoodie-manufacturer/.
 * 1248x1248 webp on sand #f6f4ef with the file name in small dark text.
 * Real photos replace these files at the same paths.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/uploads/puff-print-hoodie-manufacturer");
const SIZE = 1248;
const FILES = [
  "hero-puff-print-hoodie.webp",
  "raised-decoration-comparison.webp",
  "style-chest-logo-puff.webp",
  "style-oversized-back-puff.webp",
  "style-zip-up-puff.webp",
  "style-heavyweight-puff.webp",
  "style-tone-on-tone-puff.webp",
  "style-washed-puff.webp",
  "puff-print-placement-map.webp",
  "puff-artwork-review.webp",
  "puff-print-fabric-base.webp",
  "puff-stretch-wash-check.webp",
  "puff-print-inspection-packing.webp",
];

fs.mkdirSync(OUT, { recursive: true });
for (const file of FILES) {
  const svg = `<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <text x="${SIZE / 2}" y="${SIZE / 2 - 8}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#1c1b18">${file}</text>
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
