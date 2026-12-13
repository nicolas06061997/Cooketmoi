# Appli Cookeo : mémoire du projet

Ce fichier est lu au début de chaque session Claude Code. Il résume tout ce qui a été décidé dans la conversation d'origine avec Claude (terminée le 5 décembre 2026). Le détail est dans `docs/` : lis-le quand une question le demande, pas à chaque fois.

## Comment me parler

- En français, en me tutoyant. Je suis belge.
- J'écris souvent en dictée vocale : devine ce que je veux dire, sans relever les fautes.
- Je ne suis pas développeur : explique simplement, réponses courtes, une question à la fois.
- Fais toujours tes recherches avant de répondre (surtout sur un sujet technique ou pratique) au lieu de dire n'importe quoi, et donne tes sources.
- Quand je pose une question, réponds-y : ne lance pas un gros chantier sans mon feu vert.

## Le projet

Une appli très professionnelle, indispensable pour toutes les familles du monde qui ont un Cookeo (Moulinex) ou son jumeau, le Tefal Cook4me. Point de départ : ma femme a reçu un Cookeo.

Promesse : « Prenez une recette en photo, elle devient une recette pour votre multicuiseur, vérifiée, avec sa liste de courses. »

- **Convertir** : photo, capture d'écran, lien ou texte collé → recette Cookeo (modes, temps, liquide, étapes) et liste de courses, avec vérifications automatiques.
- **Organiser** : carnet familial (notes perso comme « +2 min », votes de chacun, badge « testée »), portions et courses recalculées par le programme.
- **Réussir** : « Je lance quand ? » (heure de départ calculée depuis l'heure du repas, préchauffage et décompression compris, alarme), mode mains libres, dépannage.
- **Recettes de départ** : une bibliothèque de recettes originales vérifiées, livrée avec l'appli (dossier `recettes/`).
- **Tous les modèles** : Cookeo ou Cook4me, 6 L ou Mini 3 L, connecté ou non. L'appli ne dépend jamais d'une connexion à l'appareil.
  - Au premier lancement, l'appli demande « Quel Cookeo as-tu ? » (liste de tous les modèles, groupés par cuve) et adapte quantités et contrôles. 6 L (Cookeo, Cookeo+, Wi-Fi, Touch, Touch Pro, Cook4me) : 4 L utiles. 3 L (Cookeo+ Mini, Touch Mini) : 2 L utiles, pas d'Extra Crisp. Infinity : cuve 6,5 L, 4,3 L utiles (notice officielle lue le 8 décembre 2026).
- Ma femme a un **Cookeo Infinity** : c'est l'appareil des premiers essais. Référence : **CE9828F0** (noir, 20 modes, avec pale de mélange, connecté). Notice lue : 25 cl de liquide minimum, 4,3 L utiles (voir plus bas).

### Exigence n°1 : zéro erreur silencieuse

Je veux « zéro erreur ». Aucune IA ne peut le garantir, donc la règle est : aucune erreur ne passe sans être montrée.

- Chiffre illisible, unité ambiguë ou écart entre deux lectures : la recette est bloquée jusqu'à confirmation. On ne devine jamais.
- Portions, courses, heures et contrôles sont calculés par le programme, jamais par l'IA.
- Une recette reste « à tester » tant qu'une famille ne l'a pas réussie pour de vrai.
- Les vérifications ne peuvent pas être désactivées.

## Où on en est (5 décembre 2026)

- Nom de travail choisi le 8 décembre 2026 : **Cooketmoi** (provisoire, pour la V1 privée). Trop proche de « Cookeo » pour un usage public : vérifier TMview et l'OBPI et le faire valider par un juriste avant toute sortie publique.
- CookAdapt : je ne veux pas l'installer ni la tester. Ne plus le proposer ; la qualité sera vérifiée par notre banc d'essai de 50 recettes.

- L'appli V1 existe (dossier `app/`, en ligne sur https://nicolas06061997.github.io/Cooketmoi/app/).
- 82 recettes originales : série 1 (23, écrites à la main) et série 2 (59, produites par l'« usine à recettes »). Toutes passent le vérificateur, toutes « à tester ».
- Dernière question restée en suspens : « Je lance la série 3 ? » (voir `docs/04-suite.md`).

## Règles pour les recettes (non négociables)

1. Ne jamais copier les recettes, textes ou photos d'autres sites, livres ou applis. En Europe, celui qui a constitué une base de données peut interdire qu'on en extraie ou réutilise une partie substantielle (directive 96/9/CE, loi belge du 31 août 1998), et les textes et photos sont protégés. On écrit nos propres versions à partir de temps recoupés. Ce n'est pas un avis juridique : à faire confirmer par un juriste.
2. Au moins 2 sources fiables pour chaque temps de cuisson, sinon le plat n'entre pas. Déjà écartés faute de sources sûres : moules, chicons braisés, choux de Bruxelles, poires au vin, flan coco, clafoutis, chou-fleur en accompagnement (temps contradictoires), haricots verts, petits pois, betteraves.
3. Lire les avis et les plaintes des utilisateurs, et corriger la recette en conséquence.
4. Toute nouvelle recette a le statut « à tester ».
5. Avant de livrer : `python3 verifier.py` doit afficher `TOUT EST CONFORME`, sans erreur ni alerte.

### Faits Cookeo appliqués par le vérificateur (`recettes/moteur.py`)

- Cuve de 6 L = 4 L utiles (notice). Mini 3 L = 2 L utiles.
- Liquide avant pression ou vapeur : au moins 20 cl d'après le forum SAV de Darty (à confirmer dans les notices). On exige 25 cl : erreur sous 200 ml, alerte sous 250 ml. Mode Mini : moitié des quantités, jamais sous 20 cl de liquide.
- Riz, pâtes et lentilles absorbent l'eau : liquide d'au moins 2 fois leur poids (erreur sous 1,5 fois).
- Volume total au plus 4 L, alerte au-delà de 90 %.
- Riz, légumineuses, graines (mot-clé ou champ `gonfle`) présents sous pression : volume au plus 2 L (moitié de la cuve), alerte au-delà de 90 %.
- Crème, vin et lait font déborder (notice) : crème, lait, lait de coco et jaunes d'œufs toujours après la pression. Le lait ne passe jamais sous pression (riz au lait réécrit pour ça).
- Erreur 24 : plat qui accroche ou manque de liquide. Sauce liée en fin de cuisson.
- Pâtes en une cuve : tomates posées sur le dessus, sans remuer. Lentilles salées à la fin. Petit salé dessalé d'abord.
- Chaque étape sous pression ou vapeur a une durée. Le sel est indiqué, ou son absence est justifiée (`sel_justifie`).
- Ouvrir seulement quand plus aucune vapeur ne sort de la valve. Moule de 18 cm maximum dans le panier vapeur. Intensité « douce » pour le poisson sur certains modèles.
- Le préchauffage varie beaucoup (12 min pour une soupe chez une utilisatrice) : jamais de durée fixe.

### Notice officielle du Cookeo Infinity (lue le 8 décembre 2026)

Notice 1520018651 (séries EPC26/EPC27, liée à la page du CE9828F0 sur moulinex.be) et consignes de sécurité 1520018235, sur dam.groupeseb.com (autorisé dans l'environnement « Cooketmoi ») :
- Capacité 6,5 L, **capacité utile 4,3 L**. Pression basse 40 kPa (109 °C), haute 80 kPa (116 °C).
- **Minimum 25 cl de liquide pour toute cuisson sous pression.**
- Ne jamais dépasser le repère MAX. Crème, vin et lait peuvent déborder : respecter la quantité de la recette.
- **Pas plus de la moitié de la cuve pour les aliments qui gonflent (riz, légumineuses, légumes déshydratés).** Même règle pour le Cookeo+ (consignes 1520015963, FAQ moulinex.be : « la moitié de sa capacité maximale »). Contrôlé par `moteur.py` depuis le 8 décembre 2026, au plus strict : moitié de la capacité utile (2 L sur un 6 L), pâtes non comprises (règle à part dans la notice). Petit salé aux lentilles et riz blanc réduits pour passer.
- Pâtes : respecter scrupuleusement les quantités (risque d'émulsion et de brûlure).
- Aliments épais (pois chiches, rhubarbe, compotes) : secouer doucement l'appareil avant d'ouvrir.

## Fichiers

```
CLAUDE.md                          ce fichier
LISEZMOI.md                        comment ouvrir le projet dans Claude Code
docs/01-historique-conversation.md toute la conversation d'origine, mes messages mot pour mot
docs/02-dossier-appli.md           étude et concept : marché, concurrents, problèmes des utilisateurs,
                                   fonctionnalités V1 à V3, fiabilité, pièges, prix, feuille de route
docs/03-recueil-recettes.md        le recueil : méthode, erreurs signalées, 23 recettes détaillées,
                                   série 2, référentiel des temps, sources
docs/04-suite.md                   prochaines étapes détaillées
docs/prompt-autre-ia.txt           prompt proposé par une autre IA (analysé dans l'historique, partie 7)
recettes/moteur.py                 vérificateur, export markdown et JSON
recettes/donnees.py                série 1 (23 recettes) et dictionnaire des sources S
recettes/usine.py                  usine à recettes : référentiel REF des temps sourcés, constructeurs, sources S2
recettes/serie2.py                 série 2 (59 recettes)
recettes/verifier.py               lance les contrôles, écrit sortie_*.md et recettes_cookeo.json
recettes/sorties_serie2.py         tableaux de la série 2 pour le recueil
recettes/recettes_cookeo.json      les 82 recettes en données, prêtes pour l'appli
recettes/recueil/                  page de consultation avec recherche (index.html + recettes.json)
```

Format d'une recette dans le JSON : `id`, `nom`, `categorie`, `serie`, `resume`, `portions`, `modele_reference`, `preparation_min`, `pression_min`, `vapeur_min`, `statut` (`a_tester`), `ingredients` (`qte`, `unite`, `nom`, `t`, `g`, `ml`, `quand` = `debut`, `milieu` ou `fin`, `type`, `mousse`, `absorbe`, `gonfle`), `etapes` (`mode`, `texte`, `duree_min`), `vigilance`, `controles`, `sources`.

## Commandes

Python 3 standard, rien à installer.

```
cd recettes
python3 verifier.py                              # contrôle tout, régénère sortie_*.md et recettes_cookeo.json
python3 sorties_serie2.py                        # régénère les tableaux de la série 2
cp recettes_cookeo.json recueil/recettes.json    # met à jour la page
```

Pour voir la page : `cd recettes/recueil && python3 -m http.server`, puis ouvrir http://localhost:8000. Elle charge `recettes.json`, ce qui ne marche pas en ouvrant le fichier directement.

## Ajouter une série de recettes

1. Pour chaque plat : temps Cookeo dans au moins 2 sources fiables, et lecture des plaintes.
2. Ajouter les nouvelles sources dans un dictionnaire (comme `S2` dans `usine.py`) et, si besoin, une ligne dans `REF`.
3. Écrire `serie3.py` avec les constructeurs de `usine.py` (`mijote`, `onepot`, `risotto`, `soupe`, `libre`), puis l'importer dans `verifier.py`. Attention : `ajouter()` met `serie = 2` en dur, il faut la généraliser.
4. Lancer `python3 verifier.py` jusqu'à `TOUT EST CONFORME`, puis copier le JSON dans `recueil/`.

## L'appli (dossier `app/`, V1 commencée le 8 décembre 2026)

Appli web installable et hors connexion, sans dépendance ni étape de construction : `index.html`, `app.css`, `app.js` (écrans), `controles.js` (modèles, portions, contrôles : port de `moteur.py`), `sw.js` (hors connexion, changer `VERSION` à chaque mise à jour), `manifest.webmanifest`, icônes.
- Après toute modification des recettes : `cp recettes/recettes_cookeo.json app/recettes.json`, puis `cd app && node test_controles.js` doit afficher `TOUT EST CONFORME`.
- Pour l'essayer : `cd app && python3 -m http.server`, puis http://localhost:8000.
- Écrans : choix du modèle au premier lancement, accueil (recherche, catégories), fiche recette, mode cuisine (étape par étape, minuteur, écran allumé), « réussie ? » après la cuisson, carnet, convertir, « Recette convertie ! » (écran vert), courses, réglages (sauvegarde du carnet). Barre du bas (5 onglets) : Accueil, Carnet, Convertir (au centre, en grand), Courses, Réglages.
- Look « Cook & Moi » v2.0 (demande du 13 décembre 2026, d'après son dossier de refonte UI/UX et sa maquette) : crème farine #F7F4EE, terracotta #C85A32 (actions), romarin #4A6653 (validé), safran #D99B38 (alertes, favoris, minuteur), thème sombre « Fonte » #161513 au choix dans les réglages, mode cuisine toujours sombre. Polices Fraunces (titres) et Inter (textes), livrées dans `app/polices/` (licence SIL OFL, gratuites, hors connexion). Pas de photos de plats (jamais copiées) : illustration par catégorie. Pas de notes en étoiles ni de badge « Vérifiée » : « Contrôles OK » + « À tester » / « Réussie », pour rester honnête. Logo : toque sur un livre, texte « Cook & Moi » ; le nom de travail reste Cooketmoi.
- Fiche recette : étoile favori en haut, cases « j'ai déjà » sur les ingrédients (non ajoutés aux courses), « Lancer le mode Cuisine ». Mode cuisine : barre d'étapes, grand texte, minuteur rond (Lancer, Pause, Reprendre, Remettre). Carnet : onglets Mes recettes / Favoris / Réussies en vignettes. Réglages : thème, nombre de personnes par défaut (Auto, 2, 4, 6 ; jamais plus que la cuve n'accepte).
- Fiche recette (demande du 9 décembre 2026, pour toutes les recettes) : points de vigilance tout en haut, puis « Les modes, dans l'ordre » (calculé depuis les étapes : mode, durée, couvercle ouvert ou fermé, montée en pression, décompression, étape concernée), puis portions, contrôles, ingrédients, étapes.
- Convertisseur (`convertir.js`, sans IA, tout sur le téléphone) : photo ou capture lue sur le téléphone par Tesseract (`app/ocr/`, chargé à la première photo, licence Apache 2.0), deux lectures (image d'origine et noir et blanc) comparées : un écart bloque la ligne ; ou texte collé. Plusieurs captures d'un coup ou « Ajouter la suite » (lignes en double au raccord supprimées), captures longues découpées en bandes, ingrédients en grille (quantité au-dessus du nom) ou alignés à droite recollés d'après la position des mots (`Convertir.grille`), quantité et nom sur deux lignes recollés (retour de ma femme du 9 décembre 2026). Chaque ligne d'ingrédient est lue ; tout nombre non expliqué, unité vague (verre, bol, boîte sans poids), quantité absente ou chiffre douteux bloque. Le type de plat donne le temps, pris uniquement dans `references.js` (généré par `cd recettes && python3 exporter_references.py` depuis `REF`), au moins 2 sources : 28 types de plats (13 décembre 2026) : mijotés (bœuf, porc, agneau, veau, lapin, poulet, dinde), viande hachée (chili), pâtes, risotto, riz nature égoutté, lentilles vertes et corail, poisson sur sauce, vapeur (poisson, saumon, pommes de terre, brocoli), purée, carottes, ratatouille, compote, gâteau en moule de 18 cm (pâte limitée à 800 g, contrôlé), fondant, moelleux et crèmes en ramequins. Les familles hors mijotés viennent des recettes de la bibliothèque (chacune au moins 2 sources, `exporter_references.py`). Le titre de la recette passe avant les ingrédients pour choisir le type. Pas encore pris en charge (pas de sources sûres) : riz au lait, poulet entier, œufs durs ; « Autre chose » explique quoi faire. Pièces sans poids : poids moyen Aprifel (orange 200 g, oignon 150 g…, relevés le 13 décembre 2026) ; sinon boutons Petit / Moyen / Gros. Nombre de personnes absent : carte rouge avec boutons 2/4/6/8. Liquide recalculé pour pâtes (2,15 × poids) et risotto (3 ×), 25 cl minimum, crème, lait et fromage après la pression ; chaque changement est listé. Recettes recopiées à la main (retour du 13 décembre 2026, recette de sa maman) : « 200 sucre » sans unité → boutons 200 g / 200 ml ; « huile ou beurre » → bouton par choix ; lignes de gestes (« Fouetter 3 min », « Four 180… ») rangées dans les étapes ; nombre seul en fin de ligne recollé à la ligne suivante ; deux ingrédients séparés par une virgule coupés (jamais une virgule de nombre comme 1,2 kg) ; farine + levure + œufs = gâteau (sauf crêpes, gaufres, tartes, pain…). Case « J'ai comparé chaque ligne » obligatoire. Une recette déjà convertie n'est jamais reconvertie (même texte → même id).
- Cookeo Infinity choisi : chaque étape affiche menu, mode (RISSOLAGE, PRESSION, VAPEUR, MAINTIEN AU CHAUD), intensité, couvercle et pale, d'après la notice 1520018651 (p. 11 à 15) : pale activable en PRESSION, RISSOLAGE, MIJOTAGE, RISOTTO, CONFITURE, ACTIFRY ; pas en VAPEUR. Intensité PRESSION : Basse pour poisson, Haute pour viande et légumineuses ; la notice ne dit rien pour pâtes, riz et desserts, donc l'appli renvoie au réglage proposé par l'écran au lieu de deviner. Pale arrêtée sous pression quand des tomates sont posées dessus (erreur 24). Les avis de blogs sur la pale (seuils de 200 à 300 g de viande) ne sont pas fiables : non utilisés.
- Carnet (localStorage `cooketmoi.carnet`) : recettes converties, favoris, notes, membres et votes 👍/👎, badge « testée » seulement si réussie, « On mange quoi ce soir ? » (plats aimés, aucun 👎). Courses (`courses.js`) : quantités additionnées par le programme, rangées par rayon, eau non comptée, cocher, partager.
- Tests : `cd app && node test_controles.js && node test_convertir.js` doivent afficher deux fois `TOUT EST CONFORME`.
- Quantités recalculées par le programme dans le texte des ingrédients (durées et tailles intactes). Jamais moins de 25 cl de liquide : l'eau manquante est ajoutée et affichée.
- Quantités intelligentes (`Controles.ajuster`, demande du 9 décembre 2026) : boîtes, pots, cuisses, pavés restent entiers, une unité de plus dès qu'il manque un quart (1 boîte pour 4 → 2 pour 5) ; légumes et œufs au plus proche ; herbes et pincées vers le bas ; verres et briques par demi ; pâtes et riz vers le bas. Contrôles et courses utilisent le même facteur que l'écran.
- « Préparer les ingrédients » (`decoupe.js`, demande du 9 décembre 2026, toutes les recettes) : pour chaque ingrédient, nettoyage puis découpe et taille. La taille écrite dans la recette est reprise ; sinon taille courante marquée « taille conseillée ». Affiché dans la fiche avant les étapes et au début du mode cuisine.

## Construire l'appli

- Feuille de route : préparer (nom original, 50 vraies recettes de test dont 10 gâteaux, avis de 5 à 10 familles) → V1 privée (appli web installée sur le téléphone, testée en famille) → V2 publique (stores, abonnement) → V3 internationale. Rien ne sort en public avant 50 recettes réelles converties sans erreur cachée.
- V1 : import universel avec vérifications, carnet familial, portions et courses, « Je lance quand ? », tous les modèles, plus contrôles renforcés, mode Mini sûr, recettes en deux temps, « rattraper le plat », rappels d'entretien après cuisson, hors connexion avec écran allumé. En premier : les contrôles renforcés et le mode Mini sûr. Liste complète V1 à V3 dans `docs/02-dossier-appli.md`.
- Avant de coder : tester CookAdapt, le concurrent le plus proche, sur 5 vraies recettes. S'il rate les pièges du Cookeo (liquide, débordement, capacité), l'appli a sa raison d'être.
- Ne pas refaire ce qui existe : catalogue, menus et courses de l'appli officielle My Moulinex ; calcul pour un seul ingrédient (le menu « Ingrédients » de certains Cookeo le fait déjà).
- Contraintes techniques déjà repérées :
  - Tailwind par CDN est fait pour développer, pas pour une vraie appli, et demande internet : incompatible avec le hors connexion.
  - Appli installable (PWA) : au moins une page, un service worker dans son propre fichier, un manifeste et des icônes. Fonctionne sur GitHub Pages.
  - Sur iPhone, une appli web installée coupe le son quand on la quitte ou que l'écran se verrouille : les minuteurs ne sonnent qu'écran allumé.
  - Clé d'IA : jamais dans la page (elle serait volée), passer par un petit serveur. Une recette déjà convertie n'est jamais reconvertie (coût de l'IA).
  - Codes d'erreur du Cookeo : uniquement d'après des sources officielles.
- Pièges : pas de « Cookeo » dans le nom ni dans l'icône (règles App Store 4.1 et 2.3.7) ; pistes de noms à vérifier : Mijoto, Cocotte Pilote ; « compatible Cookeo et Cook4me, non affiliée à Moulinex » seulement dans la description. Consentement explicite avant d'envoyer une photo à une IA (règle 5.1.2(i)), photos supprimées après conversion, RGPD. Recettes importées réservées à l'usage privé de la famille.
- Modèle économique : gratuit (carnet, minuteur, vérifications, 3 conversions par mois) et abonnement Famille à 2,99 € par mois ou 24,99 € par an.

## Liens d'origine (privés : moi seul peux les ouvrir, sur claude.ai)

Leur contenu est recopié dans `docs/`.

- Recueil : https://claude.ai/artifact/VufkY2s4ZkhCjgwWHaqgKV
- Dossier : https://claude.ai/artifact/NVWH8cGT7oXeEsa7C1T5uK
- Page de recherche des recettes : https://claude.ai/artifact/EfGYrmzgG4YdfnjFvXmfmx
