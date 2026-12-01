/* Page 404 : perdu dans la brume, retour à l'accueil. */
import { html } from '../../outils/gabarit.mjs';
export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };
export default (c) => html`
<section class="ouv-page ouv-page--plein introuvable" id="debut">
  ${c.media({ nom: 'grok/brume-404', alt: c.s('introuvable.alt'), cadrage: '40% 55%', priorite: true, classe: 'ouv-page-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  <div class="nuages nuages--page" data-nuages data-effet="mer-de-nuages" aria-hidden="true" data-audit-ignorer data-visuel>
    <div class="banc-couche banc-couche--milieu"><img class="banc banc--milieu" src="/assets/images/nuages/banc-3.webp" alt="" width="2000" height="760" decoding="async"></div>
    <div class="banc-couche banc-couche--avant"><img class="banc banc--avant" src="/assets/images/nuages/banc-2.webp" alt="" width="2000" height="760" decoding="async"></div>
  </div>
  <div class="ouv-page-contenu conteneur">
    <p class="surtitre" data-anime>404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')} <em>${c.t('introuvable.titreMot')}</em></h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime data-info-cle>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
