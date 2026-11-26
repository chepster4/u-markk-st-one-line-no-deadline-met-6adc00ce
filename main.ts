import { mkdirSync, writeFileSync } from "node:fs";

// Bounty: "One Line, No Deadline Met" (u-markk-st-one-line-no-deadline-met-6adc00ce).
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace; the entry is one single-line joke and nothing else.
// No trailing newline: the file holds exactly the entry.
//
// Judge criteria (blind pairwise, sponsor's brief, in order):
//   1. the line really is an excuse for a missed deadline,
//   2. it is funny,
//   3. it works as a single line,
//   4. it sounds like something a person would actually say,
//   5. the angle is fresh.
// Chosen line: finished on time — in a timezone that hasn't been invented
// yet. The timezone twist is the fresh angle; the rest is a plain human
// excuse, delivered deadpan in one line. 72 characters, one line.
const ENTRY =
  "I finished it on time, just in a timezone that hasn't been invented yet.";

// Runtime self-check against the gate, so a bad build fails loudly here
// instead of silently failing the sealed scorer.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
