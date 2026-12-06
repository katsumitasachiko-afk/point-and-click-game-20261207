// Deterministic static hand-in. The game and captures are resolved beside this file.
import { mkdirSync, readdirSync, lstatSync, readFileSync, writeFileSync, chmodSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = dirname(fileURLToPath(import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 };
if (destination === repository || destination.startsWith(join(repository, 'game') + '/') || destination === join(repository, 'game') || destination === join(repository, 'screenshots')) {
  throw new Error('Choose an output directory separate from the shipped game and screenshots.');
}
const screenshotNames = readdirSync(join(repository, 'screenshots')).filter(name => !name.startsWith('.'));
if (screenshotNames.length < 3 || screenshotNames.length > 4) throw new Error('The hand-in needs three or four browser captures.');

function handInDirectory(source: string, target: string): void {
  mkdirSync(target, { recursive: true, mode: 0o755 }); chmodSync(target, 0o755);
  for (const name of readdirSync(source).sort()) {
    const input = join(source, name), output = join(target, name), info = lstatSync(input);
    if (info.isDirectory()) handInDirectory(input, output);
    else if (info.isFile()) { writeFileSync(output, readFileSync(input), { mode: 0o644 }); chmodSync(output, 0o644); }
    else throw new Error('Only ordinary files and directories can be handed in: ' + name);
  }
}

mkdirSync(destination, { recursive: true });
try {
  chmodSync(destination, 0o755);
} catch (error) {
  const code = (error as NodeJS.ErrnoException).code;
  if (code !== 'EPERM' && code !== 'EACCES') throw error;
}
handInDirectory(join(repository, 'game'), join(destination, 'game'));
handInDirectory(join(repository, 'screenshots'), join(destination, 'screenshots'));
const dossier = buildDossier(destination, caps);
if (dossier.byteLength > 1572864) throw new Error('The dossier exceeds the competition’s 1.5 MiB cap.');
writeFileSync(join(destination, 'dossier.json'), dossier, { mode: 0o644 });
chmodSync(join(destination, 'dossier.json'), 0o644);
console.log('Handed in the game, browser renders, and canonical dossier.');
