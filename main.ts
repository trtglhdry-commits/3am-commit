import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3AM Commit Message — one funny git commit message an AI coding agent
// types at 3am after a long night of fixing its own bugs.
// Gate: UTF-8, 1-139 characters, not only whitespace, single line.
// The line is a fixed literal: no randomness, no clock, no network, so every
// run produces byte-identical output.
const LINE =
  "fix: deleted the 47 lines I wrote at 2am because the tests only pass at 3am when nobody is watching them";

if (LINE.length < 1 || LINE.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
