// Renders docs/donate.html and docs/donate-img from the donation page every studio site shares
// (studio-hub/site/donate). The rest of the site is written by hand in docs/index.html, which gives the page its look.
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const docs = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const DONATE_MODULE = join(process.env.STUDIO_HUB_DIR || join(docs, '..', '..', 'studio-hub'), 'site', 'donate', 'donate.mjs');
if (!existsSync(DONATE_MODULE)) throw new Error(`[ERROR] ${DONATE_MODULE} not found: set STUDIO_HUB_DIR to the studio-hub checkout`);
const { donatePageFromIndex, syncDonateImages } = await import(pathToFileURL(DONATE_MODULE).href);

writeFileSync(join(docs, 'donate.html'), donatePageFromIndex({
  docs,
  app: 'dungeon',
  name: 'Dungeon Ultimate',
  repo: 'https://github.com/timoncool/dungeon-ultimate',
  site: 'https://timoncool.github.io/dungeon-ultimate/',
  tokens: '--line:var(--border);--line2:#45342a;--bg2:var(--bg);--ink:var(--text);--body:#d6cabd;--mut:var(--muted);--faint:#76675a;--accent-ink:var(--accent);--accent-soft:rgba(240,194,104,.12);--accent-line:rgba(240,194,104,.34);',
}), 'utf8');
console.log(`[OK] docs/donate.html, docs/donate-img (${syncDonateImages(docs).length} pictures)`);
