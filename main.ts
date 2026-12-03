import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of Earth from a disappointed
// alien tourist to /output/entry.txt.
//
// Candidate drafts considered (kept for the record; only the winner ships):
//   A. Sleep: locals spend a third of life unconscious, then complain of tiredness.
//   B. Glass rectangles: hosts spend the day indoors tapping screens and call it work.
//   C. Wheeled pods: a species with legs pays to sit motionless in traffic, honking.
// Draft C wins: it treats human transport as a strange custom seen with fresh
// eyes, logs one specific grievance a traveller would record (paying to sit
// in a queue for an hour, honking at the pod ahead), and closes on a deadpan
// verdict. Second pass sharpened C: "pay to" adds the traveller's billing
// grievance, "for an hour" pins the complaint to a logged duration, and the
// tail "as if that helps" was cut so the verdict lands dry.

const CANDIDATES: string[] = [
  "The brochure promised intelligent life, but the natives spend a third of their existence unconscious, then complain they are tired. One star for Earth: beautiful scenery, staff permanently on break.",
  "I booked the Earth tour for the wildlife, but the dominant species spends its days indoors tapping glass rectangles and calling the tapping work. One star for Earth: magnificent planet, absentee hosts.",
  "The locals have perfectly good legs, yet pay to seal themselves in wheeled metal pods, sit motionless in a queue for an hour, and honk at the pod ahead. One star for Earth: I walked everywhere and arrived first.",
];

const WINNER_INDEX = 2;

function countSentences(text: string): number {
  const terminators = text.match(/[.!?]+(?=\s|$)/g);
  return terminators ? terminators.length : 0;
}

function main(): void {
  const entry = CANDIDATES[WINNER_INDEX];

  if (entry.length < 1 || entry.length > 250) {
    throw new Error(`entry length ${entry.length} outside gate 1-250`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const sentences = countSentences(entry);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`entry has ${sentences} sentences, limit is 2`);
  }

  const outPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, entry, "utf8");
  } catch {
    // Local runs without a writable /output fall back beside the program.
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", entry, "utf8");
  }

  console.log(entry);
  console.log(`chars=${entry.length} sentences=${sentences}`);
}

main();
