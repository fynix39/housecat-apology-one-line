// Housecat apology entry — Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes one original sentence (a housecat's unapologetic apology for knocking
// a cup of coffee onto a keyboard) to /output/entry.txt, then validates the
// competition gate and verifies the written file by reading it back.
// Node 22, standard library only, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry about the coffee on your keyboard \u2014 you put it on the only warm square of desk I own, and I was already sitting there.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkGate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${text.length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  // Round-trip through UTF-8: a lone surrogate or invalid sequence would not survive.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate failed: entry is not valid UTF-8 text");
  }
}

checkGate(LINE);
mkdirSync(dirname(OUT), { recursive: true });
// Write exactly the line: no trailing newline, no extra bytes. The gate counts
// characters, so the file must hold the sentence and nothing else.
writeFileSync(OUT, LINE, "utf8");

const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("verification failed: file contents differ from the line");
}
checkGate(back);

console.log(`wrote ${LINE.length} chars to ${OUT}`);
