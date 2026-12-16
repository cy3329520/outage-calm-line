import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One calm line for the 3 A.M. outage status page (140 characters max).
// Steady first (data is safe, work is underway), funny second (the coffee),
// and useful throughout (where and how often updates will land).
const entry =
  "3:04 a.m. status: production is down, your data is safe, coffee is on — engineers are fixing it now, updates every 20 minutes.";

if (entry.length > 139) throw new Error(`entry too long: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
