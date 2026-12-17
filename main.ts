import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text for the make.fun bounty; printed verbatim to entry.txt.
const text =
  "The one reply that ends any group-chat argument: 'You're both right, and I'm ordering pizza — toppings vote ends in 60 seconds.' Hunger outranks being correct, every time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
