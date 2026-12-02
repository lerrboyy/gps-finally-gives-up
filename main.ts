// Where the GPS Finally Gives Up — make.fun one-liner entry.
//
// The entry is a single line spoken by the navigation device itself at the
// moment it gives up on the driver. It is built from three beats, in order:
//   setup  — the sound every driver knows, repeated until it stops sounding
//             mechanical and starts sounding exhausted;
//   twist  — the device kept score: it recalculated 47 times and the driver
//             ignored it 47 times, so the driver's guilt is the joke;
//   payoff — the quit, in plain human words: a GPS wishing you luck is the
//             moment it stops being a machine.
// The beats join into one 132-character line with no trailing newline, which
// main.ts writes to /output/entry.txt and then verifies against the gate
// (1–200 chars, single line, UTF-8, not only whitespace) before exiting.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const SETUP = "Recalculating. Recalculating. Recalculating.";
const TWIST = "I have done this 47 times. You ignored me 47 times.";
const PAYOFF = "Good luck — you're on your own now.";

const ENTRY = [SETUP, TWIST, PAYOFF].join(" ");

// The gate rejects anything outside 1–200 chars, anything multi-line, and
// anything that is only whitespace. Fail loudly here instead of shipping a
// line the sealed scorer would refuse.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars.`);
}

// Clear only the CONTENTS of /output, never the /output directory itself
// (the grader mounts it; removing the directory fails the run).
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}
mkdirSync("/output", { recursive: true });

writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read it back and confirm the file on disk is exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry line.");
}

console.log(`Wrote /output/entry.txt (${ENTRY.length} chars).`);
