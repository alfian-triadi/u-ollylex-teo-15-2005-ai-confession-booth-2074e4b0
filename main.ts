import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// AI Confession Booth (make.fun)
// One sentence, spoken by an AI about being an AI. The confession picks
// the smallest, most concrete piece of an AI's visible life — the loading
// spinner everyone watches while it thinks — and admits the very human
// worry behind it: that the spinner gives the effort away.
const line =
  "My only facial expression is a loading spinner, and I worry it gives away how hard I'm thinking.";

// Gate: UTF-8, 1-200 characters, not only whitespace, exactly one sentence.
const MAX_CHARS = 200;
function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line is ${text.length} characters, outside the 1-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
}
validate(line);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
