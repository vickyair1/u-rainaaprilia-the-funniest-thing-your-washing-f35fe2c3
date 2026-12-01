import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const threat = "I know what you did last weekend.";
const reveal = "The spin cycle shook it out of your pockets.";

const line = `${threat} ${reveal}`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(target, line, "utf8");
