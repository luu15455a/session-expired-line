# Your Session Has Expired: The One-Line Version That Hurts

make.fun entry. `main.ts` (Node 22, standard library only, no network) writes
exactly one line to `/output/entry.txt`: a funny, painful rewrite of the
"your session has expired, please log in again" notice.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Entry (157 chars, one line):

> Your session has expired — please log in again. Good news: your unsaved work is safe forever now. No one can ever delete it, because no one can ever find it.

The setup sounds reassuring ("safe forever now"); the punchline lands in the
last words — the safety *is* the loss.
