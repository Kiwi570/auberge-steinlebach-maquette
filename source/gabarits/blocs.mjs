/* Blocs partagés par les pages : médaillon, titres à mot en italique, plan de l'accès, cartes de séjour, appel final.
   Mêmes composants sur toutes les pages (un seul système). */
import { html, brut } from '../../outils/gabarit.mjs';

/* Titre de section : texte, puis un mot en italique et en couleur. */
export const titre = (c, cle, { niveau = 2, anime = 'lignes', classe = '' } = {}) => {
  const t = `<h${niveau}${classe ? ` class="${classe}"` : ''} data-anime="${anime}">`;
  return html`${brut(t)}${c.t(cle + '.titre')} <em>${c.t(cle + '.titreMot')}</em>${brut(`</h${niveau}>`)}`;
};

/* Médaillon : la vache du logo dans un disque blanc, entouré d'un anneau de texte qui tourne. */
export const medaillon = (c, { centre = true, classe = '' } = {}) => html`<div class="medaillon ${classe}"${centre ? brut(' data-iris-centre="disque"') : ''} data-effet="medaillon" data-grille="fil">
  <svg class="medaillon-anneau" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="anneau-${c.page.cle}${classe ? '-' + classe.replace(/\s+/g, '-') : ''}" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs><text><textPath href="#anneau-${c.page.cle}${classe ? '-' + classe.replace(/\s+/g, '-') : ''}" textLength="508" lengthAdjust="spacing">${c.s('commun.anneau')}</textPath></text></svg>
  <button type="button" class="medaillon-disque" data-cloche aria-label="${c.s('commun.cloche')}"><img src="/assets/images/logo-192.png" alt="" width="141" height="96"></button>
</div>`;

/* Plan schématique de l'accès : station, parking déneigé, chemin jusqu'à l'auberge, GR 5, route des Crêtes. */
export const plan = (c, { id = 'plan' } = {}) => html`<figure class="plan" id="${id}" data-visuel>
  <svg viewBox="0 0 800 520" role="group" aria-labelledby="${id}-titre">
    <title id="${id}-titre">${c.t('plan.titre')}</title>
    <g class="plan-courbes" fill="none" stroke-width="1.4">
      <path d="M-20 140 C 120 90, 240 120, 360 96 S 620 40, 820 70"/>
      <path d="M-20 200 C 140 150, 260 186, 380 160 S 640 104, 820 132"/>
      <path d="M-20 268 C 150 222, 280 258, 400 232 S 650 176, 820 204"/>
      <path d="M-20 340 C 160 300, 290 336, 410 312 S 660 256, 820 282"/>
      <path d="M-20 414 C 170 380, 300 414, 420 392 S 670 336, 820 362"/>
      <path d="M-20 488 C 180 458, 310 490, 430 470 S 680 418, 820 444"/>
    </g>
    <path class="plan-route" d="M-10 300 C 120 280, 220 240, 330 230 S 520 250, 600 236 S 720 200, 810 214" fill="none"/>
    <path class="plan-route plan-route--ballon" d="M600 236 C 650 300, 690 380, 760 470" fill="none"/>
    <path class="plan-gr" d="M40 120 C 150 150, 230 178, 300 190 S 430 214, 470 260 S 560 360, 640 520" fill="none"/>
    <path class="plan-gr plan-gr--blanc" d="M40 120 C 150 150, 230 178, 300 190 S 430 214, 470 260 S 560 360, 640 520" fill="none"/>
    <path class="plan-chemin" data-chemin d="M556 252 C 540 200, 500 168, 450 150 S 360 128, 318 112" fill="none" data-fx-trait/>
    <g class="plan-station" transform="translate(556 252)"><circle r="11"/><text x="18" y="5">${c.s('plan.station')}</text><text class="plan-sous" x="18" y="26">${c.s('plan.parking')}</text></g>
    <g class="plan-auberge" transform="translate(318 112)"><circle r="16"/><circle class="plan-auberge-coeur" r="6"/><text x="-24" y="-30" text-anchor="middle">${c.s('plan.auberge')}</text><text class="plan-sous" x="-24" y="-10" text-anchor="middle">${c.s('plan.altitude')}</text></g>
    <g class="plan-marcheur" data-marcheur transform="translate(556 252)" role="slider" tabindex="0" aria-label="${c.s('plan.marcheur')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="${c.s('plan.etapes.parking.titre')}" aria-orientation="horizontal"><circle class="plan-marcheur-prise" r="46"/><g class="plan-marcheur-corps"><circle class="plan-marcheur-halo" r="17"/><circle class="plan-marcheur-disque" r="17"/><g class="plan-marcheur-picto"><circle cx="1" cy="-8" r="2.6"/><path d="M0 -4 L-1.5 3 L-5 9 M-1.5 3 L3 9 M0 -3.5 L4 0.5 M0 -3.5 L-4 -0.5"/></g></g></g>
    <text class="plan-etiquette plan-etiquette--chemin" x="372" y="176" transform="rotate(-18 372 176)">${c.s('plan.chemin')}</text>
    <text class="plan-etiquette plan-etiquette--gr" x="176" y="196">${c.s('plan.gr5')}</text>
    <text class="plan-etiquette" x="18" y="322">← ${c.s('plan.kruth')}</text>
    <text class="plan-etiquette" x="782" y="196" text-anchor="end">${c.s('plan.guebwiller')} →</text>
    <text class="plan-etiquette" x="752" y="452" text-anchor="end">${c.s('plan.ballon')} ↘</text>
    <text class="plan-etiquette plan-etiquette--route" x="236" y="262">${c.s('plan.crêtes')}</text>
  </svg>
  <figcaption>${c.t('commun.planIndicatif')}</figcaption>
</figure>
<div class="plan-etapes-bloc">
  <p class="plan-etapes-titre">${c.t('plan.etapesTitre')} <span>${c.t('plan.consigne')}</span></p>
  <ol class="plan-etapes">${ETAPES.map(([cle, seuil], i) => html`<li data-etape data-seuil="${seuil}" data-titre="${c.s(`plan.etapes.${cle}.titre`)}" data-texte="${c.s(`plan.etapes.${cle}.texte`)}"${i === 0 ? brut(' class="plan-etape--faite plan-etape--ici"') : ''}><button type="button" class="plan-etape-bouton"><span class="plan-etape-num" aria-hidden="true">${i + 1}</span><span class="plan-etape-nom">${c.t(`plan.etapes.${cle}.titre`)}</span></button></li>`)}</ol>
  <p class="plan-etape-texte" data-etape-texte aria-live="polite"><strong>${c.t('plan.etapes.parking.titre')} · </strong>${c.t('plan.etapes.parking.texte')}</p>
</div>`;

/* Étapes réelles de l'accès d'hiver, avec leur place le long du chemin (0 : station, 1 : auberge). */
const ETAPES = [['parking', 0], ['speck', 0.1], ['chemin', 0.36], ['bagages', 0.68], ['auberge', 1]];

/* Carte d'une date ou d'une sortie : prix au recto, toujours visible.
   Avec { date: true }, toutes les cartes portent le même en-tête (jour et mois sur fond sapin, crête dessinée) :
   même poids visuel pour chaque date, quelle que soit la photo disponible. */
const crete = brut('<svg class="carte-sejour-crete" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 L0 38 C 40 30, 70 18, 110 22 S 170 40, 210 30 S 280 6, 320 14 S 380 30, 400 26 L400 60 Z"/></svg>');
const blocDate = (c, s) => html`<div class="carte-sejour-date" aria-hidden="true">${s.debut ? html`<span>${new Date(s.debut.slice(0, 10) + 'T12:00').getDate()}</span><small>${new Intl.DateTimeFormat('fr-FR', { month: 'long' }).format(new Date(s.debut.slice(0, 10) + 'T12:00'))}</small>` : html`<span>✶</span><small>${c.t('accueil.sejours.toutLHiver')}</small>`}${crete}</div>`;
export const carteSejour = (c, s, { lien = true, date = false } = {}) => html`<article class="carte-sejour${s.image && !date ? '' : ' carte-sejour--sans-image'}" data-sejour="${s.id}"${s.debut ? brut(` data-debut="${s.debut}"`) : ''}${s.fin ? brut(` data-fin="${s.fin}"`) : ''}>
  ${s.image && !date ? c.media({ nom: s.image, alt: s.imageAlt, classe: 'carte-sejour-media', sizes: '(max-width: 760px) 90vw, 30vw', ratio: '4 / 3' }) : blocDate(c, s)}
  <div class="carte-sejour-corps">
    <p class="carte-sejour-quand">${s.quand}</p>
    <h3>${s.titre}</h3>
    <p class="carte-sejour-prix" data-prix><strong>${s.prix}</strong> ${s.unite}</p>
    ${lien ? html`<p class="carte-sejour-lien">${c.lien('sejours', { ancre: s.id, texte: c.t('accueil.sejours.reserver'), classe: 'lien-fleche', attrs: `aria-label="${c.s('accueil.sejours.reserver')} : ${s.titre.replace(/"/g, '')}"` })}</p>` : ''}
  </div>
</article>`;

/* Appel final, propre à chaque page : la mer de nuages au lever du soleil, une première ligne qui change,
   « au-dessus des nuages » en commun. La table met le téléphone en premier, les groupes le devis. */
export const appel = (c) => {
  const k = `appel.${c.page.cle}`;
  const tel = (classe) => html`<a class="${classe}" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('commun.reserverTable')} · ${c.site.contact.telephone}</a>`;
  const sejour = (classe) => c.lien('venir', { ancre: 'demande', classe, texte: c.t('appel.sejour'), attrs: 'data-survol="magnetique"' });
  const actions = c.page.cle === 'la-table' ? html`${tel('bouton')}${sejour('bouton bouton--clair')}`
    : c.page.cle === 'groupes' ? html`${c.lien('groupes', { ancre: 'devis', classe: 'bouton', texte: c.t('appel.devis'), attrs: 'data-survol="magnetique"' })}${tel('bouton bouton--clair')}`
    : html`${sejour('bouton')}${tel('bouton bouton--clair')}`;
  return html`<section class="appel" id="appel">
  ${c.media({ nom: 'grok/appel-nuages', alt: c.s('appel.alt'), classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="appel-contenu conteneur">
    ${medaillon(c, { centre: false, classe: 'medaillon--appel' })}
    <h2 data-anime="lignes">${c.t(`${k}.titre1`)}<br>${c.t('appel.titre2')} <em>${c.t('appel.titreMot')}</em></h2>
    <p data-anime>${c.t(`${k}.texte`)}</p>
    <p class="appel-actions" data-anime>${actions}</p>
  </div>
</section>`;
};
