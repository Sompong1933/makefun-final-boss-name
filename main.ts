// make.fun bounty: Name the Final Boss
// Writes the final boss name — the entry, and nothing else —
// as a single line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One short original boss name: the middle manager who scheduled
// the apocalypse and still wants a status update while it burns.
const NAME = "Bargle, the Middle Manager of the Apocalypse";

// The sealed scorer only accepts 1–140 characters of non-whitespace text.
if (NAME.trim().length === 0 || NAME.length > 140) {
  throw new Error(
    `Name must be 1-140 characters, got ${NAME.length}: ${JSON.stringify(NAME)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME + "\n", "utf8");
console.log(`Wrote ${NAME.length}-character name to /output/entry.txt`);
console.log(NAME);
