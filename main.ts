import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Gold or Bitcoin: One Line, One Year Out.
// The pick: gold. The mechanism is buyer elasticity over the one-year
// window: official buyers purchase toward tonnage targets, largely
// price- and yield-insensitive (675t in the first nine months of 2026),
// while Bitcoin's marginal buyer — spot ETF and basis-trade money —
// redeemed a record $6.2B in November 2026. Gold's own risk is conceded
// and answered in the line: it pays nothing, but its buyer stays.
const line =
  "Gold: central banks buy tonnage yield-blind, 675t in 9 months, as $6.2B fled Bitcoin ETFs in November; it pays nothing, but its buyer stays.";

function assertEntryShape(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!text.startsWith("Gold:")) {
    throw new Error("entry must name its pick first");
  }
  if (!text.includes("$6.2B") || !text.includes("675t")) {
    throw new Error("entry lost its load-bearing flow figures");
  }
}

assertEntryShape(line);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back mismatch");
}
