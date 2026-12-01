/* Dormir : ouverture par une fenêtre dont les volets verts s'ouvrent, chambres, dortoirs, dans le sac,
   gîte équestre, classes et périscolaires, comment réserver, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appel } from '../gabarits/blocs.mjs';

export const page = { cle: 'dormir', fichier: 'dormir', imagePartage: 'grok/dormir-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-page ouv-dormir" id="debut">
  <div class="conteneur ouv-page-grille">
    <div class="ouv-page-texte">
      <p class="surtitre ouv-anime" data-anime="gsap">${c.t('dormir.ouv.surtitre')}</p>
      <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('dormir.ouv.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('dormir.ouv.titre2')} <em>${c.t('dormir.ouv.titreMot')}</em></span></span></h1>
      <div class="ouv-anime" data-anime="gsap">
        <p class="ouv-texte masque-ecran-bas">${c.t('dormir.ouv.texte')}</p>
        <p class="ouv-actions">${c.lien('venir', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
        <p class="ouv-info" data-info-cle><span class="pastille-saison" aria-hidden="true"></span>${c.t('dormir.ouv.info')}</p>
      </div>
    </div>
    <div class="fenetre" data-volets data-effet="volets" data-iris-centre>
      ${c.media({ nom: 'grok/dormir-ouverture', alt: c.s('dormir.ouv.alt'), cadrage: '50% 50%', priorite: true, classe: 'fenetre-media', sizes: '(max-width: 760px) 100vw, 48vw' })}
      <span class="volet volet--g" aria-hidden="true"></span><span class="volet volet--d" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="dormir-chambres conteneur" id="chambres">
  <div class="dormir-chambres-images">
    ${c.media({ nom: 'chambre', alt: c.s('dormir.chambres.alt1'), classe: 'dc-a', sizes: '(max-width: 760px) 90vw, 30vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'chambre-2', alt: c.s('dormir.chambres.alt2'), classe: 'dc-b', sizes: '(max-width: 760px) 70vw, 22vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  </div>
  <div>
    <h2 data-anime="lignes">${c.t('dormir.chambres.titre')}</h2>
    <p data-anime>${c.t('dormir.chambres.texte')}</p>
    <h2 class="dormir-h2-2" data-anime="lignes">${c.t('dormir.dortoirs.titre')}</h2>
    <p data-anime>${c.t('dormir.dortoirs.texte')}</p>
  </div>
</section>

<section class="dormir-dortoir" id="dortoirs">
  <div class="conteneur dormir-dortoir-grille">
    <div class="sac">
      <h2 data-anime="lignes">${c.t('dormir.apporter.titre')}</h2>
      <ul class="liste-coches" data-anime="cascade"><li>${c.t('dormir.apporter.a1')}</li><li>${c.t('dormir.apporter.a2')}</li><li>${c.t('dormir.apporter.a3')}</li><li>${c.t('dormir.apporter.a4')}</li></ul>
    </div>
    ${c.media({ nom: 'dortoir', alt: c.s('dormir.dortoirs.alt'), classe: 'dormir-dortoir-media', sizes: '(max-width: 760px) 90vw, 50vw', ratio: '4 / 3', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="bande-sapin dormir-equestre" id="equestre">
  <div class="conteneur dormir-equestre-grille">
    <div>
      ${titre(c, 'dormir.equestre')}
      <p data-anime>${c.t('dormir.equestre.texte')}</p>
      <p class="badge-label" data-anime><strong>2015</strong> ${c.t('accueil.lieu.c4')}</p>
    </div>
    ${c.media({ nom: 'chevaux', alt: c.s('dormir.equestre.alt'), classe: 'dormir-equestre-media', sizes: '(max-width: 760px) 90vw, 40vw', ratio: '1 / 1', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="dormir-classes conteneur" id="classes">
  <h2 data-anime="lignes">${c.t('dormir.classes.titre')}</h2>
  <div class="cartes-deux" data-anime="cascade">
    <article class="carte-info"><h3>${c.t('dormir.classes.jeunesse')}</h3><p>${c.t('dormir.classes.jeunesseTexte')}</p></article>
    <article class="carte-info"><h3>${c.t('dormir.classes.education')}</h3><p>${c.t('dormir.classes.educationTexte')}</p></article>
  </div>
</section>

<section class="dormir-reserver conteneur" id="reserver">
  <div class="dormir-reserver-carte">
    <h2 data-anime="lignes">${c.t('dormir.conditions.titre')}</h2>
    <ol class="etapes" data-anime="cascade">
      <li>${c.t('dormir.conditions.c1')}</li><li>${c.t('dormir.conditions.c2')}</li><li>${c.t('dormir.conditions.c3')}</li><li>${c.t('dormir.conditions.c4')}</li>
    </ol>
    <p data-anime>${c.lien('venir', { ancre: 'demande', classe: 'bouton', texte: c.t('dormir.conditions.action') })}</p>
  </div>
</section>

${appel(c)}
`;
