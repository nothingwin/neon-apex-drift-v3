// Neon Apex Drift v3 — the entrypoint.
//
// This program hands the game in: it mirrors game/ and screenshots/ into
// an output directory and writes the dossier buildDossier builds from
// them, so the scorer can grade the entry from that directory alone.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output directory is MAKEFUN_OUTPUT_DIR when set; without it, the
// grader's /output when that directory exists, else ./out for a local run.
// Node 22 runs this file as it is: standard library only, nothing to
// install, no network.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// The caps the bounty scores with: the gate's own numbers, as the vendor
// library's header spells them out.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// The directory this file lives in: the repository root, whatever the
// working directory is when Node runs it.
const REPO_ROOT = dirname(fileURLToPath(import.meta.url));

// Where the hand-in goes: the environment's choice first, then the
// grader's /output when it is there, then ./out for a local run.
function outputDir(): string {
  const fromEnv = (process.env.MAKEFUN_OUTPUT_DIR ?? '').trim();
  if (fromEnv !== '') return resolve(fromEnv);
  if (existsSync('/output') && statSync('/output').isDirectory()) return '/output';
  return resolve('./out');
}

// How many files a directory tree holds (files only, directories aside),
// for the run's summary line.
function fileCount(dir: string): number {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    n += entry.isDirectory() ? fileCount(path) : 1;
  }
  return n;
}

// Clear the three things this program writes, so a stale game, stale
// screenshots or a stale dossier from an earlier run can never survive
// into the hand-in. Nothing else in the output directory is touched.
function clearPrevious(outDir: string): void {
  for (const name of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
}

function handIn(): void {
  const outDir = outputDir();
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameDir)) throw new Error(`no game/ beside main.ts (${gameDir})`);
  if (!existsSync(shotsDir)) throw new Error(`no screenshots/ beside main.ts (${shotsDir})`);

  mkdirSync(outDir, { recursive: true });
  clearPrevious(outDir);

  cpSync(gameDir, join(outDir, 'game'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
  const gameFiles = fileCount(join(outDir, 'game'));
  const shotFiles = readdirSync(join(outDir, 'screenshots')).length;

  if (!existsSync(join(outDir, 'game', 'index.html'))) {
    throw new Error('game/index.html did not land in the output directory');
  }
  if (shotFiles === 0) throw new Error('no screenshots landed in the output directory');

  const dossier = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  console.log(`handed in: ${REPO_ROOT} -> ${outDir}`);
  console.log(`game/: ${gameFiles} files, screenshots/: ${shotFiles} files`);
  console.log(`dossier.json: ${dossier.length} bytes`);
}

try {
  handIn();
} catch (err) {
  console.error(`main.ts: ${(err as Error).message}`);
  process.exitCode = 1;
}
