// Late Line, Big Laugh — entry for make.fun bounty
// u-adzinsyariif-late-line-big-laugh-5cda898d
//
// Writes one short line — the funniest excuse for being late to work —
// to /output/entry.txt, exactly as the gate requires:
// UTF-8 text of 1 to 140 characters, not only whitespace, no trailing
// newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set three alarms. All three unionised and went on strike.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate validation: 1-140 characters, single line, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Write the exact line bytes, no trailing newline.
  writeFileSync(OUTPUT_FILE, LINE, "utf8");

  // Read the file back and prove the gate holds on disk: same bytes,
  // same length, and no trailing newline sneaked in.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("written file does not match the line byte for byte");
  }
  if (written.endsWith("\n")) {
    throw new Error("written file ends with a newline");
  }
  console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
}

main();
