# L'appli indispensable pour les familles avec un Cookeo : étude et concept

> Copie du document publié sur claude.ai (https://claude.ai/artifact/NVWH8cGT7oXeEsa7C1T5uK), état du 5 décembre 2026. Les deux schémas du document sont redonnés ici en Mermaid.

## En bref

Le concept recommandé est un assistant qui transforme n'importe quelle recette (photo, capture d'écran, lien) en recette Cookeo vérifiée, puis aide la famille à la planifier et à la réussir. Il marche avec tous les modèles, connectés ou non, Cookeo comme Tefal Cook4me.

- **Pourquoi ça peut marcher** : plus d'un million de Cookeo vendus dès 2017, et Cookidoo prouve que des familles paient un service lié à leur robot.
- **Le trou dans l'offre** : l'appli officielle a le catalogue, les menus et les courses, mais rien pour adapter ses propres recettes. Les utilisateurs se débrouillent sur Facebook et les forums.
- **Les trois piliers** : convertir (import universel et vérifications), organiser (carnet familial, portions, courses), réussir (« Je lance quand ? », mode mains libres, dépannage).
- **La promesse** : zéro erreur silencieuse. Chaque doute est montré, les calculs sont faits par le programme, et rien n'est marqué « testé » avant d'avoir été réussi.
- **Le modèle** : gratuit pour l'essentiel, abonnement Famille autour de 25 € par an.
- **La prochaine étape** : réunir 50 vraies recettes de test, puis construire la V1.

## Le marché

Le Cookeo est un best-seller installé depuis 2012, et le même appareil existe sous la marque Tefal Cook4me : le public potentiel dépasse largement la France et la Belgique.

| Repère | Fait | Source |
|---|---|---|
| Lancement | 2012, par Moulinex (Groupe SEB) | [Groupe SEB](https://www.groupeseb.com/fr/webzine/cookeo-connect-entrez-dans-un-nouveau-monde) |
| Après 2 ans | près de 300 000 utilisateurs dans le monde | [Groupe SEB](https://www.groupeseb.com/fr/webzine/cookeo-connect-entrez-dans-un-nouveau-monde) |
| Après 5 ans (2017) | 1 million d'appareils vendus | [Échantillons Club](https://www.echantillonsclub.com/94230-jeu-moulinex-robots-cookeo-gagner.html) |
| 1er trimestre 2023 | cité parmi les « blockbusters » du groupe | [Groupe SEB, communiqué T1 2023](https://www.businesswire.com/news/home/20230427005723/en) |
| Fin 2025 | les multicuiseurs repartent en Europe de l'Ouest grâce au Cookeo Infinity | [Groupe SEB, résultats 2025](https://www.nasdaq.com/press-release/result-down-2025-launch-plan-return-our-profitable-growth-trajectory-2026-02-25) |
| Autre nom | Tefal Cook4me (Irlande, Royaume-Uni), accessoires communs « Cookeo/Cook4me 6L » | [Tefal Irlande](https://www.tefal.ie/accessories-store//a/7211419164) |

**Une grande partie des appareils n'est pas connectée.** Les premières générations sont antérieures au Cookeo Connect, premier modèle relié à une appli ([Groupe SEB](https://www.groupeseb.com/fr/webzine/cookeo-connect-entrez-dans-un-nouveau-monde)). Le nouveau Cookeo Simplicity (199,99 €) fonctionne lui aussi sans Wi-Fi ni compte ([Journal du Geek, 1er décembre 2026](https://www.journaldugeek.com/test/test-du-moulinex-cookeo-simplicity-le-multicuiseur-qui-porte-tres-bien-son-nom/)).

Conséquence pour l'appli : elle doit marcher avec tous les modèles, connectés ou non, Cookeo comme Cook4me, sans jamais dépendre d'une connexion à l'appareil.

## Ce qui existe déjà

L'appli officielle couvre déjà le catalogue, les menus et les courses. Aucune solution trouvée pour le Cookeo ne transforme une recette quelconque (photo ou lien) en recette Cookeo vérifiée ; Bosch le fait déjà pour son propre robot.

| Solution | Ce qu'elle fait | Prix | Limites relevées |
|---|---|---|---|
| [My Moulinex](https://apps.apple.com/FR/app/id1596445262) (officielle) | Recettes, menus de la semaine et liste de courses, recherche « Dans mon frigo », collections « Mon Univers », communauté, boutique | Gratuite, packs de recettes de 2,49 à 3,49 € | Très bien notée (4,8/5, 51 000 notes sur l'App Store France). Avis : qualité des recettes inégale, étapes floues, fautes ; liste « cuisiner sans » limitée à 20 ingrédients |
| Groupes Facebook, forums, blogs | Recettes partagées par les utilisateurs | Gratuit | Dispersées et non vérifiées. Plusieurs propriétaires disent cuisiner en manuel avec ces recettes et ne jamais utiliser le modèle connecté ([forum SAV Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CONNECT-CE703800/RECOMMANDATION/3514414/359737)) |
| [Thermomix Cookidoo](https://www.vorwerk.com/fr/fr/c/vorwerk/aide/cookidoo/faq-cookidoo) (Vorwerk) | Plus de 10 000 recettes guidées, menus « Ma semaine », listes de courses automatiques, « Mes Créations » (100 recettes maximum) | 60 € par an | Réservé au Thermomix. Plus de 6 millions de clients avaient souscrit un abonnement fin 2025 et un assistant IA ajouté récemment ([t3n](https://t3n.de/news/?p=1774774)) |
| [Bosch Cookit, AI Recipe Converter](https://www.bosch-home.com/ch/fr/shop/machine-de-cuisine-avec-fonction-de-cuisson/cookit-apercu/academy/module-3) | Convertit une recette en ligne (lien) en recette guidée pas à pas, modifiable ensuite | Via l'appli Home Connect | Encore en phase de test ; Bosch demande de vérifier la recette avant de cuisiner |

Leçon : inutile de concurrencer Moulinex sur le catalogue. Cookidoo prouve que des familles paient pour un service fait pour leur appareil, et Bosch montre que la conversion de recettes est la prochaine étape, à condition de faire vérifier le résultat.

## Les vrais problèmes des utilisateurs

Les propriétaires ne manquent pas de recettes. Ils butent sur le temps réel, la quantité de liquide, l'adaptation de leurs propres recettes et la fiabilité de ce qu'ils trouvent. Le forum SAV de Darty consacré au Cookeo en est la meilleure preuve.

| Problème | Ce qu'on observe | Réponse de l'appli |
|---|---|---|
| Heure de fin inconnue | Sur le Cookeo Infinity, le temps affiché ignore le préchauffage avant chaque mode ([Presse-citron, octobre 2025](https://www.presse-citron.net/jai-teste-le-cookeo-infinity-de-moulinex-et-je-suis-devenue-une-vraie-cuistot/)). Une utilisatrice attend 12 minutes pour une soupe ; c'est plus long avec beaucoup d'eau ou des légumes surgelés ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/TEMPS-DE-PRECHAUFFAGE-TRES-LONG/762826/264770)) | Minuteur « Je lance quand ? » qui compte préchauffage et décompression, puis apprend des vrais temps |
| Débordements | Vapeur et sauce partout à la décompression ; réponse validée par Moulinex : cuve trop remplie ou trop de liquide ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/VAPEUR-ET-SAUCE-PARTOUT/4022606/264770)) | Contrôle du remplissage maximum et alerte sur les liquides qui moussent |
| « Pas assez de liquide » | Message d'erreur même en suivant une recette intégrée ; il faut au moins 20 cl ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/QUANTITE-DE-LIQUIDE/2001011/264770)) | Contrôle du liquide minimum avant toute cuisson sous pression |
| Plat qui accroche (erreur 24) | Les aliments qui collent déclenchent l'erreur ; conseil : lier la sauce en fin de cuisson. Un joint mal nettoyé laisse fuir la vapeur ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/ERREUR-24/1091329/264770)) | Aide au dépannage par message d'erreur et rappels d'entretien du joint |
| Peu de liberté | Il faut suivre les étapes à la lettre, et 6 L annoncés donnent environ 4 L utiles ([Neozone](https://www.neozone.org/innovation/les-inconvenients-du-cookeo-que-les-vendeurs-devraient-mentionner-avant-lachat/)) | Conversion de n'importe quelle recette, portions plafonnées à la capacité utile du modèle |
| Courses | Recopier à la main les ingrédients affichés par le Cookeo est jugé peu pratique ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/LES-RECETTES-COOKEO/160387/264770)) | Liste de courses automatique pour chaque recette du carnet |
| Recettes peu fiables | Avis sur l'appli officielle : qualité inégale, étapes floues, fautes ([App Store](https://apps.apple.com/FR/app/id1596445262)) | Recettes marquées « testée » par la famille, avec notes et corrections |
| Allergies | Liste « cuisiner sans » plafonnée à 20 ingrédients dans l'appli officielle ([App Store](https://apps.apple.com/FR/app/id1596445262)) | Profils d'allergies sans limite, alerte sur chaque recette |

## Le concept

L'appli rend n'importe quelle recette faisable au Cookeo, sans erreur cachée, puis aide toute la famille à la planifier et à la réussir. Elle complète l'appli officielle au lieu de la copier.

Promesse en une phrase : « Prenez une recette en photo, elle devient une recette pour votre multicuiseur, vérifiée, avec sa liste de courses. » Le nom doit être original, sans le mot Cookeo (voir les pièges) ; pistes à vérifier : Mijoto, Cocotte Pilote.

| Fonctionnalité | Ce qu'elle fait | Problème réglé | Version |
|---|---|---|---|
| Import universel | Photo, capture d'écran, lien ou texte collé deviennent une recette Cookeo : modes, temps, liquide, étapes | Peu de liberté pour improviser | V1 |
| Vérifications automatiques | Liquide minimum, remplissage maximum du modèle, ingrédients qui débordent, sauce liée en fin de cuisson | Débordements, « pas assez de liquide », erreur 24 | V1 |
| Carnet familial | Recettes, notes perso (« +2 min »), badge « testée », vote de chaque membre | Recettes peu fiables | V1 |
| Portions et courses | Quantités recalculées par le programme, liste groupée par rayon, plafond selon la cuve | Courses, capacité réelle | V1 |
| « Je lance quand ? » | Heure du repas donne l'heure de départ, préchauffage et décompression compris, avec alarme ; apprend des vrais temps | Heure de fin inconnue | V1 |
| Tous les modèles | Choix au démarrage : Cookeo ou Cook4me, 6 L ou Mini, connecté ou non | Parc non connecté | V1 |
| Mode cuisine mains libres | Étapes en grand, lues à voix haute, minuteur par étape | Cuisiner sans toucher l'écran | V2 |
| Desserts et gâteaux | Règles propres (moule, eau, pression) ; signale ce qui n'est pas faisable | Recettes ratées | V2 |
| Allergies et régimes | Profils sans limite d'ingrédients, alerte sur chaque recette | Liste officielle plafonnée à 20 | V2 |
| Menus et « On mange quoi ? » | Semaine planifiée, tirage au sort parmi les plats aimés de tous | Panne d'idées | V2 |
| Aide au dépannage | Messages d'erreur expliqués et entretien du joint, d'après les notices officielles | Erreur 24, fuites de vapeur | V2 |
| Langues | Français, néerlandais, puis anglais pour les marchés Cook4me | Public hors France | V3 |
| Recettes partagées | Bibliothèque de recettes converties et testées par d'autres familles, notées | Recettes dispersées | V3 |
| Batch cooking | Enchaîne plusieurs plats dans le bon ordre | Préparer la semaine en une fois | V3 |

La V1 contient ce qui rend l'appli indispensable dès le premier jour ; le reste arrive quand elle a tenu sa promesse de fiabilité.

## Fonctionnalités en plus

Ces idées viennent de l'écriture et du contrôle du [recueil de 82 recettes vérifiées](https://claude.ai/artifact/VufkY2s4ZkhCjgwWHaqgKV), où chaque règle est sourcée. Elles complètent le tableau du concept sans le répéter.

| Fonctionnalité | Ce qu'elle fait | Problème réglé | Version |
|---|---|---|---|
| Recettes de départ vérifiées | 82 recettes livrées avec l'appli, puis de nouvelles séries produites par l'usine à recettes (temps sourcés, contrôles automatiques), toutes marquées « à tester » jusqu'à leur première réussite | Appli vide le premier jour | V1 |
| Contrôles renforcés | Riz et pâtes avec au moins deux fois leur poids en eau, sel toujours indiqué ou absence expliquée, crème, lait et lait de coco ajoutés après la pression, durée obligatoire pour chaque cuisson | Erreur 24, débordements, plats fades ou trop salés | V1 |
| Mode Mini sûr | Divise la recette par deux sans jamais descendre sous 20 cl de liquide | Message « pas assez de liquide » sur le Mini | V1 |
| Recettes en deux temps | Guide les pauses « avant de refermer » (pot-au-feu, petit salé, saumon vapeur) et rappelle de vérifier l'eau avant de relancer | Légumes en purée, manque de liquide au deuxième passage | V1 |
| Rattraper le plat | Un bouton par souci : sauce trop liquide, viande encore ferme, lentilles dures, avec le mode et les minutes à ajouter | Plat raté au dernier moment | V1 |
| Rappels après cuisson | Vider le récupérateur de condensation, nettoyer le joint et la valve | Eau qui coule derrière l'appareil, fuites de vapeur | V1 |
| Hors connexion, écran allumé | Recettes et minuteurs disponibles sans internet, écran qui ne s'éteint pas pendant la cuisson | Cuisine sans Wi-Fi, mains sales | V1 |
| Temps appris par recette | Après la cuisson : « trop ferme, parfait, trop cuit » ; l'appli propose le bon temps la fois suivante, pour votre appareil et votre moule | Temps publiés très variables (fondant au chocolat : de 14 à 40 min) | V2 |
| Signaler un raté | Trop liquide, erreur 24, trop salé, débordement : correction immédiate, puis la recette est corrigée pour tous | Mêmes erreurs d'une famille à l'autre | V2 |
| Substitutions | Remplace un ingrédient manquant (vin, crème, bouillon) et refait les contrôles | Il manque un ingrédient | V2 |
| Recette dictée | Ajouter une recette en la dictant au téléphone | Saisie fastidieuse | V2 |
| Foyer à taille variable | Portions et courses qui suivent le calendrier : garde alternée, invités | Quantités à recalculer chaque semaine | V2 |
| Restes et congélation | Date de cuisson, étiquettes, réchauffage au Cookeo | Plats oubliés au frigo | V2 |
| Historique et partage | « Déjà cuisiné le… », menus sans répétition, recette envoyée en PDF ou par message | Mêmes plats en boucle, recette à transmettre | V2 |
| Import vidéo | Recette tirée d'une vidéo TikTok, Instagram ou YouTube | Recettes vues sur les réseaux | V3 |
| Valeurs nutritionnelles | Calories et apports par portion, calculés par le programme | Suivi alimentaire | V3 |

À faire en premier : les contrôles renforcés et le mode Mini sûr, parce qu'ils empêchent directement les ratés relevés dans les avis.

## Fiabilité : zéro erreur silencieuse

Aucune IA ne lit ni ne convertit sans jamais se tromper : l'objectif réaliste est qu'aucune erreur ne passe sans être montrée. Bosch, qui convertit déjà des recettes pour son robot, demande lui aussi de vérifier chaque recette avant de cuisiner ([Bosch](https://www.bosch-home.com/ch/fr/shop/machine-de-cuisine-avec-fonction-de-cuisson/cookit-apercu/academy/module-3)).

**Schéma : chaque doute vous est montré avant la cuisson** (contrôle d'une recette importée)

```mermaid
flowchart LR
  A["Photo ou lien<br>capture, texte collé"] --> B["Lecture par l'IA<br>ingrédients, étapes"]
  B --> C["Double lecture<br>écarts signalés"] --> D["Contrôles Cookeo<br>liquide, remplissage"]
  D --> E{"Un doute ?"}
  E -- non --> F["Recette proposée<br>temps prudents"]
  E -- oui --> G["Vous confirmez<br>rien n'est deviné"] --> F
  F --> H["Cuisinée, notée<br>ajustements gardés"] --> I["Badge « testée »<br>seulement si réussie"]
```

Un chiffre illisible, une unité ambiguë ou un écart entre les deux lectures bloque la recette jusqu'à votre confirmation.

Les règles que l'appli applique toujours :

- Un liquide minimum avant toute cuisson sous pression : 20 cl selon les utilisateurs ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/QUANTITE-DE-LIQUIDE/2001011/264770)), à confirmer modèle par modèle dans les notices.
- Jamais plus que la capacité utile, soit 4 L sur un modèle de 6 L ([notice Cookeo](https://www.electrodepot.fr/media/wysiwyg/page/international/notice/pdf/N10020264.pdf)).
- Une alerte pour la crème, le vin et le lait, que la notice cite comme causes de débordement ([notice Cookeo](https://www.electrodepot.fr/media/wysiwyg/page/international/notice/pdf/N10020264.pdf)).
- La sauce liée en fin de cuisson plutôt qu'au début, pour éviter que le plat accroche ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/ERREUR-24/1091329/264770)).
- Des temps de départ prudents, à rallonger si besoin.
- Les portions, les courses et les heures calculées par le programme, jamais par l'IA.

Critère de lancement : 50 recettes réelles converties, dont 10 gâteaux, sans aucune erreur passée inaperçue.

## Les pièges à éviter

Trois risques peuvent faire refuser ou couler l'appli : le nom, les droits sur les recettes et la confidentialité des photos. Ce qui suit n'est pas un avis juridique ; le nom et les mentions sont à faire valider par un juriste.

| Piège | Ce que disent les règles | Ce qu'il faut faire |
|---|---|---|
| Mettre « Cookeo » dans le nom ou l'icône | Apple interdit d'utiliser le nom de produit ou la marque d'un autre dans le nom ou l'icône sans accord, et de bourrer la fiche de marques ([règles App Store 4.1 et 2.3.7](https://developer.apple.com/app-store/review/guidelines/)) | Nom original ; compatibilité « Cookeo et Cook4me » citée seulement dans la description, avec la mention « non affiliée à Moulinex » |
| Reprendre des recettes de livres ou de l'appli officielle | En France, une recette n'est pas protégée en elle-même, mais son texte original, les livres de recettes et les photos peuvent l'être ([réponse ministérielle du 15 septembre 2022](https://www.senat.fr/questions/base/2022/qSEQ220701110.html)) | Recettes importées réservées à l'usage privé de la famille, étapes réécrites, jamais de photos d'autrui publiées |
| Envoyer les photos à une IA | Apple exige d'annoncer clairement tout partage de données personnelles avec une IA tierce et d'obtenir une permission explicite ([règle App Store 5.1.2(i)](https://developer.apple.com/app-store/review/guidelines/)) | Écran de consentement clair, photos supprimées après conversion, politique de confidentialité conforme au RGPD |
| Sous-estimer le coût de l'IA | Chaque conversion appelle un modèle d'IA facturé à l'usage | Quota gratuit limité, conversions illimitées dans l'abonnement, une recette déjà convertie n'est jamais reconvertie |
| Donner un mauvais conseil de sécurité | Trop de liquide ou une cuve trop remplie font déborder à la décompression ([forum Darty](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/VAPEUR-ET-SAUCE-PARTOUT/4022606/264770)) | Vérifications impossibles à désactiver, rappel de suivre la notice de son appareil |

## Modèle économique

Le modèle recommandé est le freemium : l'essentiel gratuit pour se faire adopter, un abonnement Famille pour les conversions illimitées, nettement moins cher que Cookidoo.

| Offre | Contenu | Prix à tester |
|---|---|---|
| Gratuite | Carnet familial, « Je lance quand ? », vérifications automatiques, 3 conversions par mois | 0 € |
| Famille | Conversions illimitées, mode mains libres, menus, allergies, partage entre les téléphones de la famille | 2,99 € par mois ou 24,99 € par an |

Repères de prix : Cookidoo coûte 60 € par an ([Vorwerk](https://www.vorwerk.com/fr/fr/c/vorwerk/aide/cookidoo/faq-cookidoo)) et My Moulinex vend des packs de recettes de 2,49 à 3,49 € ([App Store](https://apps.apple.com/FR/app/id1596445262)).

Ce qui reste par abonné : Apple prélève 15 % sous 1 million de dollars de revenus ([Apple](https://developer.apple.com/app-store/small-business-program/)) et Google Play 15 % sur les abonnements ([MacRumors](https://www.macrumors.com/2021/10/21/google-lowers-play-store-subscription-fee/)). Après TVA française (20 %) et commission, un abonnement à 24,99 € par an laisse environ 17,70 €, dont il faut retirer le coût de l'IA.

## Feuille de route

Quatre étapes, et un seul feu vert décisif : rien ne sort en public tant que 50 recettes réelles ne sont pas passées sans erreur cachée.

**Schéma : la V1 ne sort en public qu'après 50 recettes sans erreur cachée** (feuille de route en quatre étapes, sans échelle de temps)

```mermaid
flowchart LR
  P["Préparer<br>nom original vérifié<br>50 recettes de test<br>avis de familles"] -- "feu vert des familles" --> V1["V1 privée<br>import et contrôles<br>carnet, courses<br>« Je lance quand ? »<br>appli web sur mobile"]
  V1 -- "lancement public :<br>50 recettes sans erreur cachée" --> V2["V2 publique<br>stores et abonnement<br>mains libres<br>desserts, allergies<br>menus, dépannage"]
  V2 --> V3["V3 internationale<br>néerlandais, anglais<br>recettes partagées<br>batch cooking"]
```

La V1 démarre comme appli web installée sur le téléphone et testée en famille ; les stores et l'abonnement arrivent avec la V2.

Prochaines étapes :

- Faire réagir 5 à 10 familles équipées d'un Cookeo au concept
- Choisir un nom original et vérifier qu'il est libre (EUIPO, INPI, App Store)
- Réunir le banc d'essai : 50 recettes réelles (photos, captures, liens), dont 10 gâteaux
- Faire valider le nom et la mention « compatible Cookeo et Cook4me » par un juriste
- Construire la V1 et la passer sur le banc d'essai

## Sources

Pages consultées en décembre 2026.

- [Groupe SEB, Cookeo Connect, entrez dans un nouveau monde](https://www.groupeseb.com/fr/webzine/cookeo-connect-entrez-dans-un-nouveau-monde)
- [Échantillons Club, un million de Cookeo vendus (2017)](https://www.echantillonsclub.com/94230-jeu-moulinex-robots-cookeo-gagner.html)
- [Groupe SEB, ventes du 1er trimestre 2023](https://www.businesswire.com/news/home/20230427005723/en)
- [Groupe SEB, résultats 2025](https://www.nasdaq.com/press-release/result-down-2025-launch-plan-return-our-profitable-growth-trajectory-2026-02-25)
- [Tefal Irlande, accessoire compatible Cookeo/Cook4me 6L](https://www.tefal.ie/accessories-store//a/7211419164)
- [Tefal Royaume-Uni, Cook4me Touch](https://www.tefal.co.uk/p/7211004330)
- [Journal du Geek, test du Cookeo Simplicity (1er décembre 2026)](https://www.journaldugeek.com/test/test-du-moulinex-cookeo-simplicity-le-multicuiseur-qui-porte-tres-bien-son-nom/)
- [App Store France, My Moulinex](https://apps.apple.com/FR/app/id1596445262)
- [Forum SAV Darty, conseil sur le Cookeo Connect](https://sav.darty.com/forum/MOULINEX/COOKEO-CONNECT-CE703800/RECOMMANDATION/3514414/359737)
- [Forum SAV Darty, temps de préchauffage très long](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/TEMPS-DE-PRECHAUFFAGE-TRES-LONG/762826/264770)
- [Forum SAV Darty, vapeur et sauce partout](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/VAPEUR-ET-SAUCE-PARTOUT/4022606/264770)
- [Forum SAV Darty, erreur 24](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/ERREUR-24/1091329/264770)
- [Forum SAV Darty, quantité de liquide](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/QUANTITE-DE-LIQUIDE/2001011/264770)
- [Forum SAV Darty, listes de courses des recettes](https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/LES-RECETTES-COOKEO/160387/264770)
- [Presse-citron, test du Cookeo Infinity (20 octobre 2025)](https://www.presse-citron.net/jai-teste-le-cookeo-infinity-de-moulinex-et-je-suis-devenue-une-vraie-cuistot/)
- [Neozone, les inconvénients du Cookeo](https://www.neozone.org/innovation/les-inconvenients-du-cookeo-que-les-vendeurs-devraient-mentionner-avant-lachat/)
- [Notice du Cookeo série EPC25-A](https://www.electrodepot.fr/media/wysiwyg/page/international/notice/pdf/N10020264.pdf)
- [Vorwerk, questions fréquentes sur Cookidoo](https://www.vorwerk.com/fr/fr/c/vorwerk/aide/cookidoo/faq-cookidoo)
- [t3n, abonnements Cookidoo](https://t3n.de/news/?p=1774774)
- [Bosch, AI Recipe Converter du Cookit](https://www.bosch-home.com/ch/fr/shop/machine-de-cuisine-avec-fonction-de-cuisson/cookit-apercu/academy/module-3)
- [Apple, règles de validation de l'App Store](https://developer.apple.com/app-store/review/guidelines/)
- [Apple, App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/)
- [MacRumors, Google Play à 15 % sur les abonnements (21 octobre 2021)](https://www.macrumors.com/2021/10/21/google-lowers-play-store-subscription-fee/)
- [Sénat, réponse ministérielle sur la protection des recettes (15 septembre 2022)](https://www.senat.fr/questions/base/2022/qSEQ220701110.html)
