/* Regard neuf : capture pleine page d'un dossier de site donné (v1 ou v2). node _suivi/outils/cote.mjs dossier /page nom */
import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const [dossier, page = '/', nom = 'cote'] = process.argv.slice(2);
const srv = await demarrerServeur(resolve(dossier));
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto(srv.adresse + page, { waitUntil: 'load' }); await p.waitForTimeout(4500);
await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 450) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 160)); } });
await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(800);
await p.screenshot({ path: `/tmp/${nom}.png`, fullPage: true });
await b.close(); await srv.fermer(); process.exit(0);
