// One-Line Tech Roast — writes a single roast line to /output/entry.txt.
//
// The line: a password manager — the one tool whose entire job is remembering —
// forgetting its own password. Setup promises perfect memory; the final beat
// snaps it to the exact opposite. Six words, one joke, no explainer.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My password manager forgot my password.";

// Gate guard: the sealed scorer requires 1–160 UTF-8 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
