// Banana cake, one-pound method: equal weights of butter, sugar, eggs,
// bananas and self-raising flour, folded briefly so the crumb stays soft.
// This script only relays the finished recipe text unchanged into the
// output directory; it never rewords, trims, or reorders a single line.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const recipePath = join(dir, "entry.txt");
if (!existsSync(recipePath)) {
  throw new Error(`recipe text missing: ${recipePath}`);
}
const text = readFileSync(recipePath, "utf-8");
if (text.trim().length === 0) {
  throw new Error("recipe text is empty; refusing to write a blank entry");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
