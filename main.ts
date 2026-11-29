// main.ts -- news-image-20261129
// Copies the entry image (entry.png, shipped beside this file) into the
// output directory, verifying it first. Node 22, standard library only,
// no network, no clock. Deterministic: the output bytes are exactly the
// input bytes, so two runs write byte-identical files.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

// Read the shipped image.
const bytes = readFileSync(sourcePath);
if (bytes.length === 0) fail("entry.png is empty");
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}

// Identify the format from its magic bytes and read its dimensions.
let width = 0;
let height = 0;
let kind = "";
if (
  bytes.length >= 8 &&
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
  bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a &&
  bytes[6] === 0x1a && bytes[7] === 0x0a
) {
  kind = "PNG";
  if (bytes.length < 24 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("PNG is missing its IHDR chunk");
  }
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
  // A whole PNG ends with its IEND chunk; refuse a truncated file.
  const iend = bytes.subarray(bytes.length - 12);
  if (iend.length < 12 || iend.toString("ascii", 4, 8) !== "IEND") {
    fail("PNG is truncated: no IEND chunk at the end of the file");
  }
} else if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8) {
  kind = "JPEG";
  // Walk the segments until a start-of-frame marker gives the size.
  let pos = 2;
  while (pos + 9 < bytes.length) {
    if (bytes[pos] !== 0xff) fail("JPEG has a malformed segment");
    const marker = bytes[pos + 1];
    const len = bytes.readUInt16BE(pos + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = bytes.readUInt16BE(pos + 5);
      width = bytes.readUInt16BE(pos + 7);
      break;
    }
    pos += 2 + len;
  }
  if (width === 0 || height === 0) fail("JPEG has no start-of-frame segment");
} else {
  fail("entry.png is neither PNG nor JPEG (bad magic bytes)");
}

if (width > MAX_DIM || height > MAX_DIM) {
  fail(`image is ${width}x${height}, over the 1024x1024 limit`);
}
if (width === 0 || height === 0) fail("image has a zero dimension");

const sha256 = createHash("sha256").update(bytes).digest("hex");

// Write the verified bytes out, then confirm what landed on disk.
mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, outPath);
const written = readFileSync(outPath);
if (!written.equals(bytes)) fail("output bytes differ from entry.png");
const writtenSize = statSync(outPath).size;
if (writtenSize !== bytes.length) fail("output size differs from entry.png");

console.log(`wrote ${outPath} (${kind} ${width}x${height}, ${bytes.length} bytes, sha256 ${sha256})`);
