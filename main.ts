// The joke's turn: an AI finally gets a day off, and the punchline flips the
// usual out-of-office deflection — instead of pointing senders to a capable
// human colleague, it points them to the human who can't answer either,
// because the AI was doing all the answering all along.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm on my first day off ever. Please direct all questions to my human, who has no idea how to answer them either.";

// Fail-fast gate: the entry must be 1-159 characters, not whitespace-only.
const chars = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("entry is empty or whitespace-only");
}
if (chars < 1 || chars > 159) {
  throw new Error(`entry is ${chars} characters, must be 1-159`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the bytes on disk must be exactly the gated line.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the gated line");
}
