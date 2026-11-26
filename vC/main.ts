// u-aldy998-the-one-line-cat-joke-that-lands-a7b18262 — variant vC
// Writes exactly one original line (one joke about cats) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: a sixty-dollar bed loses to its own box.
// Clean laundry as the throne, judgment as the hobby.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I bought my cat a $60 bed; it sleeps in the cardboard box it came in, on top of my clean laundry, judging me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
