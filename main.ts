// Phone Dies at 1%: One-Line Joke Contest.
// The program's whole job: write one funny line about a phone dying at 1%.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My phone died at 1% mid-text, so Mom got 'I lov' — she has spent an hour wondering what I lov.";

// The program performs no relative writes, so it runs fine with a
// read-only working directory; its only write is the absolute /output path.
const OUT_DIR = "/output";

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output already exists in the grading sandbox; nothing to do.
}

writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
