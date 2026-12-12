/**
 * Entry for the make.fun competition:
 * "Funniest loading-screen tip for real life"
 * (u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
 *
 * The brief asks for one short loading-screen tip applied to real life,
 * within a gate of 1-160 characters and at most 25 words.
 *
 * Why this line: it keeps the flat, helpful voice of a game loading
 * screen ("Tip: You're 87% loaded") and then twists that familiar
 * progress-bar promise into a specific, recognisable bureaucracy loop:
 * the final stretch is not loading at all, but a form requesting the
 * very form you submitted yesterday, with petty constraints (blue ink,
 * a window that closes at four). The joke lands through specificity
 * and the mismatch between digital progress and analogue paperwork,
 * rather than a generic "life is slow" observation.
 *
 * The program validates the entry against the gate before writing it,
 * then writes it to entry.txt in the output directory
 * (MAKEFUN_OUTPUT_DIR, default /output).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tip: You're 87% loaded; the last 13% is a form requesting the form you submitted yesterday, in blue ink, before the window closes at four.";

const MAX_CHARACTERS = 160;
const MAX_WORDS = 25;

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (/[\r\n]/.test(entry)) {
    problems.push("entry must be a single line, without newline or carriage return characters");
  }
  if (entry.length < 1 || entry.length > MAX_CHARACTERS) {
    problems.push(
      `entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0) {
    problems.push("entry must not be empty or whitespace-only");
  }
  const words = entry.trim().split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    problems.push(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  return problems;
}

const problems = validate(ENTRY);
if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`validation failed: ${problem}`);
  }
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
process.exit(0);
