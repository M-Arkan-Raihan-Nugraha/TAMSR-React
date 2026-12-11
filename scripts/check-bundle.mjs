import { readFile, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";

// Deliberately generous ceilings: this catches accidental large regressions
// (for example bundling the full corpus/audio into the shell) without failing
// on ordinary copy or dependency changes. Revisit in Fase 5 when data is split
// per surah.
const MAX_RAW_BYTES = 750 * 1024;
const MAX_GZIP_BYTES = 220 * 1024;
const WARN_RAW_BYTES = 600 * 1024;

const bundlePath = new URL("../dist/index.html", import.meta.url);

let raw;
try {
  raw = await readFile(bundlePath);
} catch {
  console.error("Pemeriksaan bundle gagal: dist/index.html tidak ditemukan. Jalankan build terlebih dahulu.");
  process.exit(1);
}

const { size } = await stat(bundlePath);
const gzipSize = gzipSync(raw).byteLength;
const kib = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`;

console.log(`Bundle dist/index.html: ${kib(size)} mentah, ${kib(gzipSize)} gzip.`);
console.log(`Batas: ${kib(MAX_RAW_BYTES)} mentah, ${kib(MAX_GZIP_BYTES)} gzip.`);

if (size > WARN_RAW_BYTES && size <= MAX_RAW_BYTES) {
  console.warn("Peringatan: bundle melewati ambang perhatian 600 KiB.");
}

if (size > MAX_RAW_BYTES || gzipSize > MAX_GZIP_BYTES) {
  console.error("Pemeriksaan bundle gagal: ukuran melewati batas Fase 1.");
  process.exit(1);
}

console.log("Pemeriksaan bundle lulus.");
