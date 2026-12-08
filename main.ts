// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// Entry program: writes the single diary line to /output/entry.txt.
// One sentence, 1-280 characters, UTF-8, no trailing newline (kept byte-exact).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He pasted his password into the chat again today, then told the team the AI is the security risk.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, a
// single sentence, not only white space. Refuse to write anything else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim() !== LINE || /\n/.test(LINE)) {
  throw new Error(`entry line fails the gate (${chars} chars)`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
