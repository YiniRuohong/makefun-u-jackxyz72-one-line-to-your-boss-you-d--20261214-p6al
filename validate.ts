// Reusable validation for the bounty entry sentence: 1-199 characters and no
// trailing whitespace. Returns the original text unchanged when valid.
export function validateSentence(text: string): string {
  const len = text.length;
  if (len < 1 || len > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${len}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("Entry must not have trailing whitespace");
  }
  return text;
}
