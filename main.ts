// The Friday Afternoon Alibi
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon. The line must be 1 to 160
// characters, and the check below throws if it is outside that gate.
//
// Beat 1: the break itself, timestamped 16:47 on a Friday afternoon,
// when nobody is left to fix anything until Monday.
// Beat 2: the backup refuses to help. It is from Tuesday and it would
// rather stay in 2019, so the restore is not coming either.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Deleted the production database at 16:47 on Friday. The backup from Tuesday said it would rather stay in 2019.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
