// Entry program for make.fun's "Two-Sentence Horror".
//
// The story is embedded below as a constant. Running this program checks it
// against the competition's shape — one text of 1 to 400 characters holding
// exactly two sentences — and then writes it, unchanged, to
// /output/entry.txt, the file the make.fun judge reads.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const STORY =
  "The baby monitor crackled with a woman's voice soothing my son back to sleep. I live alone with my son, and the voice was mine.";

const MAX_CHARS = 400;
const SENTENCES_WANTED = 2;

// Count sentences by splitting on terminal punctuation and keeping the
// non-empty fragments; the closing period of the last sentence leaves an
// empty tail fragment that the filter drops.
function sentenceCount(text: string): number {
  return text
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

// Returns the story once every check has passed, so the caller writes only
// a story that is known to fit the gate.
function checkStory(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("story is empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `story is ${text.length} characters; the cap is ${MAX_CHARS}`,
    );
  }
  const found = sentenceCount(text);
  if (found !== SENTENCES_WANTED) {
    throw new Error(
      `story must hold exactly ${SENTENCES_WANTED} sentences; found ${found}`,
    );
  }
  return text;
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, checkStory(STORY), "utf8");
