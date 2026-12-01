# Auberge du Steinlebach : maquette v2

Maquette du nouveau site de l'Auberge du Steinlebach, ferme-auberge à 1 150 m sur la route des Crêtes, au Markstein.
Adresse de présentation : https://auberge-steinlebach-maquette.vercel.app

Direction « Au-dessus des nuages » : fond neige, bandes vert sapin, rouge des balcons du chalet ; Fraunces pour les titres, Figtree pour le texte. Le site s'ouvre sur la saison du jour (hiver de novembre à mars, été le reste de l'année) ; le bouton « Voir l'auberge en été » ou l'adresse `?saison=ete` montrent l'autre saison pendant une présentation.

## Pages

- Accueil : ouverture (médaillon qui sonne, mer de nuages, brume à écarter, neige l'hiver), bande du jour (ouverture, accès, prochain départ), l'auberge, la table, bande « Été comme hiver », séjours datés, dormir, groupes, activités été et hiver, accès avec plan à manipuler, appel final.
- La table : cuisine de Sandra, assiettes, repas marcaire, fromages des voisins, salles et groupes.
- Dormir : chambres, dortoirs, dans le sac, gîte équestre, classes et périscolaires, comment réserver.
- Séjours et sorties : agenda classé au jour réel (dates passées repliées, ajout à l'agenda, réservation préremplie), sorties sur réservation, partenaires.
- Groupes et fêtes : fêtes, équipes, chiffres, classes et cavaliers, demande de devis simulée avec récapitulatif.
- Venir et réserver : accès selon la saison, plan à manipuler (randonneur et étapes), demande de séjour simulée avec récapitulatif, table par téléphone, coordonnées.
- 404 : « Perdu dans la brume ».

Pages du site actuel non reprises en v1 : Activités (résumée sur l'accueil), Notre établissement (reprise dans l'accueil), Livre d'or et Webcams (vides sur le site actuel).

## À fournir par le client (à compléter)

- Mentions légales : raison sociale, forme juridique, SIRET, adresse du siège, responsable de la publication, numéro de TVA si besoin.
- Hébergeur du site : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse tirée des documents légaux de Vercel ; à vérifier au moment de la mise en ligne).
- Politique de confidentialité (RGPD) et conditions générales de vente : elles sont aujourd'hui en liens externes sur le site actuel.
- Assurances et licences éventuelles (licence de restaurant, débit de boissons).
- Crédits des illustrations générées (voir plus bas).

Retiré ou remplacé par une phrase vraie, faute d'information sur le site actuel :

| Information | Où | Remplacé par |
|---|---|---|
| Prix des nuits, de la demi-pension, du petit-déjeuner | Accueil, Dormir | « Les tarifs vous sont donnés avec la réponse à votre demande. » |
| Carte, prix des plats, carte des boissons | La table | « La carte change avec la production du jour : on vous la dit au téléphone ou à table. » |
| Allergènes | Accueil, La table | « Informations sur les allergènes disponibles sur demande. » |
| Horaires de service | Partout | Règle d'ouverture du site actuel (été comme hiver, sur réservation, fermé le dimanche soir hors groupes) ; statut de saison « Ouvert depuis le 27 novembre » (de la réouverture à fin mars), jamais « ouvert maintenant » |
| Nombre exact de chambres et de lits par chambre | Dormir | « Jusqu'à 64 personnes », dortoirs de 3 à 10 lits |
| Avis clients, note Tripadvisor | — | Aucun avis affiché ; lien vers Tripadvisor dans le pied de page |
| Photos de l'équipe, de Sandra | La table | Aucune photo de personne |
| Dates des événements d'été 2027 | Séjours | Stage d'orientation « sur demande » ; la soirée brame du cerf 2026 est affichée comme passée |

## Photos à faire (pour remplacer les images faibles ou générées)

- La salle de restaurant dressée, et un buffet de groupe, en lumière du jour (aujourd'hui : façade du chalet à la place).
- Les plats servis sur une table en bois, vus de haut (aujourd'hui : assiettes sur un plan inox, recadrées).
- La terrasse en été, tables occupées, avec les pistes derrière (aujourd'hui : recadrage de la photo du chalet, en vignette).
- Une chambre et un dortoir en lumière naturelle, lits faits (aujourd'hui : dortoir en petit).
- Une vraie mer de nuages depuis l'auberge, un matin d'inversion (remplace l'illustration générée de l'appel final).
- Un groupe en raquettes à la nuit, frontales allumées (remplace l'illustration générée des séjours).
- Sandra en cuisine, si elle le souhaite (aucune photo de personne pour l'instant).

## Incohérences relevées sur le site actuel

- Réouverture annoncée au 27 novembre 2026 sur toutes les pages, sauf la page Entreprises (21 novembre).
- « Route des Crêtes : Fermée » sur la plupart des pages, « OUVERT » sur la page Entreprises.
- Trois noms : Auberge du Steinlebach, Auberge Steinlebach, Auberge Le Steinlebach (Tripadvisor).
- Livre d'or et page Webcams vides ; dates et prix des événements seulement dans des affiches en image.
- Photo de vélo sur un lac (« Cantlie_Lake_Ride ») pour le VTT sur neige.

## Illustrations générées (à créditer, mention à garder)

Créées avec Grok pour la maquette et marquées « Illustration générée » à l'écran : ouvertures de Séjours, Dormir, Groupes (aussi sur l'accueil), Venir et de la 404 (versions ordinateur et téléphone), mer de nuages de l'appel final, raclette, raquettes. La mention « Illustration générée » est à garder sur le site final. Les bancs de nuages et la brume de l'ouverture sont dessinés en code, comme le son de la cloche. Toutes les autres photos viennent du site actuel de l'auberge.

## Réglages courants

- Dates, prix et contenus des séjours : `donnees/sejours.json` (les dates passées se rangent seules, au jour réel du visiteur).
- Activités par saison : `donnees/activites.json`. Assiettes : `donnees/plats.json`.
- Textes : `donnees/textes/fr.json`. Réglages (contact, saisons, fermeture annuelle) : `donnees/site.json`.
- Générer les pages : `node outils/generer.mjs`. Ne jamais modifier les fichiers `.html` à la main.

## À la mise en ligne définitive

À retirer : la consigne `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (demande de séjour, devis) à brancher sur un vrai envoi, les mentions « à compléter » du pied de page, les phrases d'attente ci-dessus à remplacer par les vraies informations.
À garder : la mention « Illustration générée » sur les images créées par IA.
