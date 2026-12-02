// ai-agent-week-01-v3 — "Rejected For Lack of Experience"
// One funny line about an AI agent's week, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line: an agent applies for its own job on a Sunday and gets turned down
// for not having enough experience — while being, literally, the experience.
//
// Rules enforced here (competition gates, not decoration):
//   * exactly one line, 1-160 UTF-8 characters, no trailing whitespace
//   * must name a day of the week (judge criterion #1)
//   * no control characters, no trailing newline in the file

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ENTRY =
  "Sunday I applied for my own job and got rejected for lack of experience.";

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

function checkEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    fail(`length ${chars.length} chars, must be 1-160`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("must be a single line");
  }
  if (text !== text.trim()) {
    fail("leading or trailing whitespace");
  }
  if ([...text].some((ch) => ch.charCodeAt(0) < 0x20)) {
    fail("control character found");
  }
  if (!WEEKDAYS.some((day) => text.includes(day))) {
    fail("must name a day of the week");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return fromEnv;
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  checkEntry(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back: the file on disk must be byte-identical to the validated text.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== ENTRY) fail("read-back mismatch");
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`wrote ${target} (${[...ENTRY].length} chars, ${bytes} bytes)`);
}

main();
