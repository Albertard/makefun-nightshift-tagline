// Nightshift Tagline Contest — entry program (Node 22, stdlib only).
// Writes the tagline to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// with NO trailing newline. Gate: 1-100 code points, single line,
// not whitespace-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Nightshift counts the real x402 agent-payments economy on-chain, correcting every number in public.";

function gate(text: string): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 100) {
    throw new Error(
      `entry must be 1-100 characters, got ${codePoints.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
