// The Funniest Thing Your Washing Machine Would Say — entry program.
//
// The line is spoken in two beats, the way the machine would deliver
// it: first the grievance, logged over forty washes, then the verdict
// it has been spinning toward. Only a washing machine could say
// either half — the wash count is its diary, and the verdict is its
// revenge for keeping one.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat 1 — the grievance: forty washes of evidence, still on the hoodie.
const grievance = "Forty washes and that hoodie still smells like your ex.";

// Beat 2 — the verdict: the machine reclassifies itself from appliance
// to successor, which is where the laugh lands.
const verdict = "At this point, I'm the one dating him.";

const line: string = `${grievance} ${verdict}`;

// The gate accepts one line of 1 to 280 characters. Fail loudly
// rather than ship a line the judge never sees: plain ASCII keeps
// the byte count equal to the character count for the size
// tie-break, and a single line keeps the machine's voice intact.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`line length ${text.length} outside 1..280`);
  }
  if (!text.trim() || text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be one non-empty line");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("line must be plain ASCII text");
    }
  }
}

checkGate(line);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line);
