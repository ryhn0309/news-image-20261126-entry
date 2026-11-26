// news-image-20261126 entry (Node 22, standard library only): the image is the
// entry.png beside this file, and the program copies it to /output/entry.png.
// The gate takes a whole PNG of at most 1 MiB and 1024 by 1024 pixels, and the
// judge sees exactly the bytes copied. Deterministic: the same bytes every run.
//
// Before copying, the program validates the source image so a bad build fails
// loudly instead of silently entering a corrupt or oversized file:
//   - the file must exist and be readable,
//   - it must start with the 8-byte PNG signature (89 50 4E 47 0D 0A 1A 0A),
//   - it must be smaller than 1 MiB (the gate's limit).
// Any violation throws a clear error and exits non-zero; nothing is written.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;

const source = new URL('./entry.png', import.meta.url);

if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts (${source.pathname})`);
}

const bytes = readFileSync(source);
const size = statSync(source).size;

if (size >= MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, at or over the 1 MiB gate limit`);
}

if (bytes.length < PNG_SIGNATURE.length || !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a valid PNG: missing the 8-byte PNG signature');
}

copyFileSync(source, join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
