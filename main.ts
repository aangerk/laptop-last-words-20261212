// The Funniest One-Line Thing Your Laptop Said Before Dying.
// Writes one dying-laptop last line (86 characters) to /output/entry.txt:
// a fond farewell to its 47 open tabs, with a pardon for the mystery tab
// that has been playing music since March — the one nobody could ever find.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1%, tell my 47 open tabs I loved them all — even the one playing music since March.";

// Self-check against the kit gate: one line, 1–120 characters, no links.
// Count code points (not UTF-16 units) so the em dash counts as one character,
// and reject a line that is only whitespace or padded at either end.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 120 || LINE.trim() !== LINE) {
  throw new Error(`entry must be 1-120 characters, got ${charCount}`);
}
if (LINE.includes("\n") || LINE.includes("http")) {
  throw new Error("entry must be a single line with no links");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
