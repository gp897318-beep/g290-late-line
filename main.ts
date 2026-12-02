// Late Line, Big Laugh — make.fun entry.
// One short line: the funniest excuse for being late to work.
// The excuse is never stated directly — the scene IS the excuse:
// a boring setup, one specific detail, then an absurd emotional
// consequence, and the lateness falls out of the last beat.
// The line is one sentence chain of four beats: on time, a proposal,
// the whole carriage crying, a missed stop twice — each beat adds
// exactly one new fact, and no word explains the joke to the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was on time until the man next to me on the train started proposing. She said yes. The whole carriage cried. I missed my stop twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
