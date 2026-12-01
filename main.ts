// Funniest One-Line Programmer Horoscope — make.fun entry.
//
// The program holds one horoscope line and writes it, byte for byte, to
// <output dir>/entry.txt. The output directory comes only from the
// MAKEFUN_OUTPUT_DIR environment variable (default: /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Scorpio: Saturn enters your code review this week. Your reviewer will approve 214 lines in 41 seconds, then ask why the one line you deleted took three days.";

function main(): void {
  const line = HOROSCOPE;

  // Validate: a single non-blank line, 1-159 UTF-8 chars. Count by
  // characters, not bytes, so multibyte text is measured correctly.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > 159) {
    throw new Error(`horoscope must be 1-159 chars, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("horoscope must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("horoscope must be a single line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
