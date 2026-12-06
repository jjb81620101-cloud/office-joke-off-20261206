// The One-Sentence Office Joke-Off entry.
// Writes the one-sentence joke to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "I automated my status updates so well that my manager now asks the bot how I'm doing — and the bot reports that I'm blocked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
console.log(`wrote entry.txt (${joke.length} characters)`);
