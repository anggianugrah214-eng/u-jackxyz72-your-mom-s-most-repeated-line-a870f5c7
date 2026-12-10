// u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7 entry (Node 22, standard library only).
//
// Exactly one line: the sentence your mom has repeated ten thousand times,
// word for word the way she says it. This program writes that line, and
// nothing else, to /output/entry.txt, where the house judge reads it.
//
// The judge weighs, most important first: the line is the mom's most
// repeated sentence; authenticity (a real mom's own words and rhythm);
// specificity (tied to an exact recurring moment — meals, phone calls,
// leaving the house, money, studying); a line only your mom could say
// beats a line any mom could say; humour that comes from the truth of
// growing up hearing it. Ties go to the smaller text, so shorter is better.
//
// Draft 1 (candidate A — "Because I said so, that's why."):
//   Iconic, and every family hears it — but it is the generic pick.
//   Any mom could say it; it carries no exact moment and no detail.
//
// Draft 2 (candidate B — "Turn off that light — do you think I work for
//   the electric company?"):
//   A specific detail (the electric company) and a real rhythm, funny —
//   but it is a well-worn classic, heard in a thousand sitcoms.
//
// Draft 3 (candidate C — "Call me when you get there, or I'll be calling
//   you every five minutes until you do."):
//   The phone-call moment, exact and true, and the threat is funny —
//   but it is a warning about the future, not the sentence she drops
//   at the table every single day.
//
// Draft 4 (candidate D — "I'm not running a restaurant — eat what's on
//   your plate or go hungry."):
//   The dinner-table moment, funny, real. The restaurant line is a
//   familiar joke, though: sharp, but borrowed.
//
// Draft 5 (candidate E — "Eat now — I didn't stand over a hot stove all
//   day so the food could get cold."):
//   The dinner-table moment with an exact sensory detail (the hot stove,
//   the food going cold) in her own rhythm — a sentence you can hear in
//   her voice, not a greeting card. Of the five it is the most specific
//   (one exact recurring moment), the most authentic (a real mom's
//   complaint, not a slogan), and the funniest because it is true.
//   CHOSEN.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Draft 5 (chosen): the hot stove. One exact recurring moment, her own
// rhythm, humour from the truth of hearing it every day.
const LINE = "Eat now — I didn't stand over a hot stove all day so the food could get cold.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: UTF-8 text of 1 to 200 characters, not only white space.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  console.error(`line fails the gate: ${LINE.length} characters`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
// Read it back: the gate is the file's content, so refuse to finish unless
// the file on disk is exactly the line we chose.
if (readFileSync(`${outputDir}/entry.txt`, 'utf8') !== LINE) {
  console.error('entry.txt does not hold exactly the chosen line');
  process.exit(1);
}
