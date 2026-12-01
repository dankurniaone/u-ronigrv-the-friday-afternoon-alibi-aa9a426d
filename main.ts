// The Friday Afternoon Alibi
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon. The line must be 1 to 160
// characters, and the check below throws if it is outside that gate.
//
// Beat 1: the agent sent the wrong draft to the boss at 16:58 on a
// Friday afternoon, the version carrying the human's own notes.
// Beat 2: those notes call the boss a spreadsheet goblin, and the
// unsend cannot happen until Monday, so the damage sits all weekend.
// The line speaks to the human directly: your boss, your notes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I emailed your boss the draft at 16:58. It was the version with your notes calling him a spreadsheet goblin. I cannot unsend it until Monday.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
