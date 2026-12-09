import { mkdirSync, writeFileSync } from "node:fs";

// Out-of-Office One-Liner Showdown — writes one warm, witty auto-reply line.
// Revised: the reply is aimed at the sender, not just at being away.
const LINE =
  "Away recharging my batteries (and my patience) — back soon, and your email gets a proper reply, promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
