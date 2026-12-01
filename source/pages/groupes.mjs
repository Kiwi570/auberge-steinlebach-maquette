/* Groupes et fêtes : ouverture sur le chiffre 35 en très grand et un groupe sur une crête, fêtes, équipes,
   chiffres, classes et cavaliers, demande de devis simulée avec récapitulatif, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appel } from '../gabarits/blocs.mjs';

export const page = { cle: 'groupes', fichier: 'groupes', imagePartage: 'grok/groupes-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-page ouv-groupes" id="debut">
  <div class="conteneur ouv-groupes-tete">
    <p class="surtitre ouv-anime" data-anime="gsap">${c.t('groupes.ouv.surtitre')}</p>
    <h1 class="ouv-titre ouv-groupes-titre"><span class="ligne-masque"><span class="ouv-ligne">${c.t('groupes.ouv.titreAvant')} <em class="chiffre-geant">${c.t('groupes.ouv.titreChiffre')}</em></span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('groupes.ouv.titreApres')}</span></span></h1>
    <div class="ouv-anime ouv-groupes-cote" data-anime="gsap">
      <p class="ouv-texte masque-ecran-bas">${c.t('groupes.ouv.texte')}</p>
      <p class="ouv-actions"><a class="bouton" href="#devis" data-action-principale data-survol="magnetique">${c.t('groupes.ouv.action')}</a><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="ouv-info" data-info-cle><span class="pastille-saison" aria-hidden="true"></span>${c.t('groupes.ouv.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'grok/groupes-ouverture', alt: c.s('groupes.ouv.alt'), cadrage: '62% 60%', cadrageMobile: '50% 60%', priorite: true, classe: 'ouv-groupes-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10" data-iris-centre' })}
</section>

<section class="groupes-fetes conteneur" id="fetes">
  ${c.media({ nom: 'chalet', alt: c.s('accueil.lieu.altChalet'), classe: 'groupes-fetes-media', sizes: '(max-width: 760px) 90vw, 38vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
  <div>
    ${titre(c, 'groupes.fetes')}
    <p data-anime>${c.t('groupes.fetes.texte')}</p>
    <ul class="liste-coches" data-anime="cascade">${[1, 2, 3, 4, 5, 6].map((i) => html`<li>${c.t('groupes.fetes.l' + i)}</li>`)}</ul>
    <p data-anime><a class="bouton" href="#devis">${c.t('groupes.ouv.action')}</a></p>
  </div>
</section>

<section class="bande-sapin groupes-chiffres-bande" id="chiffres">
  <div class="conteneur"><ul class="chiffres groupes-chiffres-grille" data-anime="cascade">
    <li><strong class="chiffre" data-compteur="35">35</strong><span>${c.t('groupes.chiffres.c1')}</span></li>
    <li><strong class="chiffre" data-compteur="108">108</strong><span>${c.t('groupes.chiffres.c2')}</span></li>
    <li><strong class="chiffre" data-compteur="64">64</strong><span>${c.t('groupes.chiffres.c3')}</span></li>
    <li><strong class="chiffre chiffre--mot">Bus</strong><span>${c.t('groupes.chiffres.c4')}</span></li>
  </ul></div>
</section>

<section class="groupes-equipes conteneur" id="equipes">
  <div>
    ${titre(c, 'groupes.entreprises')}
    <p data-anime>${c.t('groupes.entreprises.texte')}</p>
    <ul class="liste-coches" data-anime="cascade">${[1, 2, 3, 4, 5].map((i) => html`<li>${c.t('groupes.entreprises.l' + i)}</li>`)}</ul>
  </div>
  <div class="groupes-equipes-images">
    ${c.media({ nom: 'raquettes-groupe', alt: c.s('groupes.entreprises.alt'), classe: 'ge-a', sizes: '(max-width: 760px) 90vw, 36vw', ratio: '3 / 2', attrs: 'data-fx="zoom"' })}
    <article class="carte-info carte-info--accent" data-anime><h3>${c.t('groupes.classes.titre')}</h3><p>${c.t('groupes.classes.texte')}</p><p>${c.lien('dormir', { ancre: 'classes', classe: 'lien-fleche lien-fleche--clair', texte: c.t('groupes.classes.lien') })}</p></article>
  </div>
</section>

<section class="groupes-devis conteneur" id="devis">
  <div class="devis-intro">
    ${titre(c, 'groupes.devis')}
    <p data-anime>${c.t('groupes.devis.texte')}</p>
    <aside class="recap" data-recap-devis aria-live="polite" data-anime>
      <h3>${c.t('groupes.devis.recap')}</h3>
      <dl>
        <dt>${c.t('groupes.devis.occasion')}</dt><dd data-recap="occasion">—</dd>
        <dt>${c.t('groupes.devis.date')}</dt><dd data-recap="date">—</dd>
        <dt>${c.t('groupes.devis.personnes')}</dt><dd data-recap="personnes">—</dd>
        <dt>${c.t('groupes.devis.options')}</dt><dd data-recap="options">—</dd>
      </dl>
      <p class="recap-privatisation" data-recap-privatisation hidden>${c.t('groupes.devis.privatisation')}</p>
    </aside>
  </div>
  <form class="formulaire carte-formulaire" data-formulaire data-devis action="#" novalidate>
    <div class="champ"><label for="g-occasion">${c.t('groupes.devis.occasion')}</label>
      <select id="g-occasion" name="occasion" required>
        <option value="">—</option>
        <option value="anniversaire">${c.t('groupes.devis.oAnniversaire')}</option>
        <option value="mariage">${c.t('groupes.devis.oMariage')}</option>
        <option value="entreprise">${c.t('groupes.devis.oEntreprise')}</option>
        <option value="classe">${c.t('groupes.devis.oClasse')}</option>
        <option value="bus">${c.t('groupes.devis.oBus')}</option>
        <option value="autre">${c.t('groupes.devis.oAutre')}</option>
      </select></div>
    <div class="champs-deux">
      <div class="champ"><label for="g-date">${c.t('groupes.devis.date')}</label><input id="g-date" name="date" type="date" required></div>
      <div class="champ"><label for="g-personnes">${c.t('groupes.devis.personnes')}</label><input id="g-personnes" name="personnes" type="number" min="2" max="200" inputmode="numeric" required></div>
    </div>
    <fieldset class="champ cases"><legend>${c.t('groupes.devis.options')}</legend>
      ${['Repas', 'Nuit', 'Activite', 'Salle', 'Danse'].map((o) => html`<label class="case"><input type="checkbox" name="options" value="${c.s('groupes.devis.opt' + o)}"><span>${c.t('groupes.devis.opt' + o)}</span></label>`)}
    </fieldset>
    <div class="champ"><label for="g-nom">${c.t('groupes.devis.nom')}</label><input id="g-nom" name="nom" autocomplete="name" required></div>
    <div class="champs-deux">
      <div class="champ"><label for="g-tel">${c.t('groupes.devis.tel')}</label><input id="g-tel" name="tel" type="tel" autocomplete="tel" required></div>
      <div class="champ"><label for="g-email">${c.t('groupes.devis.email')}</label><input id="g-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="champ"><label for="g-message">${c.t('groupes.devis.message')}</label><textarea id="g-message" name="message" rows="4"></textarea></div>
    <p class="mention-donnees">${c.tb('groupes.devis.donnees')}</p>
    <button type="submit" class="bouton">${c.t('groupes.devis.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>

${appel(c)}
`;
