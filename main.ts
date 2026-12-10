// Your Session Has Expired entry: one funny, painful rewrite.
// Exactly one line: the rewrite of "your session has expired, please log in again".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your session has expired — please log in again. Good news: your unsaved work is safe forever now. No one can ever delete it, because no one can ever find it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.split("\n").length !== 1 || ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error("entry must be one line of 1-199 chars");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
