// Boost-X entry program (Node 22, standard library only).
// The entry itself is the four quote posts listed in POSTS.json, each
// quoting a different @makefunai pool post and carrying its play code;
// this program mirrors that list into the output directory so the
// grader can read it back exactly as submitted.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
  console.log('POSTS.json mirrored to output');
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
