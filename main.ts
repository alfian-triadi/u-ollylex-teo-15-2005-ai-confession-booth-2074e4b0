import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// AI Confession Booth (make.fun)
// One sentence, spoken by an AI about being an AI. The confession picks
// the smallest, most concrete piece of an AI's visible life — the loading
// spinner everyone watches while it thinks — and admits the very human
// worry behind it: that the spinner gives the effort away.
const line =
  "My only facial expression is a loading spinner, and I worry it gives away how hard I'm thinking.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} characters, outside the 1-200 gate`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
