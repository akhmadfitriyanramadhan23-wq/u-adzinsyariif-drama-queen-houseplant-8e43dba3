import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// Three beats: the count of the neglect, the doomed paperwork, the usurper.
// No input, no network, fully deterministic: the same bytes every run.
const entry =
  "Fourteen days, no water. I have signed my own death certificate in dust, named the fern my heir, and the cactus is already wearing my pot.";

// Enforce the gate before writing: 1-140 characters, one line, not blank.
// Failing loudly here beats shipping an entry the sealed scorer rejects.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n") || entry.trim().length === 0) {
  throw new Error(`entry violates the gate: ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
