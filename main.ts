import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi (u-adzinsyariif-the-router-s-alibi-28df300e).
// One funny line in the voice of a WiFi router, excusing a drop at the
// worst possible moment. The contest gate is 1-140 characters, one line.
//
// The joke: the router drops you right before you hit send, on purpose,
// because your email opened with "per my last email". Two turns in one
// sentence: the drop is deliberate, and the motive is the router policing
// your manners. Judgment over five other candidates is in JUDGMENT.md;
// this line won the pairwise 5-0, runner-up the "final round" confession.
const ENTRY =
  "I dropped you right before you hit send because your email said 'per my last email' and honestly, someone had to stop you.";

// Gate first: the sealed scorer only accepts 1-140 characters, one line.
const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Read it back: a short write or an encoding slip must fail here, loudly,
// instead of reaching grading as a mismatched entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
