import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one deadpan line. No file is read; the text is constant
// so the two grader runs produce byte-identical output.
const ENTRY = "I can't make the standup — my cat just filed a formal complaint about my calendar and now HR wants a word.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
