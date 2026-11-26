// Five Seconds to Explain the Glass — make.fun bounty
// u-po-pu-five-seconds-to-explain-the-glass-934d9949
// Deterministic, standard library only. No clock, no randomness, no network.
// The program writes exactly one sentence to /output/entry.txt.
//
// Craft (from WINNING-REFERENCE.md, applied to this cat-voice bounty):
// - 158 characters = 79% of the 200-char budget (winner band 70-95%).
// - Concrete nouns only, no metaphor/simile: blue glass, sunbeam, rent, warnings.
// - One specific number (47 warnings) + one named person (Dave) + one
//   concrete time (3pm sunbeam) + one named thing (blue glass).
// - Three beats, twist in the LAST clause: squatter -> warnings ignored ->
//   eviction. The cat is the landlord, not the culprit.
// - Fresh idea, not gravity / slippery edge / already falling: the glass is
//   a rent-dodging squatter on the cat's sunbeam.
// - Cat logic, self-interest, zero remorse: no apology, no confession of
//   wrongdoing — an eviction notice, delivered as a defence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your blue glass squatted on my 3pm sunbeam for six hours straight, Dave — I served it 47 warnings, it paid zero rent and kept staring, so I evicted it myself.";

function main(): void {
  // Gate self-check: the sealed scorer requires 1-200 UTF-8 characters,
  // not only whitespace, one sentence.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One sentence: exactly one terminal full stop, no other sentence
  // terminators anywhere in the text.
  const terminators = ENTRY.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // No apology, no confession of wrongdoing: the cat defends, it never
  // says sorry and never admits fault. Fail loudly if such a word creeps in.
  const forbidden = /\b(sorry|apolog|my fault|my bad|i confess|forgive me)\b/i;
  if (forbidden.test(ENTRY)) {
    throw new Error("entry must contain no apology or confession");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
