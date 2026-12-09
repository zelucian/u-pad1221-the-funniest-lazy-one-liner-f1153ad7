import { mkdirSync, writeFileSync } from "node:fs";

// The joke: laziness so complete it has been delegated — doing nothing is now a staffed position.
const line =
  "I'm so lazy I outsourced my laziness — now doing nothing is someone else's full-time job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
