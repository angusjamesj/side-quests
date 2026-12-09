// Builds www/ for the native app: copies the website files from one folder up, then downloads the
// libraries the site normally loads from the internet (map, Firebase, fonts) and points the app at
// those local copies, so nothing executable is fetched at runtime (App Store guideline 2.5.2).
import { mkdirSync, copyFileSync, rmSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), web = join(here, '..'), out = join(here, 'www');
const files = ['index.html', 'app.js', 'style.css', 'firebase-config.js', 'manifest.webmanifest',
  'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'privacy.html', 'support.html'];
rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'vendor', 'firebase'), { recursive: true }); mkdirSync(join(out, 'vendor', 'fonts'), { recursive: true });
for (const f of files) {
  if (!existsSync(join(web, f))) { console.error('Missing ' + f + ' in the website folder'); process.exit(1); }
  copyFileSync(join(web, f), join(out, f));
}
const get = async (url, opts) => { const r = await fetch(url, opts); if (!r.ok) throw new Error(url + ' → ' + r.status); return r; };

// MapLibre
const ML = 'https://unpkg.com/maplibre-gl@4.7.1/dist/';
for (const f of ['maplibre-gl.js', 'maplibre-gl.css']) writeFileSync(join(out, 'vendor', f), Buffer.from(await (await get(ML + f)).arrayBuffer()));

// Firebase (its files import each other by full URL, so rewrite those to local paths)
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
for (const f of ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js']) {
  const txt = (await (await get(FB + f)).text()).split(FB).join('./');
  writeFileSync(join(out, 'vendor', 'firebase', f), txt);
}

// Google Fonts: save the stylesheet and every font file it uses
const fontsCss = await (await get('https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600&display=swap',
  { headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' } })).text();
let css = fontsCss, n = 0;
for (const url of [...new Set(fontsCss.match(/https:\/\/fonts\.gstatic\.com\/[^)]+/g) || [])]) {
  const name = 'f' + (n++) + '.woff2';
  writeFileSync(join(out, 'vendor', 'fonts', name), Buffer.from(await (await get(url)).arrayBuffer()));
  css = css.split(url).join('fonts/' + name);
}
writeFileSync(join(out, 'vendor', 'fonts.css'), css);

// Point index.html at the local copies
let html = readFileSync(join(out, 'index.html'), 'utf8');
html = html.replace(/<link rel="preconnect"[^>]*>\n?/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link href="vendor/fonts.css" rel="stylesheet">')
  .replace('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css', 'vendor/maplibre-gl.css')
  .replace('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js', 'vendor/maplibre-gl.js')
  .replace(/<script>window\.maplibregl\|\|document\.write[^\n]*<\/script>\n?/, '');
writeFileSync(join(out, 'index.html'), html);
console.log('www/ is ready: ' + files.length + ' app files, plus local copies of the map, Firebase and fonts.');
