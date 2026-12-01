// Funniest One-Line Programmer Horoscope
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// One line, written to /output/entry.txt. The line is the whole entry:
// a horoscope forecast that sounds like a real star-sign reading until
// the last few words land the joke — the estimate you laughed off in
// sprint planning, written down as a promise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "The moon enters your sprint planning: the estimate you gave as a joke will be written down as a promise.";

// The gate refuses any text over 159 characters, so fail loudly here
// instead of shipping an entry that can never be judged.
if ([...HOROSCOPE].length > 159) {
  throw new Error(
    `horoscope is ${[...HOROSCOPE].length} characters, over the 159 limit`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), HOROSCOPE, "utf8");
