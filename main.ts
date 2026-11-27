// NusaStat hand-in (Node 22, standard library only).
//
// The site lives in app/ as plain static files — no build step, no
// network requests — and screenshots/ holds renders of it running.
// This program hands both in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes
// dossier.json with the kit's vendored library, so the judge reads
// exactly what the scorer reads. vendor/makefun-frontend.ts stays
// untouched: the scorer rebuilds the dossier with its own copy and
// the two must match byte for byte.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(repoRoot, 'screenshots');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing — the site cannot be handed in without it');
}
if (!existsSync(shotsDir)) {
  throw new Error('screenshots/ is missing — take the site screenshots first');
}
const shotCount = readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error('expected 3 or 4 screenshots, found ' + shotCount);
}
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// Caps mirror the gate: at most 4 screenshots of 256 KiB, app/ at most
// 993 files and 16 MiB, and the dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
