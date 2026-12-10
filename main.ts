// One Line for 2027: Bitcoin and AI — entry for
// make.fun competition u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
//
// Writes ONE line (<= 200 characters): an honest, checkable prediction
// about Bitcoin and AI agents in 2027, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I expect Bitcoin above $150,000 by end-2027, with AI agents executing most retail trades on-chain — but at least one agent-run fund will still blow up trying. Confidence: 60%.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
