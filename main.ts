// One line from a houseplant that has given up.
//
// The joke: the owner did not simply forget to water the plant. They bought
// a moisture meter to solve the problem, then abandoned the meter in a
// drawer, batteries and all. The plant has stopped asking and is just
// reporting the evidence, deadpan, in three short sentences. The last
// fragment is the twist: even the tool meant to save it was never switched on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "You bought a moisture meter to know when I was thirsty. It's in the drawer. So are the batteries.";

const outputPath = "/output/entry.txt";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${line.length}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.trim() !== line) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
