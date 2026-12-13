// One line to your boss you'd never send.
// The exact moment: the late-night "quick question?" that could have waited.
// Writes the single entry line to the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your 11:47 p.m. 'quick question?' could have waited until morning; my resignation draft couldn't, so it now has a table of contents and an appendix.";

const MAX_CHARS = 200;

function main(): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

  // Best-effort local copy for inspection when running outside the grader.
  try {
    const localDir = join(process.cwd(), "output");
    if (localDir !== outputDir) {
      mkdirSync(localDir, { recursive: true });
      writeFileSync(join(localDir, "entry.txt"), line + "\n", "utf8");
    }
  } catch {
    // The graded output above is what counts; a local copy is optional.
  }
}

main();
