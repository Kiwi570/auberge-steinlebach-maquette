# Rapport d’audit

Projet : `auberge-steinlebach-maquette` · 30/11/2026 20:00:31 · 21 min · 7 page(s) · audit standard

## Résumé

- Statut : **51 échec(s)**
- Passe : `20261130-183937-standard` · version ?v=1
- Échecs : **51**
- À regarder : **40**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (8), souris immobile (6), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### premier écran : information clé hors de l’écran (5)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-cote.ouv-anime:nth-of-type(2) > p.ouv-info:nth-of-type(3) « Ouvert été comme hiver, sur réservation · Voir l'a » _(320×568 normal, 390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.ouv-page-contenu.conteneur:nth-of-type(2) > p:nth-of-type(3) « Revenir à l'accueil » _(390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/groupes` — section#debut > div.conteneur.ouv-groupes-tete > div.ouv-anime.ouv-groupes-cote > p.ouv-info:nth-of-type(3) « Devis selon vos envies et les options choisies » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-info:nth-of-type(4) « Réservation : 03 89 82 61 87 ou par demande écrite » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > div.ouv-anime > p.ouv-info:nth-of-type(3) « GPS N 47.93624 · E 7.0305 » _(320×568 normal, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (18)

- **texte coupé** — `/` — div.ouv-titre-bloc:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « L'auberge » — coupé par div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-titre-bloc:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « L'auberge » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **texte coupé** — `/` — div.ouv-titre-bloc:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « au-dessus des nuages » — coupé par div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-titre-bloc:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « au-dessus des nuages » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **texte coupé** — `/` — h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « nuages » — coupé par div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-titre-bloc:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « au-dessus des nuages » _(844×390 normal, 1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte coupé** — `/dormir` — div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Se réveiller » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « Se réveiller » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/dormir` — div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « au-dessus des nuages » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « au-dessus des nuages » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/dormir` — h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « nuages » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « au-dessus des nuages » _(844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte coupé** — `/groupes` — div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Dès 35 » — coupé par section#debut > div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(1) « Dès 35 » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/groupes` — h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne > em.chiffre-geant « 35 » — coupé par section#debut > div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(1) « Dès 35 » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/groupes` — div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « personnes, l'auberge est à vous » — coupé par section#debut > div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(2) « personnes, l'auberge est à vous » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/la-table` — div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « La cuisine » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « La cuisine » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/la-table` — div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « de Sandra » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « de Sandra » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/la-table` — h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « Sandra » — coupé par div.conteneur.ouv-page-grille > div.ouv-page-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « de Sandra » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/sejours` — div.conteneur.ouv-sejours-contenu > h1.ouv-titre > span.ligne-masque > span.ouv-ligne « Prochain départ » — coupé par section#debut > div.conteneur.ouv-sejours-contenu > h1.ouv-titre > span.ligne-masque « Prochain départ » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(1) « 29 » — le contenu dépasse de son cadre _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(3) « 12 » — le contenu dépasse de son cadre _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/venir` — div.ouv-venir-texte > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Monter » — coupé par section#debut > div.ouv-venir-texte > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « Monter » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/venir` — div.ouv-venir-texte > h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « jusqu'à l'auberge » — coupé par section#debut > div.ouv-venir-texte > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « jusqu'à l'auberge » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/venir` — h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « l'auberge » — coupé par section#debut > div.ouv-venir-texte > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « jusqu'à l'auberge » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### textes qui se chevauchent (16)

- **textes qui se chevauchent** — `/` — div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(2) > div.carte-sejour-date:nth-of-type(1) > span « 31 » — avec div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(2) > div.carte-sejour-date:nth-of-type(1) > small « décembre » _(768×1024 normal, 390×844 sansJs, 1920×1080 normal, 1366×768 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.sejours-grille.fx-fini:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(2) > div.carte-sejour-date:nth-of-type(1) > span « 31 » — avec div.sejours-grille.fx-fini:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(2) > div.carte-sejour-date:nth-of-type(1) > small « décembre » _(390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(4) > div.carte-sejour-date:nth-of-type(1) > span « 6 » — avec div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(4) > div.carte-sejour-date:nth-of-type(1) > small « février » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(5) > div.carte-sejour-date:nth-of-type(1) > span « 6 » — avec div.sejours-grille:nth-of-type(2) > article.carte-sejour.carte-sejour--sans-image:nth-of-type(5) > div.carte-sejour-date:nth-of-type(1) > small « mars » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — figure#plan-accueil > svg > text.plan-etiquette.plan-etiquette--chemin:nth-of-type(1) — avec figure#plan-accueil > svg > text.plan-etiquette:nth-of-type(4) _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.ouv-cote.ouv-anime:nth-of-type(2) > p.ouv-info:nth-of-type(3) > button.lien-saison > span.saison-hiver:nth-of-type(1) « Voir l'auberge en été » — avec div.ouv-cote.ouv-anime:nth-of-type(2) > p.ouv-info:nth-of-type(3) > button.lien-saison > span.saison-ete:nth-of-type(2) « Voir l'auberge en hiver » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/groupes` — section#debut > div.conteneur.ouv-groupes-tete > p.surtitre.ouv-anime « Groupes et fêtes » — avec div.conteneur.ouv-groupes-tete > h1.ouv-titre.ouv-groupes-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Dès 35 » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/sejours` — div.conteneur.ouv-sejours-contenu > h1.ouv-titre > span.ligne-masque > span.ouv-ligne « Prochain départ » — avec section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(1) « 29 » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/sejours` — div.conteneur.ouv-sejours-contenu > h1.ouv-titre > span.ligne-masque > span.ouv-ligne « Prochain départ » — avec section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-point:nth-of-type(2) « . » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/sejours` — div.conteneur.ouv-sejours-contenu > h1.ouv-titre > span.ligne-masque > span.ouv-ligne « Prochain départ » — avec section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(3) « 12 » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(1) « 29 » — avec section#debut > div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-sejours-titre:nth-of-type(1) « Séjour Nouvel An au Markstein · 490 € le séjour en » _(768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +2)_
- **textes qui se chevauchent** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-point:nth-of-type(2) « . » — avec section#debut > div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-sejours-titre:nth-of-type(1) « Séjour Nouvel An au Markstein · 490 € le séjour en » _(768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +2)_
- **textes qui se chevauchent** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(3) « 12 » — avec section#debut > div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-sejours-titre:nth-of-type(1) « Séjour Nouvel An au Markstein · 490 € le séjour en » _(768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +2)_
- **textes qui se chevauchent** — `/sejours` — section#debut > div.conteneur.ouv-sejours-contenu > p.grande-date:nth-of-type(2) > span.gd-chiffres:nth-of-type(3) « 12 » — avec div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-sejours-titre:nth-of-type(1) > span « 490 € le séjour en chambre » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/venir` — div.ouv-venir-texte > div.ouv-anime > p.ouv-texte:nth-of-type(1) > span.saison-hiver:nth-of-type(1) « En ce moment : l'hiver, on monte à pied, à ski ou  » — avec div.ouv-venir-texte > div.ouv-anime > p.ouv-texte:nth-of-type(1) > span.saison-ete:nth-of-type(2) « En ce moment : l'été, un chemin goudronné et privé » _(390×844 sansJs, 1366×768 sansJs)_
- **textes qui se chevauchent** — `/venir` — figure#plan-venir > svg > text.plan-etiquette.plan-etiquette--chemin:nth-of-type(1) — avec figure#plan-venir > svg > text.plan-etiquette:nth-of-type(4) _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .saison-hiver > .activites[role="region"][data-anime="cascade"] > .activite:nth-child(1) ; .saison-hiver > .activites[role="region"][data-anime="cascade"] > .activite:nth-child(2) ; .saison-hiver > .activites[role="region"][data-anime="cascade"] > .activite--sans-image.activite:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal, 1366×768 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.ouv-page-contenu.conteneur:nth-of-type(2) > p:nth-of-type(3) > a.bouton « Revenir à l'accueil » _(390×844 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/sejours` — div.conteneur.ouv-sejours-contenu > div.ouv-anime > p.ouv-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Voir les dates » _(390×844 sansJs)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/venir` — div.carte-info.coordonnees:nth-of-type(2) > dl > dd:nth-of-type(3) > a « 03 89 82 61 87 » — 107 × 19 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### débordement horizontal (1)

- **débordement horizontal** — `/venir` — page large de 803 px — largeurs : 800 px _(balayage 320–1920 normal)_

### stabilité au chargement (CLS) (1)

- **stabilité au chargement (CLS)** — `/` — div.ouv-contenu.conteneur ; ? ; div.medaillon.medaillon--ouv — 0.098 (0 visé, 0,05 au plus) _(1366×768 premier chargement)_

### lien profond (6)

- **lien profond** — `/ → /sejours#nouvel-an` — section pas en haut de l'écran (185 px) _(390×844 lien profond)_
- **lien profond** — `/ → /sejours#reveillon` — section pas en haut de l'écran (290 px) _(390×844 lien profond)_
- **lien profond** — `/ → /sejours#raquettes-janvier` — section pas en haut de l'écran (166 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /sejours#raquettes-janvier` — section pas en haut de l'écran (495 px) _(390×844 lien profond)_
- **lien profond** — `/ → /sejours#raquettes-fevrier` — section pas en haut de l'écran (263 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /sejours#raquettes-mars` — section pas en haut de l'écran (332 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `groupes.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `venir.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (19)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.sejours-grille:nth-of-type(2) > article.carte-sejour:nth-of-type(3) > figure.media.carte-sejour-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.sejours-grille.fx-fini:nth-of-type(2) > article.carte-sejour:nth-of-type(3) > figure.media.carte-sejour-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.sejours-grille:nth-of-type(2) > article.carte-sejour:nth-of-type(6) > figure.media.carte-sejour-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-page-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/dormir` — div.conteneur.ouv-page-grille > div.fenetre:nth-of-type(2) > figure.media.fenetre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/dormir` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/groupes` — section#debut > figure.media.ouv-groupes-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/groupes` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-table` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#debut > figure.media.ouv-page-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#dates > div.agd__outils:nth-of-type(2) > p.agd__compte « 5 dates à venir » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#dates > div.agd__conteneur:nth-of-type(3) > h3.agd__groupe-titre.agd__mois-premier « DÉCEMBRE 2026 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#dates > div.agd__conteneur:nth-of-type(3) > div.agd__groupe:nth-of-type(1) > h3.agd__groupe-titre « JANVIER 2027 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#dates > div.agd__conteneur:nth-of-type(3) > div.agd__groupe:nth-of-type(2) > h3.agd__groupe-titre « FÉVRIER 2027 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — article#mini-sejour > figure.media.carte-sejour-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/sejours` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/venir` — section#debut > figure.media.ouv-venir-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/venir` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (2)

- **typographie française** — `/` — section#table > div.conteneur.table-pied:nth-of-type(3) > p.table-voisins:nth-of-type(1) > strong « Chez les voisins, selon les arrivages : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/sejours` — section#dates > div.agd__tete:nth-of-type(1) > p.agd__prochaine:nth-of-type(1) « Prochaine date : Séjour Nouvel An au Markstein, da » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### section sans visuel (7)

- **section sans visuel** — `/dormir` — section#classes « Classes et périscolaires Agrément Jeunesse et spor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/dormir` — section#reserver « Comment réserver Demande par écrit, avec les dates » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#chiffres « 35 personnes pour privatiser 108 couverts en trois » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#devis « Votre devis Dites-nous l'occasion, la date et le n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Prochaine date : Séjour Nouvel An au Mar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Les dates passées se rangent d'elles-mêm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/venir` — section#demande « Demander un séjour L'hébergement se réserve par éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/dormir` — div.conteneur.dormir-dortoir-grille > figure.media.dormir-dortoir-media > picture > img « Dortoir sous les combles, lits superposés en bois » — dortoir (3/5, 49 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/la-table` — section#salles > figure.media.table-salles-media > picture > img « L'été, le grand barbecue devant les pistes » — barbecue (3/5, 65 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### rechargement au milieu de la page (4)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/dormir` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-dormir-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/la-table` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-la-table-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/sejours` — écran différent à la même position après rechargement (39.3 %), voir comparaisons/rechargement-sejours-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 46 min de travail pour 110 min de budget, 8 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /dormir, /groupes, /la-table, /sejours, /venir.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2507 ms depuis le premier octet
- Ouverture /dormir (1366×768) : 2561 ms depuis le premier octet
- Ouverture /groupes (1366×768) : 2436 ms depuis le premier octet
- Ouverture /la-table (1366×768) : 2453 ms depuis le premier octet
- film de l'ouverture /la-table 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /sejours (1366×768) : 2611 ms depuis le premier octet
- Ouverture /venir (1366×768) : 2360 ms depuis le premier octet
- Ouverture / (390×844) : 2466 ms depuis le premier octet
- Ouverture /dormir (390×844) : 2528 ms depuis le premier octet
- Ouverture /groupes (390×844) : 2408 ms depuis le premier octet
- film de l'ouverture /groupes 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /la-table (390×844) : 2434 ms depuis le premier octet
- Ouverture /sejours (390×844) : 2603 ms depuis le premier octet
- Ouverture /venir (390×844) : 2413 ms depuis le premier octet
- film de l'ouverture /venir 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /groupes 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 389 images d’intro, 41 de voile et 172 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /dormir : aucune section épinglée ou plein écran.
- Tient dans l'écran /groupes : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-table : aucune section épinglée ou plein écran.
- Tient dans l'écran /sejours : aucune section épinglée ou plein écran.
- Tient dans l'écran /venir : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 432, tâche la plus longue 0 ms
- Fluidité /dormir 1366×768 (molette) : 0 % d'images lentes sur 274, tâche la plus longue 0 ms
- Fluidité /groupes 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité /la-table 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /sejours 1366×768 (molette) : 0 % d'images lentes sur 323, tâche la plus longue 0 ms
- Fluidité /venir 1366×768 (molette) : 0 % d'images lentes sur 278, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1424, tâche la plus longue 0 ms
- Fluidité /dormir 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /groupes 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /la-table 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /sejours 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /venir 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Vitesse / : 0.87 s de calcul au chargement (téléphone ralenti).
- Vitesse /dormir : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /groupes : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-table : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /sejours : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /venir : 0.48 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films,parcours
```
