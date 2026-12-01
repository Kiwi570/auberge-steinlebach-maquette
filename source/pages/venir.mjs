/* Venir et réserver : écran partagé (chemin enneigé et titre), accès selon la saison avec le plan qui se trace,
   demande de séjour simulée avec récapitulatif, table par téléphone, coordonnées, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, plan, appel } from '../gabarits/blocs.mjs';

export const page = { cle: 'venir', fichier: 'venir', imagePartage: 'grok/venir-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-page ouv-venir" id="debut">
  ${c.media({ nom: 'grok/venir-ouverture', alt: c.s('venir.ouv.alt'), cadrage: '45% 60%', cadrageMobile: '50% 62%', priorite: true, classe: 'ouv-venir-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  <div class="ouv-venir-texte">
    <p class="surtitre ouv-anime" data-anime="gsap">${c.t('venir.ouv.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('venir.ouv.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('venir.ouv.titre2')} <em>${c.t('venir.ouv.titreMot')}</em></span></span></h1>
    <div class="ouv-anime" data-anime="gsap">
      <p class="ouv-texte"><span class="saison-hiver">${c.t('venir.ouv.texteHiver')}</span><span class="saison-ete">${c.t('venir.ouv.texteEte')}</span></p>
      <p class="ouv-actions"><a class="bouton" href="#demande" data-action-principale data-survol="magnetique">${c.t('venir.ouv.action')}</a><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.reserverTable')}</a></p>
      <p class="ouv-info" data-info-cle><span class="pastille-saison" aria-hidden="true"></span>GPS ${c.t('venir.ouv.info')}</p>
    </div>
  </div>
</section>

<section class="venir-acces conteneur" id="acces">
  <div class="venir-acces-texte">
    <h2 data-anime="lignes">${c.t('venir.acces.titre')}</h2>
    <div class="saisons-deux" data-anime="cascade">
      <article class="carte-info carte-saison carte-saison--hiver">
        <h3>${c.t('venir.acces.hiverTitre')}</h3>
        <ul class="liste-coches"><li>${c.t('venir.acces.h1')}</li><li>${c.t('venir.acces.h2')}</li><li>${c.t('venir.acces.h3')}</li><li data-prix>${c.t('venir.acces.h4')}</li></ul>
      </article>
      <article class="carte-info carte-saison carte-saison--ete">
        <h3>${c.t('venir.acces.eteTitre')}</h3>
        <ul class="liste-coches"><li>${c.t('venir.acces.e1')}</li><li>${c.t('venir.acces.e2')}</li><li>${c.t('venir.acces.e3')}</li></ul>
      </article>
    </div>
    <p class="petit" data-anime>${c.t('venir.acces.cartes')}</p>
  </div>
  <div class="venir-plan" data-effet="chemin-acces" data-chemin-acces data-grille="manipuler">${plan(c, { id: 'plan-venir' })}</div>
</section>

<section class="venir-demande" id="demande">
  <div class="conteneur venir-demande-grille">
    <div class="devis-intro">
      ${titre(c, 'venir.demande')}
      <p data-anime>${c.t('venir.demande.texte')}</p>
      <aside class="recap" data-recap-sejour aria-live="polite" data-anime>
        <h3>${c.t('venir.demande.recap')}</h3>
        <p data-recap-vide>${c.t('venir.demande.recapVide')}</p>
        <dl data-recap-plein hidden>
          <dt>${c.t('venir.demande.arrivee')}</dt><dd data-recap="arrivee">—</dd>
          <dt>${c.t('venir.demande.depart')}</dt><dd data-recap="depart">—</dd>
          <dt>${c.t('venir.demande.nuits')}</dt><dd data-recap="nuits">—</dd>
          <dt>${c.t('venir.demande.personnes')}</dt><dd data-recap="personnes">—</dd>
          <dt>${c.t('venir.demande.couchage')}</dt><dd data-recap="couchage">—</dd>
        </dl>
        <p class="recap-note">${c.t('venir.demande.acompte')}</p>
      </aside>
    </div>
    <form class="formulaire carte-formulaire" data-formulaire data-sejour action="#" novalidate>
      <div class="champ"><label for="s-sujet">${c.t('venir.demande.objet')}</label><input id="s-sujet" name="sujet" placeholder="${c.s('venir.demande.oSejour')}"></div>
      <div class="champs-deux">
        <div class="champ"><label for="s-nom">${c.t('venir.demande.nom')}</label><input id="s-nom" name="nom" autocomplete="family-name" required></div>
        <div class="champ"><label for="s-prenom">${c.t('venir.demande.prenom')}</label><input id="s-prenom" name="prenom" autocomplete="given-name" required></div>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="s-tel">${c.t('venir.demande.tel')}</label><input id="s-tel" name="tel" type="tel" autocomplete="tel" required></div>
        <div class="champ"><label for="s-email">${c.t('venir.demande.email')}</label><input id="s-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="s-arrivee">${c.t('venir.demande.arrivee')}</label><input id="s-arrivee" name="arrivee" type="date" required></div>
        <div class="champ"><label for="s-depart">${c.t('venir.demande.depart')}</label><input id="s-depart" name="depart" type="date" required></div>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="s-personnes">${c.t('venir.demande.personnes')}</label><input id="s-personnes" name="personnes" type="number" min="2" max="64" inputmode="numeric" required aria-describedby="s-personnes-aide"><p class="aide" id="s-personnes-aide">${c.t('venir.demande.personnesAide')}</p></div>
        <div class="champ"><label for="s-couchage">${c.t('venir.demande.couchage')}</label>
          <select id="s-couchage" name="couchage"><option value="${c.s('venir.demande.cIndifferent')}">${c.t('venir.demande.cIndifferent')}</option><option value="${c.s('venir.demande.cChambre')}">${c.t('venir.demande.cChambre')}</option><option value="${c.s('venir.demande.cDortoir')}">${c.t('venir.demande.cDortoir')}</option></select></div>
      </div>
      <div class="champ"><label for="s-regime">${c.t('venir.demande.regime')}</label><input id="s-regime" name="regime"></div>
      <div class="champ"><label for="s-message">${c.t('venir.demande.message')}</label><textarea id="s-message" name="message" rows="3"></textarea></div>
      <p class="mention-donnees">${c.tb('venir.demande.donnees')}</p>
      <button type="submit" class="bouton">${c.t('venir.demande.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="venir-table conteneur" id="table">
  <div class="carte-info carte-info--grande">
    ${titre(c, 'venir.table')}
    <p data-anime>${c.t('venir.table.texte')}</p>
    <p data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="petit" data-anime>${c.t('venir.table.regle')}</p>
  </div>
  <div class="carte-info coordonnees" data-anime>
    <h2 class="coordonnees-titre">${c.t('venir.coordonnees.titre')}</h2>
    <dl>
      <dt>${c.t('commun.adresseTitre')}</dt><dd>${c.site.contact.adresse}</dd>
      <dt>${c.t('venir.coordonnees.gps')}</dt><dd>N 47.93624 · E 7.0305</dd>
      <dt>${c.t('venir.coordonnees.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd>
      <dt>${c.t('venir.coordonnees.email')}</dt><dd class="pied-email">${c.site.contact.email}</dd>
    </dl>
    ${c.media({ nom: 'chalet', alt: c.s('accueil.lieu.altChalet'), classe: 'coordonnees-media', sizes: '(max-width: 760px) 90vw, 30vw', ratio: '16 / 9', cadrage: '60% 45%', attrs: 'data-fx="zoom"' })}
  </div>
</section>

${appel(c)}
`;
