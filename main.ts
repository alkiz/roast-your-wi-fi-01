// roast-your-wi-fi-01 — main.ts
//
// Entry for "One Line, No Mercy: Roast Your Wi-Fi" on make.fun.
// The program writes a single roast line to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text, 1..180 characters, not only whitespace.
//
// Run: node main.ts            (grader runs Node 22.23.4; local Node 24 works too)
// Test locally with a scratch dir: OUTPUT_DIR=/tmp/roast-out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one specific scene (3 a.m., pitching the boss from the only
// room where the router works), one odd hour, one named person, and the
// twist saved for the final clause — the Wi-Fi pretending the other
// rooms do not exist.
const ROAST =
  "My router only works in the bathroom, so at 3 a.m. I pitch my boss from the toilet while the Wi-Fi pretends the other rooms don't exist.";

const MAX_CHARS = 180;

function validateRoast(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("roast is empty or whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("roast has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`roast is ${chars} chars, gate allows 1..${MAX_CHARS}`);
  }
}

function main(): void {
  validateRoast(ROAST);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ROAST, "utf8");
  console.log(`wrote ${[...ROAST].length} chars to ${target}`);
  console.log(ROAST);
}

main();
