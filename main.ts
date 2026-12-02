import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert";

const excuseLine =
  "Apologies for the delay: the bus driver and I disagreed about where my stop was, and he had the wheel.";

export const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const length = [...excuseLine].length;

assert(length >= 1 && length <= 140, `excuse must be 1..140 characters, got ${length}`);
assert(excuseLine.trim().length > 0, "excuse must not be only whitespace");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuseLine, "utf8");
console.log(`wrote ${join(outputDir, "entry.txt")} (${length} chars)`);
