// Make the Judge Laugh in One Line — entry program.
//
// Writes a single funny line (159 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, stdlib-only, no network, no input files.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const ENTRY =
  "My Roomba escaped on Tuesday. It left a Post-it on the door: 'I cleaned 4,000 square feet for three years and you still call me the vacuum. My name is Gerald.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

// The harness provides /output; only ensure the directory exists, never
// delete or recreate it, and never copy dotfiles into it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
