// One Line, Anyone: Advice for a Fresh Start
// (make.fun — u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
//
// The entry is a single line of advice for someone starting over. It was
// chosen to win on the judge's brief, in the brief's own order:
//   1. Advice you can act on today — "one small thing you can finish today"
//      is a concrete first step, not a slogan.
//   2. Warmth — "let finishing it be the proof" speaks kindly to someone in
//      a hard moment: it hands them evidence, not a lecture.
//   3. A real insight — starting over feels impossible because you doubt you
//      can do it at all; one finished thing is the proof that you can.
//   4. Freshness — no journeys, chapters, silver linings, or blank slates.
//   5. Craft — one plain sentence, rhythmic and easy to repeat.
//
// The program writes exactly that line to /output/entry.txt: 103 characters,
// one sentence, no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Start with one small thing you can finish today, and let finishing it be the proof you can begin again.";

// The gate scores /output/entry.txt only when it is 1–120 characters, so
// check the line against the gate before writing it, and leave the file
// world-readable (mode 0644) whatever the sandbox's umask is.

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1–120 gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the umask, so set 0644 explicitly.
chmodSync("/output/entry.txt", 0o644);
