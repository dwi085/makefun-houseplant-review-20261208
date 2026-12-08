// Your Houseplant's One-Line Review of You
// make.fun bounty: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// Writes one line — the houseplant's performance review of its caretaker —
// to /output/entry.txt. Deterministic, no network, exit 0.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Performance review: waters me like a house fire, then forgets me for a week. " +
  "The yellow leaf is my resignation letter.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Gate guard: the sealed scorer requires 1-199 chars, not only whitespace.
const len = [...ENTRY].length;
if (len < 1 || len > 199 || ENTRY.trim().length === 0) {
  console.error(`entry length ${len} is outside the 1-199 gate`);
  process.exit(1);
}
console.log(`wrote ${len} chars to ${outFile}`);
