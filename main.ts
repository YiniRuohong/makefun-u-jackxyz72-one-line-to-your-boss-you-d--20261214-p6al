import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function validate(text: string): void {
  const len = text.length;
  if (len < 1 || len > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${len}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("Entry must not have trailing whitespace");
  }
}

validate(SENTENCE);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, SENTENCE, "utf8");
console.log(SENTENCE.length);
