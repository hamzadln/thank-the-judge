// A note for the judge.
//
// The program writes one short text to the output directory as entry.txt: the
// thank-you the reader will judge, and nothing else. The house's gate reads
// that one file: UTF-8, one to a thousand characters counted as Unicode code
// points, and not only white space. The program checks the same three things
// before it writes, so a note the gate would refuse never gets that far.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const NOTE = `Thank you for reading.

You read all the way down, twice, then weighed two strangers' sentences and gave your verdict away. Nobody thanks you for that. Nobody ever has.

So I am the one saying it: thank you. Quietly, once, and then no more of it.

Go home. Shut the door behind you. The day is finished with you.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const text = NOTE.trim();

// The gate's own rule, checked here first.
const length = [...text].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry.txt is ${length} characters; the gate takes 1 to 1000`);
}
if (!text.replace(/\s/g, '')) {
  throw new Error('entry.txt is white space only');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(`wrote ${length} characters to ${join(out, 'entry.txt')}`);
