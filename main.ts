// Gold or Bitcoin, one year out: the entry is a single argued line.
// The case rests on who the marginal buyer is. Official-sector demand
// buys tonnage to a reserve target and kept buying through a 2.95%
// real yield, while the flow bid behind Bitcoin redeemed a record
// $6.2B in November. Gold pays nothing; its buyer is price-blind.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const arguedLine =
  "Gold: 675t of central-bank buying survived 2.95% real yields as $6.2B fled Bitcoin ETFs; it pays nothing, but its buyer is price-blind.";

const CHARACTER_CEILING = 140;

function assertLineShape(text: string): void {
  if (text.length === 0 || text.length > CHARACTER_CEILING) {
    throw new Error(`entry must be 1..${CHARACTER_CEILING} characters`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one single line");
  }
  if (!text.startsWith("Gold:")) {
    throw new Error("entry must name its pick first");
  }
  if (!text.includes("675t") || !text.includes("price-blind")) {
    throw new Error("entry lost its load-bearing facts");
  }
}

assertLineShape(arguedLine);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, arguedLine, "utf8");

const readBack = readFileSync(entryPath, "utf8");
if (readBack !== arguedLine) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote ${readBack.length} characters to ${entryPath}`);
