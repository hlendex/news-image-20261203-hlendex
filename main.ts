// news-image-20261203 entry (Node 22, standard library only).
// The entry image is entry.png beside this file; the program copies it to
// /output/entry.png. It runs with no network, twice, and both runs must
// write the same bytes, so the copy is a plain byte-for-byte copy and the
// only output is one line on stderr naming the file it wrote.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error(`main.ts: entry.png is missing next to ${import.meta.url}`);
  process.exit(1);
}

copyFileSync(source, target);
console.error(`main.ts: wrote ${target} (entry.png, 1024x1024)`);
