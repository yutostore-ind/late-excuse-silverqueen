import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — I set two alarms, my 4-year-old switched both off and whispered 'sleep more, Mama' like a tiny union rep.";
const MAX_ENTRY_CHARS = 140;

function validate(entry: string): void {
  if (entry.trim().length === 0) throw new Error("entry must not be empty");
  if (entry.length > MAX_ENTRY_CHARS)
    throw new Error(`entry is ${entry.length} chars, limit is ${MAX_ENTRY_CHARS}`);
  if (entry.includes("\n")) throw new Error("entry must be a single line");
  if (entry !== entry.trim()) throw new Error("entry must not have outer whitespace");
  if (/ {2,}/.test(entry)) throw new Error("entry must not contain double spaces");
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
