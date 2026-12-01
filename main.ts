// Your Fridge's Worst Advice — a one-line writing entry (Node 22, standard
// library only). The whole entry is the line below: terrible advice from the
// fridge itself, waving away an expired yogurt, in 146 of the allowed 280
// characters. The program writes the line to /output/entry.txt; outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "That yogurt expired three weeks ago, but expiration dates are just the manufacturer's opinion — live a little, what's the worst that could happen?";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} characters)`);
