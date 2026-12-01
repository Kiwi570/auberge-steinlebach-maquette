# Rapport d’audit

Projet : `auberge-steinlebach-maquette` · 30/11/2026 20:37:14 · 2 min · 2 page(s) · audit complet ciblé sur /,/venir (étapes : fichiers, mesures)

## Résumé

- Statut : **5 échec(s)**
- Passe : `20261130-193504-complet-cible-partiel` · version ?v=1
- Échecs : **5**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-183937-standard | standard | toutes | toutes | 51 | 40 | 1 | échecs |
| 20261130-190331-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 12 | 13 | 1 | échecs |
| 20261130-191711-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 1 | 15 | 0 | échecs |
| 20261130-192634-complet-partiel | complet | toutes | mesures, ecran | 3 | 7 | 0 | échecs |
| **20261130-193504-complet-cible-partiel** (celle-ci) | complet | /,/venir | fichiers, mesures | 5 | 3 | 0 | échecs |

## Échecs

### premier écran : titre hors de l’écran (3)

- **premier écran : titre hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > h1.ouv-titre « Monter jusqu'à l'auberge » — haut 551 px, bas 617 px, zone 65–490 px _(320×568 sansJs)_
- **premier écran : titre hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > h1.ouv-titre « Monter jusqu'à l'auberge » — haut 650 px, bas 724 px, zone 65–589 px _(375×667 sansJs)_
- **premier écran : titre hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > h1.ouv-titre « Monter jusqu'à l'auberge » — haut 852 px, bas 936 px, zone 65–765 px _(390×844 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/venir` — div.ouv-venir-texte > div.ouv-anime > p.ouv-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Demander un séjour » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > div.ouv-anime > p.ouv-info:nth-of-type(3) « GPS N 47.93624 · E 7.0305 » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `groupes.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `venir.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/venir` — section#demande « Demander un séjour L'hébergement se réserve par éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 46 min de travail pour 110 min de budget, 8 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/venir --seulement=fichiers,mesures
```
