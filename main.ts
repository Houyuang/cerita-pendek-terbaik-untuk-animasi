// main.ts — entry runner for the "Cerita Pendek Terbaik untuk Animasi AI" pool.
//
// What this does, in plain terms:
//   1. Works out where this file lives on disk.
//   2. Looks for entry.txt sitting right next to it.
//   3. Reads that file as raw bytes (no decoding, no trimming).
//   4. Sends those exact bytes to standard output.
//
// If the read fails for any reason, we say so on standard error and
// exit with a non-zero status so callers can tell something went wrong.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the directory that contains this script, derived from its own URL.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The story file always lives alongside the runner.
const entryPath = join(scriptDir, "entry.txt");

let entryBytes: Buffer;
try {
  // readFileSync without an encoding returns a Buffer, so the story's
  // bytes pass through untouched — encoding and trailing newline included.
  entryBytes = readFileSync(entryPath);
} catch (err) {
  // Keep the failure loud and simple: message on stderr, exit code 1.
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`main.ts: could not read entry file at ${entryPath}: ${reason}`);
  process.exit(1);
}

// Write the bytes exactly as they were read — nothing added, nothing removed.
process.stdout.write(entryBytes);
