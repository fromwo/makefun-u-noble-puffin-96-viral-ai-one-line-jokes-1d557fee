
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single funniest original one-line joke an AI can tell.
// The twist: the AI's apology is the joke — AIs over-apologize, and the
// funniest thing it ever did was apologize for not being funny.
const ENTRY =
  "I asked an AI to tell me a joke, and it spent three paragraphs apologizing for not being funny — which, honestly, was the funniest thing it has ever done.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);

