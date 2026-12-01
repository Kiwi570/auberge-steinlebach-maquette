/* La table : ouverture en éventail de trois vraies assiettes, la cuisine, les assiettes, le repas marcaire,
   les fromages des voisins, les salles et les groupes, l'appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appel } from '../gabarits/blocs.mjs';

export const page = { cle: 'la-table', fichier: 'la-table', imagePartage: 'plat-choucroute-1200.webp' };

const icone = {
  munster: '<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="52" rx="50" ry="18"/><path d="M10 40v12M110 40v12"/><ellipse cx="60" cy="40" rx="50" ry="18"/><path d="M40 36c6-4 14-5 20-2"/></svg>',
  bargkass: '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M12 60 L100 24 L108 60 Z"/><path d="M12 60v8h96v-8"/><circle cx="72" cy="48" r="4"/><circle cx="88" cy="40" r="3"/><circle cx="56" cy="54" r="2.5"/></svg>',
  gendarme: '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M14 48 C 14 36, 30 34, 60 34 S 106 36, 106 48 S 90 60, 60 60 S 14 60, 14 48 Z"/><path d="M106 48h8M6 48h8"/><path d="M34 40v16M52 38v20M70 38v20M88 40v16"/></svg>',
};

export default (c) => {
  const plats = c.donnees.plats;
  return html`
<section class="ouv-page ouv-table" id="debut">
  <div class="conteneur ouv-page-grille">
    <div class="ouv-page-texte">
      <p class="surtitre ouv-anime" data-anime="gsap">${c.t('table.ouv.surtitre')}</p>
      <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('table.ouv.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('table.ouv.titre2')} <em>${c.t('table.ouv.titreMot')}</em></span></span></h1>
      <div class="ouv-anime" data-anime="gsap">
        <p class="ouv-texte masque-ecran-bas">${c.t('table.ouv.texte')}</p>
        <p class="ouv-actions">
          <a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-action-principale data-survol="magnetique">${c.t('commun.reserverTable')} · ${c.site.contact.telephone}</a>
          <a class="bouton bouton--contour" href="#marcaire">${c.t('table.marcaire.titre')} ${c.t('table.marcaire.titreMot')}</a>
        </p>
        <p class="ouv-info" data-info-cle><span class="pastille-saison" aria-hidden="true"></span>${c.t('table.ouv.info')}</p>
      </div>
    </div>
    <div class="eventail" data-eventail data-effet="eventail" data-iris-centre>
      ${plats.slice(0, 3).map((p, i) => c.media({ nom: p.image, alt: p.alt, classe: `eventail-assiette eventail-assiette--${i + 1}`, sizes: '(max-width: 760px) 50vw, 26vw', ratio: '1 / 1', priorite: i === 0 }))}
    </div>
  </div>
</section>

<section class="table-cuisine conteneur" id="cuisine">
  <div class="table-cuisine-texte">
    <h2 data-anime="lignes">${c.t('table.cuisine.titre')}</h2>
    <p data-anime>${c.t('table.cuisine.texte')}</p>
    <p data-anime>${c.t('table.cuisine.texte2')}</p>
    <p class="petit" data-anime>${c.t('table.cuisine.allergenes')}</p>
  </div>
  <ul class="table-galerie" data-anime="cascade">
    ${plats.slice(2).map((p) => html`<li>${c.media({ nom: p.image, alt: p.alt, classe: 'table-galerie-media', sizes: '(max-width: 760px) 45vw, 20vw', ratio: '1 / 1' })}${p.nom ? html`<span>${p.nom}</span>` : ''}</li>`)}
  </ul>
  <p class="table-galerie-note petit" data-anime>${c.t('table.assiettes.texte')}</p>
</section>

<section class="bande-sapin table-marcaire-bande" id="marcaire">
  <div class="conteneur table-marcaire-grille">
    ${c.media({ nom: 'plat-plateau', alt: c.s('table.marcaire.alt'), classe: 'table-marcaire-media', sizes: '(max-width: 760px) 90vw, 44vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    <div>
      ${titre(c, 'table.marcaire')}
      <p data-anime>${c.t('table.marcaire.texte')}</p>
      <p data-anime>${c.lien('groupes', { ancre: 'devis', params: 'occasion=bus', classe: 'bouton', texte: c.t('table.marcaire.action') })}</p>
    </div>
  </div>
</section>

<section class="table-voisins-section conteneur" id="voisins">
  <div class="table-voisins-tete">
    <h2 data-anime="lignes">${c.t('table.voisins.titre')}</h2>
    <p data-anime>${c.t('table.voisins.texte')}</p>
  </div>
  <ul class="voisins" data-anime="cascade">
    ${['munster', 'bargkass', 'gendarme'].map((k) => html`<li class="voisin"><span class="voisin-icone" data-fx="trace" data-visuel>${brut(icone[k])}</span><h3>${c.t('table.voisins.' + k)}</h3><p>${c.t('table.voisins.' + k + 'Texte')}</p></li>`)}
  </ul>
  <p class="petit" data-anime>${c.t('table.voisins.plus')}</p>
</section>

<section class="table-salles conteneur" id="salles">
  <div class="table-salles-texte">
    <h2 data-anime="lignes">${c.t('table.salles.titre')} <em data-compteur="108">108</em> ${c.t('table.salles.titreFin')}</h2>
    <p data-anime>${c.t('table.salles.texte')}</p>
    <p class="actions" data-anime>
      ${c.lien('groupes', { ancre: 'devis', classe: 'bouton', texte: c.t('table.salles.action') })}
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.reserverTable')}</a>
    </p>
  </div>
  ${c.media({ nom: 'barbecue', alt: c.s('table.salles.barbecue'), classe: 'table-salles-media', sizes: '(max-width: 760px) 90vw, 36vw', ratio: '4 / 5', legende: c.s('table.salles.barbecue'), attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
</section>

${appel(c)}
`;
};
