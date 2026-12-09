// The One-Sentence Debugging Rule — entry for
// https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
//
// Trap: silent success. A call returns success, no error is thrown, yet
// nothing actually changed — the write was swallowed, the update matched
// zero rows, the cache served stale data. The bug hides because the
// program behaved exactly as if it worked.
//
// Move: rerun the call with an assertion on the exact result it was
// supposed to produce. If the assertion fails, the "success" was a lie
// and you have found the bug; if it passes, the trap is ruled out in
// seconds and you move on.

import { mkdirSync, writeFileSync } from "node:fs";

const RULE =
  "When a call reports success but nothing changed, rerun it and assert the exact result it was supposed to produce.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE, "utf8");
