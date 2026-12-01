/* Séjours et sorties : ouverture sur la prochaine date en très grand (sortie à la frontale en fond),
   agenda classé au jour réel (module agenda-des-dates de la bibliothèque), sorties sur réservation, partenaires, appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appel, carteSejour } from '../gabarits/blocs.mjs';

export const page = { cle: 'sejours', fichier: 'sejours', imagePartage: 'grok/sejours-ouverture-1280.webp' };

const jourMois = (d) => {
  const x = new Date(d.slice(0, 10) + 'T12:00');
  return { j: String(x.getDate()).padStart(2, '0'), m: String(x.getMonth() + 1).padStart(2, '0') };
};

export default (c) => {
  const S = c.donnees.sejours;
  const premier = S.dates[0];
  const { j, m } = jourMois(premier.debut);
  return html`
<section class="ouv-page ouv-sejours" id="debut">
  ${c.media({ nom: 'grok/sejours-ouverture', alt: c.s('sejours.ouv.alt'), cadrage: '60% 70%', cadrageMobile: '55% 70%', priorite: true, classe: 'ouv-page-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur ouv-sejours-contenu">
    <p class="surtitre ouv-anime" data-anime="gsap">${c.t('sejours.ouv.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('sejours.ouv.titre1')}</span></span></h1>
    <p class="grande-date" data-grande-date data-effet="grande-date" data-iris-centre aria-hidden="true"><span class="gd-chiffres" data-gd="${j}">${j}</span><span class="gd-point">.</span><span class="gd-chiffres" data-gd="${m}">${m}</span></p>
    <div class="ouv-anime" data-anime="gsap">
      <p class="ouv-sejours-titre" data-prochaine-titre>${premier.titre} · <span data-prix>${premier.prix} ${premier.unite}</span></p>
      <p class="ouv-texte masque-ecran-bas">${c.t('sejours.ouv.texte')}</p>
      <p class="ouv-actions">
        <a class="bouton" href="#dates" data-action-principale data-survol="magnetique">${c.t('sejours.ouv.action')}</a>
        <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
      <p class="ouv-info" data-info-cle>${c.t('sejours.ouv.info')}</p>
    </div>
  </div>
</section>

<section class="agd sejours-agenda conteneur" id="dates" data-module="agenda-des-dates" data-grille="retour" aria-labelledby="agd-titre">
  <div class="agd__tete">
    <h2 class="agd__h2" id="agd-titre" data-anime="lignes">${c.t('sejours.agenda.titre')}</h2>
    <p class="agd__prochaine" data-prochaine aria-live="polite"></p>
    <p class="petit">${c.t('sejours.agenda.intro')}</p>
  </div>
  <div class="agd__outils">
    <div class="agd__filtres" role="group" aria-label="${c.s('sejours.agenda.region')}"></div>
    <p class="agd__compte" data-compte aria-live="polite"></p>
  </div>
  <div class="agd__conteneur">
    <ol class="agd__liste">
      ${S.dates.map((s) => html`<li class="agd__date" id="${s.id}" data-debut="${s.debut}"${s.fin ? brut(` data-fin="${s.fin}"`) : ''} data-type="${s.type}" data-reserver="${c.url('venir', 'demande')}">
        <h3 class="agd__titre">${s.titre}</h3>
        <time class="agd__quand" datetime="${s.debut}">${s.quand}</time>
        <p class="agd__prix" data-prix><strong>${s.prix}</strong> ${s.unite}</p>
        <p class="agd__texte">${s.texte}</p>
        ${s.inclus.length ? html`<ul class="agd__inclus">${s.inclus.map((i) => html`<li>${i}</li>`)}</ul>` : ''}
        ${s.niveau ? html`<p class="agd__niveau">${s.niveau}</p>` : ''}
      </li>`)}
    </ol>
    <p class="agd__vide" hidden>${c.t('sejours.agenda.vide')}</p>
  </div>
</section>

<section class="bande-sapin sejours-demande" id="sur-reservation">
  <div class="conteneur">
    <div class="sejours-demande-tete">
      ${titre(c, 'sejours.demande')}
      <p data-anime>${c.t('sejours.demande.texte')}</p>
    </div>
    <div class="sejours-grille sejours-grille--quatre">
      ${S.surDemande.map((s) => html`<article class="carte-sejour carte-sejour--demande${s.image ? '' : ' carte-sejour--sans-image'}" id="${s.id}" data-fx="vitesse" data-fx-force="2">
        ${s.image ? c.media({ nom: s.image, alt: s.imageAlt, classe: 'carte-sejour-media', sizes: '(max-width: 760px) 90vw, 24vw', ratio: '4 / 3' }) : ''}
        <div class="carte-sejour-corps">
          <p class="carte-sejour-quand">${s.quand}</p>
          <h3>${s.titre}</h3>
          <p class="carte-sejour-prix" data-prix><strong>${s.prix}</strong> ${s.unite}</p>
          <p class="carte-sejour-groupe">${s.groupe}</p>
          <p class="carte-sejour-texte">${s.texte}</p>
          ${s.reservation === 'esf' ? html`<p class="carte-sejour-esf">${c.t('sejours.demande.esf')}</p>` : html`<p class="carte-sejour-lien">${c.lien('venir', { ancre: 'demande', params: `sujet=${encodeURIComponent(s.titre)}`, classe: 'lien-fleche', texte: c.t('sejours.demande.reserver'), attrs: `aria-label="${c.s('sejours.demande.reserver')} : ${s.titre}"` })}</p>`}
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="sejours-partenaires conteneur" id="partenaires">
  <div>
    <h2 data-anime="lignes">${c.t('sejours.partenaires.titre')}</h2>
    <p data-anime>${c.t('sejours.partenaires.texte')}</p>
  </div>
  <ul class="partenaires" data-anime="cascade">
    <li><img src="/assets/images/partenaires/cote-vosges.png" alt="Côté Vosges, plaisir de randonner" width="160" height="96" loading="lazy"></li>
    <li><img src="/assets/images/partenaires/esf-markstein.png" alt="ESF Markstein" width="128" height="96" loading="lazy"></li>
    <li><img src="/assets/images/partenaires/markstein-grand-ballon.png" alt="Markstein Grand-Ballon, Hautes-Vosges d'Alsace" width="206" height="96" loading="lazy"></li>
  </ul>
</section>

${appel(c)}
`;
};
