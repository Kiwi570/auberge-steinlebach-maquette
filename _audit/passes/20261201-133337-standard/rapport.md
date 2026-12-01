# Rapport d’audit

Projet : `auberge-steinlebach-maquette` · 01/12/2026 14:55:00 · 21 min · 7 page(s) · audit standard

## Résumé

- Statut : **13 échec(s)**
- Passe : `20261201-133337-standard` · version ?v=2
- Échecs : **13**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (9), souris immobile (6), vitesse (6), captures (1)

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

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — ul.conteneur.bande-jour-liste > li:nth-of-type(3) > a.bande-jour-valeur.bande-jour-lien > span:nth-of-type(1) « Séjour Nouvel An au Markstein » — avec ul.conteneur.bande-jour-liste > li:nth-of-type(3) > a.bande-jour-valeur.bande-jour-lien > span:nth-of-type(2) « le 29 décembre, dans 28 jours » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.conteneur.bande-jour-liste > li:nth-of-type(2) > span.bande-jour-valeur:nth-of-type(2) > span.saison-hiver:nth-of-type(1) « Parking déneigé à la station, puis à pied, à ski o » — avec ul.conteneur.bande-jour-liste > li:nth-of-type(2) > span.bande-jour-valeur:nth-of-type(2) > span.saison-ete:nth-of-type(2) « Un chemin goudronné et privé, sans circulation, ju » _(390×844 sansJs, 1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ul.conteneur.bande-jour-liste > li:nth-of-type(3) > a.bande-jour-valeur.bande-jour-lien > span:nth-of-type(1) « Séjour Nouvel An au Markstein » — avec ul.conteneur.bande-jour-liste > li:nth-of-type(3) > a.bande-jour-valeur.bande-jour-lien > span:nth-of-type(2) « le 29 décembre » _(390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (5)

- **contraste insuffisant** — `/` — section#saisons > div.saisons-contenu.conteneur:nth-of-type(3) > p.surtitre:nth-of-type(1) « Été comme hiver » — 1.73:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/` — section#saisons > div.saisons-contenu.conteneur:nth-of-type(3) > h2 « Et l'auberge en été » — 1.11:1 (minimum 3:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/` — div.saisons-contenu.conteneur:nth-of-type(3) > h2 > em > span.saison-hiver:nth-of-type(1) « été » — 1.73:1 (minimum 3:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/` — section#saisons > div.saisons-contenu.conteneur:nth-of-type(3) > p:nth-of-type(2) > span.saison-hiver:nth-of-type(1) « Quand la neige fond, les chaumes reverdissent : un » — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/` — ol.plan-etapes > li:nth-of-type(2) > button.plan-etape-bouton > span.plan-etape-num:nth-of-type(1) « 2 » — 3.22:1 (minimum 4.5:1) _(1920×1080 normal)_

### accessibilité (axe) : nested-interactive (2)

- **accessibilité (axe) : nested-interactive** — `/` — svg[viewBox="0 0 800 520"] — Interactive controls must not be nested _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : nested-interactive** — `/venir` — svg[viewBox="0 0 800 520"] — Interactive controls must not be nested _(390×844 normal, 1366×768 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/groupes` — section#fetes > figure.media.groupes-fetes-media > picture > img « Le balcon rouge et les volets verts de l'auberge,  » — balcon (4/5, faible, 25 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/la-table` — section#salles > figure.media.table-salles-media > picture > img « Les tables en bois devant la façade de l'auberge,  » — terrasse (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/la-table` — section#salles > figure.media.table-salles-media > picture > img « Les tables en bois devant la façade de l'auberge,  » — terrasse (3/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `groupes.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `venir.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (8)

- **section sans visuel** — `/` — section#aujourdhui « OUVERTURE Sur réservation · fermé le dimanche soir » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **section sans visuel** — `/dormir` — section#classes « Classes et périscolaires Agrément Jeunesse et spor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/dormir` — section#reserver « Comment réserver Demande par écrit, avec les dates » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#chiffres « 35 personnes pour privatiser 108 couverts en trois » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#devis « Votre devis Dites-nous l'occasion, la date et le n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Prochaine date : Séjour Nouvel An au Mar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Les dates passées se rangent d'elles-mêm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/venir` — section#demande « Demander un séjour L'hébergement se réserve par éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/dormir` — écran différent à la même position après rechargement (9.1 %), voir comparaisons/rechargement-dormir-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/la-table` — écran différent à la même position après rechargement (5.2 %), voir comparaisons/rechargement-la-table-*.png _(1366×768)_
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

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /dormir, /groupes, /la-table, /sejours, /venir.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2477 ms depuis le premier octet
- Ouverture /dormir (1366×768) : 2549 ms depuis le premier octet
- Ouverture /groupes (1366×768) : 2401 ms depuis le premier octet
- Ouverture /la-table (1366×768) : 2465 ms depuis le premier octet
- Ouverture /sejours (1366×768) : 2615 ms depuis le premier octet
- Ouverture /venir (1366×768) : 2408 ms depuis le premier octet
- film de l'ouverture /venir 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2479 ms depuis le premier octet
- Ouverture /dormir (390×844) : 2516 ms depuis le premier octet
- Ouverture /groupes (390×844) : 2381 ms depuis le premier octet
- Ouverture /la-table (390×844) : 2461 ms depuis le premier octet
- Ouverture /sejours (390×844) : 2611 ms depuis le premier octet
- Ouverture /venir (390×844) : 2396 ms depuis le premier octet
- bords de l’écran /groupes 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 388 images d’intro, 40 de voile et 175 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /dormir : aucune section épinglée ou plein écran.
- Tient dans l'écran /groupes : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-table : aucune section épinglée ou plein écran.
- Tient dans l'écran /sejours : aucune section épinglée ou plein écran.
- Tient dans l'écran /venir : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 413, tâche la plus longue 99 ms
- Fluidité /dormir 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /groupes 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité /la-table 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité /sejours 1366×768 (molette) : 1 % d'images lentes sur 323, tâche la plus longue 0 ms
- Fluidité /venir 1366×768 (molette) : 0 % d'images lentes sur 273, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1395, tâche la plus longue 0 ms
- Fluidité /dormir 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /groupes 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /la-table 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /sejours 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /venir 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.73 s de calcul au chargement (téléphone ralenti).
- Vitesse /dormir : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /groupes : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-table : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /sejours : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /venir : 0.53 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/groupes,/la-table,/venir --seulement=fichiers,mesures
```
