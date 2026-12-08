// HARBORLIGHT DERBY — the entrypoint: hand the game in.
//
// Copies game/ and screenshots/ into the hand-in directory and writes
// dossier.json there with the kit's buildDossier, so the dossier the judge
// reads is exactly the one the library writes from those files.
//
//   node main.ts
//
// The hand-in directory is /output on the grader. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// The caps the bounty hands buildDossier: the dossier text cap, at most
// four screenshots of at most 256 KiB each, and the game/ tree caps.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const IMAGE_EXT = /\.(png|jpe?g)$/i;
const SHOT_MAX_BYTES = 262144;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function fail(message: string): never {
  console.error('main.ts: ' + message);
  process.exit(1);
}

function imageNames(dir: string): string[] {
  return readdirSync(dir).filter((name) => IMAGE_EXT.test(name)).sort();
}

function checkInputs(): string[] {
  const gameDir = join(repoRoot, 'game');
  if (!existsSync(gameDir) || !statSync(gameDir).isDirectory()) {
    fail('game/ is missing from ' + repoRoot);
  }
  const index = join(gameDir, 'index.html');
  if (!existsSync(index)) fail('game/index.html is missing');
  if (statSync(index).size > 1024 * 1024) fail('game/index.html is over the 1 MiB cap');

  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(shotsDir) || !statSync(shotsDir).isDirectory()) {
    fail('screenshots/ is missing from ' + repoRoot);
  }
  const images = imageNames(shotsDir);
  if (images.length < 3 || images.length > CAPS.screenshots.max) {
    fail('screenshots/ must hold 3 or 4 images, found ' + images.length);
  }
  for (const name of images) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > SHOT_MAX_BYTES) {
      fail('screenshot ' + name + ' is ' + bytes + ' bytes, over the 256 KiB cap');
    }
  }
  return images;
}

function handIn(images: string[]): void {
  // Start from an empty hand-in directory so a stale file can never
  // ride along with the entry.
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });

  cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
  for (const name of images) {
    cpSync(join(repoRoot, 'screenshots', name), join(outDir, 'screenshots', name));
  }
  // The captions travel with the entry, beside the dossier, not inside it.
  const captions = join(repoRoot, 'shots.json');
  if (existsSync(captions)) cpSync(captions, join(outDir, 'shots.json'));
}

function main(): void {
  const images = checkInputs();
  handIn(images);
  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, CAPS);
  } catch (err) {
    fail('buildDossier refused the entry: ' + (err instanceof Error ? err.message : String(err)));
  }
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('handed in: game/ + ' + images.length + ' screenshots -> ' + outDir);
  console.log('dossier.json: ' + dossier.length + ' bytes');
}

main();
