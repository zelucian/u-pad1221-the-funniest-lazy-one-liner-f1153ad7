import { mkdirSync, writeFileSync } from "node:fs";

// Employing somebody to idle on your behalf sounds absurd.
// Yet once the handoff is total, rest becomes a duty roster.
// The loafer never lifts a finger, not even to loaf.
// Somewhere a substitute sighs, stretches, and clocks in.
// Perfect sloth, achieved through flawless paperwork.
const line =
  "I'm so lazy I outsourced my laziness — now doing nothing is someone else's full-time job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
