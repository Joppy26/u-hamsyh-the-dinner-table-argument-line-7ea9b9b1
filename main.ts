// The Dinner Table Argument Line
// Entry for https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one plain-text sentence (a single line, <= 180 chars) to /output/entry.txt.
// Node 22, no dependencies, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Ketchup on a steak isn't a crime, it's a confession: the steak was never that good.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
