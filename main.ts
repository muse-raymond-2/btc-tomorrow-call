// BTC Tomorrow: The Sharpest One-Line Call
//
// One sentence, at most 160 characters: an exact BTC/USD closing price for
// Friday 2026-12-11 plus the single macro catalyst that drives it there.
// The grader runs `node /bot/main.ts` with no network; stdout carries the
// call and $MAKEFUN_OUTPUT_DIR/entry.txt carries the same bytes.
// Entry generated at runtime; entry.txt is never committed to the repo.
// no randomness, no network, no iteration order to vary between runs.
//
// Call logic (grounded 2026-12-10, ~12:45 UTC):
//   - BTC ~$48,300, down ~3.6% on the day, below the $49,275 daily pivot and
//     testing $47,809 (S1) after the Fed hiked 25bp to 4.00-4.25% and
//     signalled more hikes in 2027; November CPI printed the same morning.
//   - Tomorrow (Fri Dec 11) Fed officials Goolsbee, Barkin, Waller and Cook
//     speak — the first official reaction to the hike. Hawkish follow-through
//     breaks S1 and forces stops. Target $46,850 sits below today's low,
//     above the next support shelf, so the move is a clean break, not a crash.
//   - One sentence, one direction (down), one catalyst, no hedging.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 160;

const CALL =
  "BTC closes Friday at $46,850 as Fed speakers double down on yesterday's hawkish hike and the break of $47,809 support triggers a wave of forced selling.";

function checkCall(call: string): void {
  if (call.length === 0 || call.length > MAX_CHARS) {
    console.error(`call is ${call.length} chars, must be 1-${MAX_CHARS}`);
    process.exit(1);
  }
  if (call.trim() !== call || !call.endsWith(".")) {
    console.error("call must be a single trimmed sentence ending in a period");
    process.exit(1);
  }
}

function outputDirs(): string[] {
  const dirs: string[] = [];
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) dirs.push(envDir);
  // Repo root next to this file: the local entry.txt the coordinator picks up.
  dirs.push(dirname(fileURLToPath(import.meta.url)));
  return dirs;
}

function writeEntry(call: string): void {
  const text = call + "\n";
  for (const dir of outputDirs()) {
    try {
      writeFileSync(join(dir, "entry.txt"), text, { mode: 0o644 });
    } catch {
      // The grader mounts /bot read-only, so the repo-root write fails there
      // while MAKEFUN_OUTPUT_DIR succeeds. Never let a failed target fail
      // the run; stdout is the authoritative output either way.
    }
  }
}

function main(): void {
  checkCall(CALL);
  process.stdout.write(CALL + "\n");
  writeEntry(CALL);
}

main();
