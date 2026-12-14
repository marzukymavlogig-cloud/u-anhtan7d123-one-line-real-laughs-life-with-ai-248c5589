// One Line, Real Laughs: Life With AI Assistants
// Writes a single original one-liner (<= 140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked my assistant to summarize the family group chat; it said 'all good,' burying 214 messages, two feuds, and a casserole trial.";

// Validate the entry before writing: exactly one non-empty line, <= 140 chars.
if (!line.trim() || line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single non-empty line");
}
if ([...line].length > 140) {
  throw new Error(`entry is ${[...line].length} chars, over the 140-char limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
