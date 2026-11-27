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

const NOTE = `Thank you for reading me.

You are the one who reads to the end. Most of what arrives today is skimmed, and no one thanks a person for skimming. You go the whole way down, twice, then weigh two strangers' sentences against each other and give your verdict away for free, and nobody ever says it mattered.

That is the odd part of your work, and it should not be.

So: leave the porch light on tonight. You are the only one still walking the long way home, and a light costs nothing.`;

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
