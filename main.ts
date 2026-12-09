// Scallion-Oil Noodles — make.fun entry for
// "One Instant Noodle Pack, One Genius Upgrade"
// (u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
//
// The upgrade: scallion oil. Sliced spring onions fried in smoking-hot
// oil until their edges blacken — the classic aromatic oil a ramen shop
// ladles over a finished bowl. It is one concrete, kitchen-real move:
// the oil carries smoke and allium fragrance into every strand, and the
// charred bits give the broth a savoury depth the flavour sachet never
// had. No egg, no butter, no chilli drizzle — just hot oil and spring
// onions, done properly.
//
// The program does one thing: it writes that single sentence to
// entry.txt. The sentence is a fixed literal, and the program reads no
// input, no clock and no randomness, so two runs always produce the
// exact same bytes. A guard rejects the line at startup if it ever
// stops being one sentence within the 180-character limit, so a bad
// edit fails loudly instead of shipping a bad entry.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const UPGRADE_LINE =
  "Char sliced spring onions in smoking-hot oil until the edges blacken, then pour that smoky scallion oil over the noodles until the whole bowl smells like a ramen shop.";

// The guard below treats the line as a contract, not a suggestion: any drift past the limit or past one sentence stops the run before a bad entry can ship.
function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentences = line.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !line.trimEnd().endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

checkLine(UPGRADE_LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
writeFileSync(target, UPGRADE_LINE, "utf8");
chmodSync(target, 0o644);

console.log(`wrote ${UPGRADE_LINE.length} characters to ${target}`);
