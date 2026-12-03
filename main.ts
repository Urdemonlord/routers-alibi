import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi (u-adzinsyariif-the-router-s-alibi-28df300e).
// One funny line from a WiFi router excusing a drop at the worst moment,
// at most 140 characters.
// Gate: 1-140 characters, single line.
//
// The line: the router drops the connection right before send, not by
// accident but as moral policing, because the email opened with
// "per my last email". The joke turns twice: first the drop is deliberate,
// then the motive is the router judging the sender's manners. Judgment
// (JUDGMENT.md): pairwise winner 5-0 against five other candidates on the
// kit's five criteria, runner-up was the "final round" confession.
const ENTRY =
  "I dropped you right before you hit send because your email said 'per my last email' and honestly, someone had to stop you.";

const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
