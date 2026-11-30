// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
// Writes a single-sentence fortune-cookie line for a human living in 2026
// to /output/entry.txt. The line must be UTF-8, 1-80 chars, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The fortune: wise, memorable, generous counsel for a life of screens,
// speed and uncertainty. One sentence, 75 characters.
const FORTUNE =
  "Put the phone down: the life you keep scrolling past is waiting for you.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  // Create the output directory if missing; never delete it.
  mkdirSync(outDir, { recursive: true });
  const line = FORTUNE.trim();
  if (line.length < 1 || line.length > 80) {
    throw new Error(`Fortune must be 1-80 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Fortune must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the end.
  const terminators = (line.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("Fortune must be a single sentence");
  }
  writeFileSync(outFile, line + "\n", "utf8");
  console.log(`Wrote ${line.length}-character fortune to ${outFile}`);
}

main();
