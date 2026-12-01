# Rapport d’audit

Projet : `auberge-steinlebach-maquette` · 30/11/2026 20:26:34 · 9 min · 7 page(s) · audit standard (étapes : fichiers, mesures, films, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-191711-standard-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **15**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-183937-standard | standard | toutes | toutes | 51 | 40 | 1 | échecs |
| 20261130-190331-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 12 | 13 | 1 | échecs |
| **20261130-191711-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, films, parcours | 1 | 15 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.medaillon.medaillon--ouv:nth-of-type(3) > svg.medaillon-anneau > text > textpath — avec section#debut > div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-titre-bloc:nth-of-type(1) > p.surtitre.ouv-anime « Ferme-auberge · route des Crêtes · Markstein » _(390×844 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `groupes.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `venir.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (7)

- **section sans visuel** — `/dormir` — section#classes « Classes et périscolaires Agrément Jeunesse et spor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/dormir` — section#reserver « Comment réserver Demande par écrit, avec les dates » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#chiffres « 35 personnes pour privatiser 108 couverts en trois » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/groupes` — section#devis « Votre devis Dites-nous l'occasion, la date et le n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Prochaine date : Séjour Nouvel An au Mar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Les dates passées se rangent d'elles-mêm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/venir` — section#demande « Demander un séjour L'hébergement se réserve par éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 215 ms (différence 20 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/la-table` — à 67 ms (différence 23 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (4)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.2 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/dormir` — écran différent à la même position après rechargement (9.0 %), voir comparaisons/rechargement-dormir-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/la-table` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-la-table-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/sejours` — écran différent à la même position après rechargement (39.3 %), voir comparaisons/rechargement-sejours-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 46 min de travail pour 110 min de budget, 8 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /dormir, /groupes, /la-table, /sejours, /venir.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2446 ms depuis le premier octet
- Ouverture /dormir (1366×768) : 2526 ms depuis le premier octet
- Ouverture /groupes (1366×768) : 2410 ms depuis le premier octet
- Ouverture /la-table (1366×768) : 2425 ms depuis le premier octet
- Ouverture /sejours (1366×768) : 2620 ms depuis le premier octet
- film de l'ouverture /sejours 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /venir (1366×768) : 2396 ms depuis le premier octet
- Ouverture / (390×844) : 2464 ms depuis le premier octet
- Ouverture /dormir (390×844) : 2548 ms depuis le premier octet
- film de l'ouverture /dormir 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /groupes (390×844) : 2379 ms depuis le premier octet
- Ouverture /la-table (390×844) : 2505 ms depuis le premier octet
- Ouverture /sejours (390×844) : 2621 ms depuis le premier octet
- Ouverture /venir (390×844) : 2405 ms depuis le premier octet
- film de l'ouverture /venir 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
