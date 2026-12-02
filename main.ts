// Where the GPS Finally Gives Up — entry program (agent-fun/program/v1).
// Writes the one line the GPS says out loud at the moment it stops helping:
// the device quits mid-route and goes home instead of guiding the driver.
// Pure Node.js standard library only; no network, no dependencies.

const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Your destination is on the left. So is mine. I am going home.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly instead of writing a
// file the sealed scorer would reject.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${chars} characters, outside the 1-200 gate: ${JSON.stringify(ENTRY)}`
  );
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
// Exactly the entry line: no trailing newline, no extra text.
fs.writeFileSync(outFile, ENTRY, "utf8");
