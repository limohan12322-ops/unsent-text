import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sam, when you said 'text me when you get home' that last night in Leeds, I did get home — I just didn't know how to tell you it didn't feel like home anymore.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
