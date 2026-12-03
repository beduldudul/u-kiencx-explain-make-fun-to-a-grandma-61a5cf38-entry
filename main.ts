import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Grandma frame: her recipe swaps, but the dishes are computer programs.
// People and their robot helpers cook up inventions, enter them in contests,
// everyone sees the scores, and the best dish — the best program — wins.
const line =
  "Grandma, think of your recipe swaps, but with computer programs: people and their robot helpers cook up little inventions, enter them in contests, and everyone sees the scores. The best dish — I mean program — wins real money.";

// The gate: 1 to 280 characters, not only white space.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read back what landed: a partial write must never reach the judge.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the line it should hold");
}
