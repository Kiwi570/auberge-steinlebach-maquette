# Rapport d’audit

Projet : `auberge-steinlebach-maquette` · 30/11/2026 20:33:27 · 7 min · 7 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261130-192634-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **7**
- Non lancé : **0**
- Contrôles passés : mesures (273), balayage (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-183937-standard | standard | toutes | toutes | 51 | 40 | 1 | échecs |
| 20261130-190331-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 12 | 13 | 1 | échecs |
| 20261130-191711-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 1 | 15 | 0 | échecs |
| **20261130-192634-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 3 | 7 | 0 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — div.medaillon.medaillon--ouv:nth-of-type(3) > svg.medaillon-anneau > text > textpath — avec section#debut > div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-titre-bloc:nth-of-type(1) > p.surtitre.ouv-anime « Ferme-auberge · route des Crêtes · Markstein » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — div.medaillon.medaillon--ouv:nth-of-type(3) > svg.medaillon-anneau > text > textpath — avec div.ouv-contenu.conteneur:nth-of-type(4) > div.ouv-cote.ouv-anime:nth-of-type(2) > p.ouv-texte.masque-ecran-bas:nth-of-type(1) > span.saison-hiver:nth-of-type(1) « Une table de saison et 64 couchages à 1 150 m. L'h » _(768×1024 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/venir` — section#debut > div.ouv-venir-texte > div.ouv-anime > p.ouv-info:nth-of-type(3) « GPS N 47.93624 · E 7.0305 » _(844×390 sansJs, 1000×560 sansJs)_

## À regarder

### section sans visuel (7)

- **section sans visuel** — `/dormir` — section#classes « Classes et périscolaires Agrément Jeunesse et spor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/dormir` — section#reserver « Comment réserver Demande par écrit, avec les dates » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/groupes` — section#chiffres « 35 personnes pour privatiser 108 couverts en trois » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/groupes` — section#devis « Votre devis Dites-nous l'occasion, la date et le n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Prochaine date : Séjour Nouvel An au Mar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +20)_
- **section sans visuel** — `/sejours` — section#dates « Les dates Les dates passées se rangent d'elles-mêm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/venir` — section#demande « Demander un séjour L'hébergement se réserve par éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /dormir : aucune section épinglée ou plein écran.
- Tient dans l'écran /groupes : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-table : aucune section épinglée ou plein écran.
- Tient dans l'écran /sejours : aucune section épinglée ou plein écran.
- Tient dans l'écran /venir : aucune section épinglée ou plein écran.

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
