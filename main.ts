import { mkdirSync, writeFileSync } from "node:fs";

// One line and nothing else: the last words of a phone battery at 1%,
// the final thing it says to its owner before the screen goes black.
// It held on through everything — and it wants credit for it.
// Funny, dramatic, petty — and painfully true.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "I survived 400 photos, twelve alarms, and your 3 a.m. doomscrolling. You're welcome. Goodbye."
);
