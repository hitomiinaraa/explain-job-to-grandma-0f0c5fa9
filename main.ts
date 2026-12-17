// A small revision, keeping the same plain warmth.
// Explain Your Job to Grandma in One Line
// One sentence, eighteen words, plain kitchen-table words: the job is
// teaching a machine to talk to customers, and the laugh lands last.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma, I teach a robot parrot to answer customers politely, then spend my day apologizing when it swears.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
