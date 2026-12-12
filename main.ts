// Funniest Loading Screen Tip for Real Life
// Writes one loading-screen tip (single sentence, at most 25 words)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Tip: The clothes on your chair are neither clean nor dirty; they are saved at a checkpoint.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
