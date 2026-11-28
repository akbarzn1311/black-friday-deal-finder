// Deal Beacon — the hand-in program (Node 22, standard library only). It
// copies the static site (app/) and its screenshots into the output
// directory and writes dossier.json there, using the vendored make.fun
// dossier library. The library must stay exactly as the kit shipped it:
// the scorer rebuilds the dossier with its own copy and requires the two
// to match byte for byte.
//
// Run it outside the grader with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root: the directory this file sits in.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader writes to /output; anywhere else MAKEFUN_OUTPUT_DIR stands in.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer uses (gate.json): only text_max_bytes shapes the
// dossier's bytes; the others refuse an entry the scorer would refuse.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), {
      recursive: true,
    });
  }
  writeFileSync(
    join(outputDir, 'dossier.json'),
    buildDossier(outputDir, DOSSIER_CAPS),
  );
}

handIn();
