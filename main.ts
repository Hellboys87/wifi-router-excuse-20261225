import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I dropped your call. It wasn't interference; your meeting said 'one last thing' for the ninth time.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Trim any trailing whitespace/newlines so the file ends with exactly one.
const cleaned = line.trimEnd();

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), cleaned + "\n", "utf8");
