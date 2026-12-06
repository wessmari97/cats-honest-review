// One Line Only: Your Cat's Honest Review of You — make.fun bounty
// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.
//
// The entry is a single line, at most 120 characters: the cat's honest
// review of its human, written as a review. The line below gives two
// stars and itemises the service failures — slow food service, the laptop
// ruled 'not a bed', doors closed like the reviewer doesn't pay rent in
// hairballs. The rent line is the closer: in the cat's accounting it is a
// paying tenant, and the human is staff with a disappointing rating — two
// stars being, for a cat, an act of generosity.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 120 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Two stars. Food service is slow, the laptop is 'not a bed', and he closes doors like I don't pay rent in hairballs.";

if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..120 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
