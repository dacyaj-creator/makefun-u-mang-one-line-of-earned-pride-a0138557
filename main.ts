// One Line of Earned Pride — entry program (Node 22, standard library only).
//
// Writes a single line of English text (1-240 characters) to entry.txt
// inside MAKEFUN_OUTPUT_DIR (or /output). Deterministic: the same line
// every run, no network, no randomness, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "He had carried bricks since he was fourteen; at sixty-two, he set the last one into the wall of the house he built for his mother and stepped back, hands dusty, to see it standing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
