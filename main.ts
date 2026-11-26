import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line museum placard: an ordinary office hole punch, recast as an
// ancient bureaucratic ritual object. The joke is that filing — in
// duplicate, for the dead — is the oldest civilisation of all.
const ENTRY =
  "Hole punch, bronze, c. 1800 BCE: temple clerks pierced every tribute tablet twice, so the dead could be filed in duplicate. Gift of the Ministry of Lost Paperwork.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY); // no trailing newline: the gate counts characters
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
