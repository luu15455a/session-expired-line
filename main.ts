// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry.
// Writes exactly one funny, painful rewrite of the session-expired notice
// to /output/entry.txt. Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  'Your session has expired — please log in again. Good news: your unsaved work is safe forever now. No one can ever delete it, because no one can ever find it.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
