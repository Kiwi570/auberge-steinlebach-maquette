import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const racine = resolve(new URL('../..', import.meta.url).pathname);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
await p.goto(srv.adresse + '/', { waitUntil: 'load' }); await p.waitForTimeout(4500);
await p.screenshot({ path: resolve(racine, '_suivi/captures/brume-0.jpg'), type: 'jpeg', quality: 70 });
await p.mouse.move(300, 250); for (let i = 0; i <= 30; i++) { await p.mouse.move(300 + i * 30, 250 + Math.sin(i / 4) * 120); await p.waitForTimeout(16); }
await p.waitForTimeout(150);
await p.screenshot({ path: resolve(racine, '_suivi/captures/brume-1.jpg'), type: 'jpeg', quality: 70 });
await p.waitForTimeout(6000);
await p.screenshot({ path: resolve(racine, '_suivi/captures/brume-2.jpg'), type: 'jpeg', quality: 70 });
console.log(err.join('\n') || 'aucune erreur');
await b.close(); await srv.fermer(); process.exit(0);
