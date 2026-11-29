// Boost make.fun's newest posts on X — entry program.
//
// The entry itself is a list of the entrant's own X posts, kept in
// POSTS.json at the repository root. This program does exactly one
// job: carry that list, byte for byte, from the bot directory into
// the output directory, so the house can read it after the run.
//
// It uses only the Node standard library, touches no network, reads
// no secrets, and writes the same bytes every time it runs. Reading
// the file into a buffer and writing that buffer out keeps the copy
// exact, down to the last byte, even if the list is later replaced
// with the real post addresses.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!existsSync(source)) {
  throw new Error(`POSTS.json not found in bot directory: ${botDir}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), readFileSync(source));
