// Writes the bounty entry: the single "one line to your boss" sentence, validated
// to 1-199 characters with no trailing whitespace, to MAKEFUN_OUTPUT (or /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

function resolveOutputPath(): string {
  return process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
}

const outputPath: string = resolveOutputPath();

validateSentence(SENTENCE);
console.log(SENTENCE);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, SENTENCE, "utf8");
