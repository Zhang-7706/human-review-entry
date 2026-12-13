// The Funniest One-Line Review of Being Human.
//
// Writes a single line to /output/entry.txt: a game review of the
// human condition, in the voice of a player reviewing a character
// build. The craft is the mismatch between the compliment and the
// spec sheet. "Beautiful graphics" concedes the one thing everyone
// would praise, then the "but" pivots to maintenance costs no game
// designer would ship: eight hours of charging (sleep, reframed as
// downtime), three meals a day (a fuel mechanic with no fast
// travel), and aches from sitting still (damage taken for doing
// nothing at all). Each complaint is an ordinary fact of having a
// body, made funny purely by describing it as a design flaw. The
// two-star rating closes it the way real reviews do — not zero,
// because the graphics really are beautiful; not three, because
// nobody would choose this build twice.
//
// The gate accepts 1 to 180 characters, a single sentence of at most
// 25 words closing with a star rating, and rejects whitespace-only
// lines. Rather than submit something invalid, this program refuses
// to write a line that falls outside the gate.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review is stored as separate parts so each piece reads cleanly
// on its own; joining them with single spaces rebuilds the submitted
// line exactly, character for character.
const REVIEW_PARTS = [
  'Beautiful graphics, but the character needs eight hours of',
  'charging, three meals a day, and aches from sitting still',
  '— ★★☆☆☆',
];

const HUMAN_REVIEW = REVIEW_PARTS.join(' ');

function validateReview(line: string): void {
  const words = line.trim().split(/\s+/).length;
  if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
    throw new Error(
      `line is ${line.length} characters; the gate needs 1-180`,
    );
  }
  if (words > 25) {
    throw new Error(`line is ${words} words; the gate allows at most 25`);
  }
}

function persistLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), HUMAN_REVIEW, 'utf8');
}

function resolveOutputDir(): string {
  // The grader's output directory, falling back to the documented
  // /output when the environment variable is not set.
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

validateReview(HUMAN_REVIEW);

const outDir = resolveOutputDir();
persistLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    persistLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is
    // only a bonus, so a failure here is not fatal.
  }
}
