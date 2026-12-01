import { chromium } from 'playwright';
import { demarrerServeur } from '../../_audit/serveur.mjs';
import { resolve } from 'node:path';
const racine = resolve(new URL('../..', import.meta.url).pathname);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 800, height: 900 } })).newPage();
await p.goto(srv.adresse + '/venir'); await p.waitForTimeout(3000);
console.log(JSON.stringify(await p.evaluate(async () => {
  await document.fonts.ready;
  const larges = [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > 786).map((e) => e.tagName + '.' + String(e.className).slice(0, 40) + ' ' + Math.round(e.getBoundingClientRect().right)).slice(0, 12);
  const mesurer = (f, t) => { const s = document.createElement('span'); s.style.cssText = `font-family:${f};font-size:100px;font-weight:620;position:absolute;white-space:nowrap;visibility:hidden`; s.textContent = t; document.body.appendChild(s); const w = s.getBoundingClientRect().width; s.remove(); return Math.round(w); };
  const t = "au-dessus des nuages L'auberge";
  return { larges, fraunces: mesurer('Fraunces', t), liberation: mesurer("'Liberation Serif'", t), dejavu: mesurer("'DejaVu Serif'", t), serif: mesurer('serif', t), georgia: mesurer('Georgia', t),
    fig: mesurer('Figtree', 'Une table de saison et 64 couchages'), arial: mesurer('Arial', 'Une table de saison et 64 couchages'), libsans: mesurer("'Liberation Sans'", 'Une table de saison et 64 couchages'), sans: mesurer('sans-serif', 'Une table de saison et 64 couchages') };
})));
await b.close(); await srv.fermer(); process.exit(0);
