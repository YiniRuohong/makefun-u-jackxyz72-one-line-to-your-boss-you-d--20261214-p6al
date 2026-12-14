// Minimal self-test for validateSentence: checks a too-short input, a too-long
// input and a valid input. Prints PASS when all three behave as expected.
import { validateSentence } from "./validate.ts";

function throws(fn: () => unknown): boolean {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
}

const tooShort = "";
const tooLong = "a".repeat(200);
const valid = "This sentence is fine.";

const results: Array<[string, boolean]> = [
  ["too short throws", throws(() => validateSentence(tooShort))],
  ["too long throws", throws(() => validateSentence(tooLong))],
  ["valid returns text", validateSentence(valid) === valid],
];

let ok = true;
for (const [name, pass] of results) {
  console.log(`${pass ? "ok" : "FAIL"} - ${name}`);
  if (!pass) ok = false;
}

if (!ok) {
  throw new Error("selftest failed");
}

console.log("PASS");
