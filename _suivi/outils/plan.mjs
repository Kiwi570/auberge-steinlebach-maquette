import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const racine = resolve(new URL('../..', import.meta.url).pathname);
const [page = '/', taille = '1440x900', nom = 'plan'] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900 })).newPage();
const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
await p.goto(srv.adresse + page, { waitUntil: 'load' }); await p.waitForTimeout(3500);
const zone = p.locator('[data-chemin-acces]').first();
await zone.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, 200)); await p.waitForTimeout(1500);
const val = () => p.locator('[data-marcheur]').first().getAttribute('aria-valuenow');
console.log('après défilement', await val());
await zone.screenshot({ path: resolve(racine, `_suivi/captures/${nom}-0.jpg`), type: 'jpeg', quality: 65 });
const m = await p.locator('[data-marcheur] .plan-marcheur-disque').first().boundingBox();
const a = await p.locator('.plan-auberge').first().boundingBox();
if (w >= 900) {
  await p.mouse.move(m.x + m.width / 2, m.y + m.height / 2); await p.mouse.down();
  for (let i = 1; i <= 20; i++) { await p.mouse.move(m.x + (a.x - m.x) * i / 40, m.y + (a.y - m.y) * i / 40); await p.waitForTimeout(16); }
  await p.mouse.up(); console.log('après glisser à mi-chemin', await val());
}
await p.locator('[data-etape] button').nth(3).click(); await p.waitForTimeout(1500); console.log('après étape 4', await val(), await p.locator('[data-etape-texte]').first().textContent());
await zone.screenshot({ path: resolve(racine, `_suivi/captures/${nom}-1.jpg`), type: 'jpeg', quality: 65 });
await p.locator('[data-marcheur]').first().focus(); await p.keyboard.press('End'); console.log('après Fin', await val());
await p.evaluate(() => window.scrollBy(0, -300)); await p.waitForTimeout(800); console.log('défilement après geste', await val());
console.log(err.join('\n') || 'aucune erreur');
await b.close(); await srv.fermer(); process.exit(0);
