// SUNREEL entry packager: copies game/ + screenshots/ to the output dir and
// writes the make.fun dossier. Never writes into the script's own directory.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`SUNREEL packaged to ${out} (dossier ${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`DossierError: ${err.message}`);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
}
