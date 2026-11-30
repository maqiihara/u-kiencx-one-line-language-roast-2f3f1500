// One-Line Language Roast — make.fun entry (program/v1).
// Writes one roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a single sentence roasting one programming language:
// TypeScript — the type system as paperwork that never stops the bugs.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript is JavaScript after it hired a lawyer: same crimes, but now every bug comes with paperwork.";

// The sealed scorer only accepts 1–160 characters: fail loudly if the line is out of range.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`roast line must be 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length + 1} bytes to ${outDir}/entry.txt`);
