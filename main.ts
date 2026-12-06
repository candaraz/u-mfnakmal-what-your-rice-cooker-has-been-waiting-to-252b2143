// What Your Rice Cooker Has Been Waiting to Say — v2
// The cooker speaks for itself: one line into $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is 115 characters, inside the 140-character cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COOKER_LINE =
  "Every night you lift my lid like I might have hidden something better in here. It is rice. It has always been rice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), COOKER_LINE + "\n", "utf8");
