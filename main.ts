import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, an AI agent will hold more crypto than any human wallet, pay its own compute in stablecoins, and file the first on-chain tax return signed by a model.";

// Gate guard: the entry must be 1-200 UTF-8 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error("entry line fails the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
