/* Captures de sections : node _suivi/outils/section.mjs /page largeurxhauteur nom selecteur1,selecteur2… */
import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const racine = resolve(new URL('../..', import.meta.url).pathname);
const [page = '/', taille = '1440x900', nom = 'sec', sels = 'body', saison = ''] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 900, isMobile: w < 900 });
const p = await ctx.newPage();
const erreurs = [];
p.on('pageerror', (e) => erreurs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') erreurs.push('console ' + m.text()); });
await p.goto(`${srv.adresse}${page}${saison ? (page.includes('?') ? '&' : '?') + 'saison=' + saison : ''}`, { waitUntil: 'load' });
await p.waitForTimeout(4000);
await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } });
let i = 0;
for (const s of sels.split(',')) {
  const el = p.locator(s).first();
  if (!(await el.count())) { console.log('absent', s); continue; }
  await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600);
  await el.screenshot({ path: resolve(racine, `_suivi/captures/${nom}-${i++}.jpg`), type: 'jpeg', quality: 62 });
}
console.log(erreurs.join('\n') || 'aucune erreur');
await b.close(); await srv.fermer(); process.exit(0);
