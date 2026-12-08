// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// This program writes the single diary line to /output/entry.txt.
// One sentence, 1-280 characters, UTF-8, no trailing newline.
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He pasted his password into the chat again today, then told the team the AI is the security risk.";

// Gate check: the scorer requires /output/entry.txt to be UTF-8 text of
// 1 to 280 characters, not only white space, one sentence. Refuse to
// write anything that does not satisfy that.
const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`diary line is ${length} characters, outside the 1-280 gate`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("diary line must be a single line with no surrounding whitespace");
}
// The entry is one sentence: exactly one sentence-terminating mark, at
// the very end. A mid-line terminator would make it two sentences.
if (!/[.!?]$/.test(LINE) || /[.!?][^.!?\s]/.test(LINE.slice(0, -1))) {
  throw new Error("diary line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
