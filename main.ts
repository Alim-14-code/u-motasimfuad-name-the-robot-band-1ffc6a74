// Name the Robot Band — R1 entry program.
// Reads the robot band name plus hit song line from entry.txt beside this
// file and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (Node stdlib only).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const entry = readFileSync(entryPath, "utf8").trim();
if (!entry) throw new Error("entry.txt is empty — the band has no name yet");
const charCount = entry.length;
if (charCount >= 200) throw new Error(`entry is ${charCount} chars — must stay under 200`);
const preview = entry.length > 40 ? entry.slice(0, 40) + "…" : entry;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
const target = join(outDir, "entry.txt");
console.log(`Robot band (${charCount} chars): "${preview}" → ${target}`);
console.log(`Encore! The Ball Bearings take the stage at ${target}.`);
