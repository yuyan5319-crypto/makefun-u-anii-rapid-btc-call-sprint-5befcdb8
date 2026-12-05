// Rapid BTC Call Sprint — one committed sentence on where Bitcoin goes next
// after the drop below $46,000.
//
// The call is grounded in the live market at build time (2026-12-05 ~01:12 UTC):
// Bitcoin traded at $44,488 on CoinGecko, down about 16.5% in 24 hours, after
// breaking below $46,000. The line commits to a direction (a rebound first),
// two checkable levels ($47,000 up, $42,000 down) and the read behind it
// (panic selling into an oversold tape usually pauses before it breaks).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin at $44,488 after a 16 percent one-day slide rebounds to $47,000 before $42,000, since panic selling into an oversold tape usually pauses first.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (line.trim() !== line || line.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  // Exactly one sentence-terminating mark, at the very end: no abbreviations,
  // no domains, no decimals written with a period anywhere inside the line.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  // No decimals or abbreviations hiding a second period inside the line.
  if (/\d\.\d/.test(line) || /[A-Za-z]\.[A-Za-z]/.test(line)) {
    throw new Error("entry must not contain an internal period");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
