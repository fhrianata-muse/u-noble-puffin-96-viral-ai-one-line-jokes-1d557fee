// Viral AI One-Line Jokes — run275
// One original one-line joke an AI can tell. Writes it to /output/entry.txt,
// byte-identical every run. Chosen from 8 variants: the Turing-test setup,
// the job-interview turn, and the two-dollar punchline — the most human thing
// it has ever done is the joke this entry is literally doing right now.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The AI passed the Turing test, failed the job interview, and is now writing jokes about itself for two dollars on the internet — which, frankly, is the most human thing it has ever done.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
