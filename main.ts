import * as fs from "node:fs";
import * as path from "node:path";

// One line, one excuse: a smart-home update as the boss-proof reason for
// being late — a premise the rest of the field will not be using, told
// deadpan like a real excuse someone would actually give.
const LINE =
  "My fridge updated overnight and locked the kitchen until I agreed to its new terms and conditions.";

const MAX_LEN = 159;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
