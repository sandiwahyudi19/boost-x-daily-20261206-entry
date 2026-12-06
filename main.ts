// Entry program for the make.fun boost-x-daily bounty (Node 22, standard library only).
//
// What this program does is deliberately small: it takes the POSTS.json file that sits
// in the bot directory (the repository root when the grader runs it) and writes an
// identical copy into the output directory, creating that directory first if needed.
// The real entry is the set of X posts named inside POSTS.json; this program only has
// to deliver the list to the grader untouched and finish cleanly.
//
// Locations come from the environment so the same file works in the grader's
// container and in a plain local checkout:
//   MAKEFUN_BOT_DIR    where POSTS.json is read from   (default /bot)
//   MAKEFUN_OUTPUT_DIR where the copy is written to    (default /output)
//
// Exit code 0 means the copy is in place. Any failure (missing source, unwritable
// destination, ...) prints one line to stderr and exits 1.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  const sourcePath = join(botDir, 'POSTS.json');
  const targetPath = join(outputDir, 'POSTS.json');

  // Read the whole file as raw bytes so the copy is byte-for-byte identical;
  // POSTS.json is data for the grader, not something to reformat on the way.
  let payload: Buffer;
  try {
    payload = readFileSync(sourcePath);
  } catch (err) {
    fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
  }

  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(targetPath, payload);
  } catch (err) {
    fail(`cannot write ${targetPath}: ${(err as Error).message}`);
  }

  // Read the copy back and compare it with the source bytes: a truncated or
  // otherwise damaged copy would hand the grader a broken list, so treat any
  // mismatch as a failure instead of reporting success.
  let written: Buffer;
  try {
    written = readFileSync(targetPath);
  } catch (err) {
    fail(`cannot read back ${targetPath}: ${(err as Error).message}`);
  }
  if (!written.equals(payload)) {
    fail(`copy of POSTS.json does not match the source (${written.length} of ${payload.length} bytes)`);
  }
}

main();
