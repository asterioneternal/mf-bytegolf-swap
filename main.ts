// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  console.log(basename(path), writeFileSync(path.replace(/in/g, 'out'), readFileSync(path).map(c=>(c|32)-97>>>0<26?c^32:c)));
}
