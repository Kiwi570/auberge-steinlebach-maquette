/* Captures de travail : node _suivi/outils/capture.mjs /page largeurxhauteur [defile] [nom] */
import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const racine = resolve(new URL('../..', import.meta.url).pathname);
const [page = '/', taille = '1366x768', defile = '0', nom = 'cap', pleine = ''] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(racine);

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 900, isMobile: w < 900 });
const p = await ctx.newPage();
const erreurs = [];
p.on('pageerror', (e) => erreurs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') erreurs.push('console ' + m.text()); });
await p.goto(`${srv.adresse}${page}`, { waitUntil: 'load' });
await p.waitForTimeout(5000);
if (pleine === 'plein') { await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 140)); } }); await p.waitForTimeout(1800); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600); }
if (+defile) { await p.evaluate((y) => window.scrollTo(0, y), +defile); await p.waitForTimeout(1500); }
await p.screenshot({ path: resolve(racine, `_suivi/captures/${nom}.jpg`), type: 'jpeg', quality: 70, fullPage: pleine === 'plein' });
console.log(erreurs.join('\n') || 'aucune erreur');
await b.close(); await srv.fermer(); process.exit(0);
