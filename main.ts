// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// Writes the single diary line to /output/entry.txt: one sentence,
// 1-280 characters, UTF-8, no trailing newline. Locally, set
// MAKEFUN_OUTPUT_DIR to stand in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "He pasted his password into the chat again today, then told the team the AI is the security risk.";

// Gate: the scorer requires /output/entry.txt to be UTF-8 text of 1 to
// 280 characters, not only white space, and a single sentence. Refuse
// to write anything that fails the gate.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`diary line is ${charCount} characters, outside the 1-280 gate`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("diary line must be one line with no surrounding whitespace");
}
// One sentence only: exactly one sentence-terminating mark, and it must
// sit at the very end. A terminator mid-line would make it two sentences.
if (!/[.!?]$/.test(LINE) || /[.!?][^.!?\s]/.test(LINE.slice(0, -1))) {
  throw new Error("diary line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Verify the write round-trips: what lands on disk must be byte-exact,
// so a partial or mangled write fails loudly instead of being graded.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the diary line");
}
