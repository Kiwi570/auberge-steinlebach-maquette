/* Accueil : l'ouverture sur la saison du jour (mer de nuages, neige l'hiver, médaillon), l'auberge, la table,
   les séjours datés, l'hébergement, les groupes, les activités par saison, l'accès et l'appel final.
   Chaque section a au moins un effet au défilement, visible aussi sur téléphone. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, medaillon, plan, carteSejour, appel } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-hiver-1280.webp' };

const activite = (c, a, i) => html`<li class="activite${a.image ? '' : ' activite--sans-image'}" style="--i:${i}">
  ${a.image ? c.media({ nom: a.image, alt: a.imageAlt, classe: 'activite-media', sizes: '(max-width: 760px) 72vw, 24vw', ratio: '4 / 5', attrs: 'data-fx="vitesse" data-fx-force="2"' }) : html`<div class="activite-chiffre" aria-hidden="true" data-visuel><span>${a.chiffre}</span></div>`}
  <h3>${a.titre}</h3>
  <p class="activite-cle">${a.chiffre}</p>
  <p>${a.texte}</p>
</li>`;

const jourMois = (d) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' }).format(new Date(d.slice(0, 10) + 'T12:00')).replace(/^1 /, '1er ');

export default (c) => {
  const S = c.donnees.sejours;
  const avenir = S.dates.filter((s) => s.id !== 'brame').slice(0, 3);
  const F = c.site.fermetures[0];
  /* Fin de la saison d'hiver qui suit la réouverture : dernier jour du dernier mois d'hiver (mars). */
  const finHiver = `${Number(F.reouverture.slice(0, 4)) + 1}-0${Math.max(...c.site.saisons.hiver.filter((m) => m < 6))}-31`;
  return html`
<section class="ouv ecran" id="debut" data-section>
  <div class="ouv-photo" aria-hidden="false">
    <div class="saison-hiver">${c.media({ nom: 'ouverture-hiver', alt: c.s('accueil.ouv.altHiver'), cadrage: '41% 41%', cadrageMobile: '40% 50%', priorite: true, classe: 'ouv-media', sizes: '100vw' })}</div>
    <div class="saison-ete">${c.media({ nom: 'ouverture-ete', alt: c.s('accueil.ouv.altEte'), cadrage: '45% 46%', cadrageMobile: '46% 50%', classe: 'ouv-media', sizes: '100vw' })}</div>
    <canvas class="brume" data-brume data-effet="brume" aria-hidden="true" data-audit-ignorer></canvas>
    <canvas class="neige" data-neige data-effet="neige" aria-hidden="true" data-audit-ignorer></canvas>
  </div>
  <p class="brume-indice" data-brume-indice aria-hidden="true"><span class="brume-pilule"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1.5v-2a1.5 1.5 0 0 1 3 0V12m0-1v-.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.4 15a1.5 1.5 0 0 1 2.3-1.9L8 14.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="brume-souris">${c.t('accueil.ouv.brumeSouris')}</span><span class="brume-doigt">${c.t('accueil.ouv.brumeDoigt')}</span></span></p>
  <div class="nuages" data-nuages data-effet="mer-de-nuages" aria-hidden="true" data-audit-ignorer data-visuel>
    <div class="banc-couche banc-couche--fond"><img class="banc banc--fond" src="/assets/images/nuages/banc-2.webp" srcset="/assets/images/nuages/banc-2-1000.webp 1000w, /assets/images/nuages/banc-2.webp 2000w" sizes="140vw" alt="" width="2000" height="760" decoding="async"></div>
    <div class="banc-couche banc-couche--milieu"><img class="banc banc--milieu" src="/assets/images/nuages/banc-3.webp" srcset="/assets/images/nuages/banc-3-1000.webp 1000w, /assets/images/nuages/banc-3.webp 2000w" sizes="140vw" alt="" width="2000" height="760" decoding="async"></div>
    <div class="banc-couche banc-couche--avant"><img class="banc banc--avant" src="/assets/images/nuages/banc-2.webp" srcset="/assets/images/nuages/banc-2-1000.webp 1000w, /assets/images/nuages/banc-2.webp 2000w" sizes="140vw" alt="" width="2000" height="760" decoding="async"></div>
  </div>
  ${medaillon(c, { classe: 'medaillon--ouv' })}
  <div class="ouv-contenu conteneur">
    <div class="ouv-titre-bloc">
      <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.ouv.surtitre')}</p>
      <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.titre2')} <em>${c.t('accueil.ouv.titreMot')}</em></span></span></h1>
    </div>
    <div class="ouv-cote ouv-anime" data-anime="gsap">
      <p class="ouv-texte masque-ecran-bas"><span class="saison-hiver">${c.t('accueil.ouv.texteHiver')}</span><span class="saison-ete">${c.t('accueil.ouv.texteEte')}</span></p>
      <p class="ouv-actions">
        ${c.lien('venir', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.reserverTable')}<span class="masque-etroit"> · ${c.site.contact.telephone}</span></a>
      </p>
      <p class="ouv-info" data-info-cle><span class="pastille-saison" aria-hidden="true"></span><span data-statut data-ferme-debut="${F.debut}" data-reouverture="${F.reouverture}" data-fin-hiver="${finHiver}" data-statut-ouvert="${c.s('accueil.ouv.ouvertDepuis').replace('{date}', jourMois(F.reouverture))}" data-statut-ferme="${c.s('commun.fermeture').replace('{date}', jourMois(F.reouverture))}">${c.t('accueil.ouv.info')}</span> · <button type="button" class="lien-saison" data-bascule-saison><span class="saison-hiver">${c.t('commun.voirEte')}</span><span class="saison-ete">${c.t('commun.voirHiver')}</span></button></p>
    </div>
  </div>
</section>

<section class="bande-jour" id="aujourdhui" aria-label="${c.s('accueil.jour.region')}">
  <ul class="conteneur bande-jour-liste" data-anime="cascade">
    <li><span class="bande-jour-cle">${c.t('accueil.jour.ouverture')}</span><span class="bande-jour-valeur">${c.t('accueil.jour.ouvertureTexte')}</span></li>
    <li><span class="bande-jour-cle"><span class="saison-hiver">${c.t('accueil.jour.accesHiver')}</span><span class="saison-ete">${c.t('accueil.jour.accesEte')}</span></span><span class="bande-jour-valeur"><span class="saison-hiver">${c.t('accueil.jour.accesHiverTexte')}</span><span class="saison-ete">${c.t('accueil.jour.accesEteTexte')}</span></span></li>
    <li data-jour-depart><span class="bande-jour-cle">${c.t('accueil.jour.depart')}</span>${c.lien('sejours', { ancre: avenir[0].id, classe: 'bande-jour-valeur bande-jour-lien', texte: html`<span class="bande-jour-ligne" data-jour-titre>${avenir[0].titre}</span><span class="bande-jour-ligne bande-jour-quand" data-jour-quand>le ${jourMois(avenir[0].debut)}</span>`, attrs: 'data-jour-lien' })}</li>
  </ul>
</section>

<section class="lieu conteneur" id="auberge">
  <div class="lieu-texte">
    <p class="surtitre" data-anime>${c.t('accueil.lieu.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.lieu.titre')}</h2>
    <p data-anime>${c.t('accueil.lieu.texte')}</p>
    <p data-anime class="masque-etroit-p">${c.t('accueil.lieu.texte2')}</p>
  </div>
  <div class="lieu-images">
    ${c.media({ nom: 'chalet', alt: c.s('accueil.lieu.altChalet'), cadrage: '62% 40%', classe: 'lieu-chalet', sizes: '(max-width: 760px) 90vw, 36vw', attrs: 'data-fx="zoom" data-fx-force="14"' })}
    ${c.media({ nom: 'coucher', alt: c.s('accueil.lieu.altCoucher'), classe: 'lieu-coucher', sizes: '(max-width: 760px) 50vw, 18vw', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
  </div>
  <ul class="chiffres lieu-chiffres" data-anime="cascade">
    <li><strong class="chiffre" data-compteur="1150">1 150</strong><span>${c.t('accueil.lieu.c1')}</span></li>
    <li><strong class="chiffre" data-compteur="64">64</strong><span>${c.t('accueil.lieu.c2')}</span></li>
    <li><strong class="chiffre" data-compteur="108">108</strong><span>${c.t('accueil.lieu.c3')}</span></li>
    <li><strong class="chiffre">2015</strong><span>${c.t('accueil.lieu.c4')}</span></li>
  </ul>
</section>

<section class="table-accueil" id="table">
  <div class="conteneur table-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.table.surtitre')}</p>
      ${titre(c, 'accueil.table')}
    </div>
    <div>
      <p data-anime>${c.t('accueil.table.texte')}</p>
      <p data-anime class="table-marcaire">${c.t('accueil.table.marcaire')}</p>
    </div>
  </div>
  <div class="assiettes" data-assiettes data-effet="assiettes">
    <ul class="assiettes-rang">${c.donnees.plats.concat(c.donnees.plats.slice(0, 3)).map((p, i) => html`<li class="assiette" style="--i:${i}"${i >= c.donnees.plats.length ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: p.image, alt: i >= c.donnees.plats.length ? '' : p.alt, classe: 'assiette-media', sizes: '(max-width: 760px) 46vw, 22vw', ratio: '1 / 1' })}${p.nom ? html`<span class="assiette-nom">${p.nom}</span>` : ''}</li>`)}</ul>
  </div>
  <div class="conteneur table-pied">
    <p class="table-voisins" data-anime><strong>${c.t('accueil.table.voisins')}</strong> munster, bargkass, gendarme.</p>
    <p class="table-actions" data-anime>
      <a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.reserverTable')} · ${c.site.contact.telephone}</a>
      ${c.lien('la-table', { classe: 'bouton bouton--contour', texte: c.t('accueil.table.lien') })}
    </p>
    <p class="petit" data-anime>${c.t('accueil.table.allergenes')}</p>
  </div>
</section>

<section class="saisons-bande" id="saisons">
  <div class="saison-hiver saisons-photo">${c.media({ nom: 'ouverture-ete', alt: c.s('accueil.ouv.altEte'), cadrage: '45% 50%', classe: 'saisons-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}</div>
  <div class="saison-ete saisons-photo">${c.media({ nom: 'ouverture-hiver', alt: c.s('accueil.ouv.altHiver'), cadrage: '41% 45%', classe: 'saisons-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}</div>
  <div class="saisons-contenu conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.saisons.surtitre')}</p>
    <h2 data-anime>${c.t('accueil.saisons.titre')} <em><span class="saison-hiver">${c.t('accueil.saisons.motEte')}</span><span class="saison-ete">${c.t('accueil.saisons.motHiver')}</span></em></h2>
    <p data-anime><span class="saison-hiver">${c.t('accueil.saisons.texteEte')}</span><span class="saison-ete">${c.t('accueil.saisons.texteHiver')}</span></p>
    <p data-anime><button type="button" class="bouton bouton--clair" data-bascule-saison><span class="saison-hiver">${c.t('commun.voirEte')}</span><span class="saison-ete">${c.t('commun.voirHiver')}</span></button></p>
  </div>
</section>

<section class="bande-sapin sejours-accueil" id="sejours">
  <div class="conteneur">
    <div class="sejours-tete">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.sejours.surtitre')}</p>
        ${titre(c, 'accueil.sejours')}
      </div>
      <div>
        <p data-anime>${c.t('accueil.sejours.texte')}</p>
      </div>
    </div>
    <div class="sejours-grille" data-anime="cascade" data-prochaines>${S.dates.filter((s) => s.id !== 'brame').map((s) => carteSejour(c, s, { date: true }))}${S.surDemande.slice(0, 1).map((s) => carteSejour(c, { ...s, debut: '', fin: '' }, { date: true }))}</div>
    <p class="sejours-lien" data-anime>${c.lien('sejours', { classe: 'bouton bouton--clair', texte: c.t('accueil.sejours.lien') })}</p>
  </div>
</section>

<section class="dormir-accueil conteneur" id="dormir">
  <div class="dormir-images">
    ${c.media({ nom: 'chambre', alt: c.s('dormir.chambres.alt1'), classe: 'dormir-a', sizes: '(max-width: 760px) 90vw, 34vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'dortoir', alt: c.s('dormir.dortoirs.alt'), classe: 'dormir-b', sizes: '(max-width: 760px) 70vw, 24vw', ratio: '4 / 3', attrs: 'data-anime="rideau" style="--delai:.2s"' })}
  </div>
  <div class="dormir-texte">
    <p class="surtitre" data-anime>${c.t('accueil.dormir.surtitre')}</p>
    ${titre(c, 'accueil.dormir')}
    <p data-anime>${c.t('accueil.dormir.texte')}</p>
    <ul class="liste-coches" data-anime="cascade">
      <li>${c.t('accueil.dormir.f1')}</li><li>${c.t('accueil.dormir.f2')}</li><li>${c.t('accueil.dormir.f3')}</li><li>${c.t('accueil.dormir.f4')}</li>
    </ul>
    <p class="actions" data-anime>
      ${c.lien('venir', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.ouv.action') })}
      ${c.lien('dormir', { classe: 'bouton bouton--contour', texte: c.t('accueil.dormir.lien') })}
    </p>
  </div>
</section>

<section class="groupes-accueil" id="groupes">
  <div class="conteneur groupes-grille">
    <div class="groupes-texte">
      <p class="surtitre" data-anime>${c.t('accueil.groupes.surtitre')}</p>
      ${titre(c, 'accueil.groupes')}
      <ul class="chiffres groupes-chiffres" data-anime="cascade">
        <li><strong class="chiffre" data-compteur="35">35</strong><span>${c.t('accueil.groupes.c1')}</span></li>
        <li><strong class="chiffre" data-compteur="108">108</strong><span>${c.t('accueil.groupes.c2')}</span></li>
        <li><strong class="chiffre" data-compteur="64">64</strong><span>${c.t('accueil.groupes.c3')}</span></li>
      </ul>
      <p class="groupes-occasions" data-anime>${c.t('accueil.groupes.occasions')}</p>
      <p data-anime>${c.lien('groupes', { classe: 'bouton', texte: c.t('accueil.groupes.lien') })}</p>
    </div>
    <div class="groupes-images">
      ${c.media({ nom: 'grok/groupes-ouverture', alt: c.s('groupes.ouv.alt'), cadrage: '50% 62%', classe: 'groupes-photo', sizes: '(max-width: 760px) 90vw, 44vw', ratio: '4 / 5', attrs: 'data-fx="zoom" data-fx-force="12"' })}
    </div>
  </div>
</section>

<section class="autour bande-sapin" id="autour">
  <div class="conteneur autour-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.autour.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.autour.titre')} <em><span class="saison-hiver">hiver</span><span class="saison-ete">été</span></em></h2>
    </div>
    <div class="onglets-saison" role="group" aria-label="${c.s('commun.saisonGroupe')}">
      <button type="button" class="onglet-saison" data-choisir-saison="hiver">${c.t('commun.hiver')}</button>
      <button type="button" class="onglet-saison" data-choisir-saison="ete">${c.t('commun.ete')}</button>
    </div>
  </div>
  <div class="saison-hiver">
    <div class="activites-rail" tabindex="0" role="region" aria-label="${c.s('accueil.autour.region')} : ${c.s('commun.hiver')}"><ul class="activites" data-anime="cascade">${c.donnees.activites.hiver.map((a, i) => activite(c, a, i))}</ul></div>
  </div>
  <div class="saison-ete">
    <div class="activites-rail" tabindex="0" role="region" aria-label="${c.s('accueil.autour.region')} : ${c.s('commun.ete')}"><ul class="activites" data-anime="cascade">${c.donnees.activites.ete.map((a, i) => activite(c, a, i))}</ul></div>
  </div>
  <p class="conteneur glisser" aria-hidden="true">${c.t('accueil.autour.glisser')} →</p>
</section>

<section class="venir-accueil conteneur" id="venir">
  <div class="venir-texte">
    <p class="surtitre" data-anime>${c.t('accueil.venir.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.venir.titre')}</h2>
    <p data-anime class="saison-hiver">${c.t('accueil.venir.hiver')}</p>
    <p data-anime class="saison-ete">${c.t('accueil.venir.ete')}</p>
    <p data-anime class="encart" data-prix>${c.t('accueil.venir.bagages')}</p>
    <p data-anime>${c.lien('venir', { classe: 'bouton bouton--contour', texte: c.t('accueil.venir.lien') })}</p>
  </div>
  <div class="venir-plan" data-effet="chemin-acces" data-chemin-acces data-grille="manipuler">${plan(c, { id: 'plan-accueil' })}</div>
</section>

${appel(c)}
`;
};
