# Historique de la conversation d'origine

Conversation « Idées d'application Cookeo » avec Claude, dans l'appli Claude, terminée le 5 décembre 2026.

- Tes messages sont recopiés mot pour mot, dictée vocale comprise.
- Les réponses de Claude sont recopiées sans les appels d'outils (recherches web, lectures de pages, etc.).
- Les longs documents produits pendant la conversation sont dans les autres fichiers de `docs/` et dans `recettes/`.

## 1. L'idée de départ

**Toi :** Ma femme a récemment reçu un cookeo et j'aimerais faire une application a propo de sa mais j'ai pas d'idée

**Claude :** Pas la peine de refaire ce qui existe déjà : les menus de la semaine avec liste de courses et la recherche de recettes selon le contenu du frigo sont déjà dans l'appli officielle My Moulinex. Voici 3 idées pour des choses qu'elle ne fait pas :

1. **« Je lance quand ? »** : tu choisis le plat et l'heure du repas. L'appli te dit quand démarrer le Cookeo, en comptant la montée en pression et la décompression, puis elle sonne au bon moment. Ça règle un vrai défaut : un test du Cookeo Infinity regrette que les durées affichées oublient le préchauffage à chaque changement de mode.

2. **Convertisseur « recette de grand-mère → Cookeo »** : tu tapes un plat classique (carbonnades, blanquette…) et l'appli te propose le mode de cuisson et un temps de départ. Pour te donner un repère, une recette classique prend en général au moins deux fois moins de temps au Cookeo. Le manque de liberté pour improviser fait d'ailleurs partie des défauts qu'on reproche au Cookeo.

3. **« Les hits de la maison »** : un carnet de recettes pour la famille. Chacun donne sa note aux plats testés, et ta femme y garde ses réglages (« +2 min la prochaine fois »). Les portions passent de 4 à 5 en un clic, et un bouton « On mange quoi ce soir ? » tire au sort parmi les plats que tout le monde aime.

À mon avis, la 1 est la plus rapide à faire et la plus originale, et la 3 ferait le plus « cadeau » pour ta femme. Laquelle te tente ? Je peux te la construire.

## 2. Mélanger les trois idées

**Toi :** Et pourquoi pas un mélange des trois

**Claude :** Je regroupe les trois idées dans une seule appli. Avant de la construire, je vérifie de vrais temps de cuisson Cookeo pour que le convertisseur et le minuteur soient fiables.

**Toi :** Non non mais elle a construit pas maintenant c'est juste une question

**Claude :** D'accord, je ne construis rien. Et oui, mélanger les trois, c'est même la meilleure option, parce qu'elles tournent toutes autour de la même chose : vos recettes.

- **Le carnet** serait le cœur de l'appli : les recettes, les votes de la famille, les notes et les portions.
- **Le minuteur** deviendrait un bouton « Je lance quand ? » sur chaque recette, qui reprend ses temps de cuisson.
- **Le convertisseur** servirait à remplir le carnet : une recette classique convertie y est enregistrée directement.

En vérifiant les temps de cuisson, j'ai trouvé deux choses qui changent un peu le plan :

- Si son modèle a le menu « Ingrédients », l'appareil fait déjà le travail pour un ingrédient seul : on choisit le type et la quantité, et il règle tout seul l'eau et le temps sous pression. Le convertisseur devrait donc viser les plats complets (carbonnades, blanquette…), pas « combien de temps pour des pommes de terre ».
- Le préchauffage varie beaucoup. Sur le forum SAV de Darty, une utilisatrice raconte 12 minutes d'attente pour une soupe, et on lui explique que la durée grimpe avec la quantité d'eau. Le minuteur devrait donc tenir compte de la quantité, et même apprendre des vrais temps que ta femme note.

Le seul inconvénient, c'est que ça fait une plus grosse appli. Le jour où tu veux t'y mettre, je commencerais par le carnet, puis le minuteur, puis le convertisseur.

## 3. Un résumé à envoyer à ta femme

**Toi :** Fais-moi un petit résumé de l'application pour envoyer à ma femme pour voir si ça pourrait lui plaire ou pas d'avoir ça

**Claude :** (message proposé, à envoyer tel quel)

> Coucou 😊 J'ai une idée d'appli pour ton Cookeo, dis-moi si ça te plairait :
>
> 📖 Notre carnet de recettes : tu y gardes les plats que tu fais au Cookeo, avec tes réglages et tes petites notes (genre « +2 min la prochaine fois »). Toute la famille note les plats 👍/👎, les portions passent de 4 à 5 en un clic, et un bouton « On mange quoi ce soir ? » tire au sort parmi les plats que tout le monde aime.
>
> ⏰ « Je lance quand ? » : tu dis à quelle heure on mange, l'appli te dit quand démarrer le Cookeo (en comptant le préchauffage) et sonne au bon moment.
>
> 🔄 Recette classique → Cookeo : tu tapes un plat de tous les jours (carbonnades, blanquette…), elle te propose le mode et le temps de cuisson, puis l'ajoute au carnet.
>
> Ce ne serait pas encore un catalogue de recettes (l'appli Moulinex fait déjà ça), mais un outil rien que pour nous.
>
> Ça te tenterait ? Tu changerais ou ajouterais quoi ?

Tu peux l'envoyer tel quel. Ce qu'elle répondra à la dernière question te dira par quoi commencer, ou ce qu'il faut changer.

## 4. Photo d'une recette → recette Cookeo, zéro erreur

**Toi :** Ou alors prends ton photo une recette et que l'application la transforme en recette cookeo avec tous les ingrédients qu'il faut acheter et comment tout préparer et pareil pour gâteau et cetera et je veux un truc professionnel pas un truc ou ce que il se peut qu'il y ait des erreurs je veux zéro erreur dans les recettes que l'application va créer à partir des photos ou des screenshot que je lui ai donné

**Claude :** Oui, c'est faisable, et ce serait la meilleure version du convertisseur. Mais je préfère être franc : personne ne peut honnêtement te garantir zéro erreur, même pas moi.

- **La lecture** : une IA, moi compris, peut mal lire un chiffre flou ou une écriture à la main, ou confondre cuillère à soupe et cuillère à café.
- **La conversion** : même un site spécialisé prévient qu'adapter une recette au Cookeo ne réussit pas toujours du premier coup. Pour les gâteaux, c'est encore plus délicat : ils cuisent souvent dans un moule posé au-dessus de l'eau, sous pression, donc certaines recettes ne s'y prêtent pas.

Ce qu'on peut viser, c'est **zéro erreur silencieuse** : l'appli ne cache jamais un doute.

- La photo reste à côté de la recette lue, et chaque point douteux est surligné, à confirmer d'un clic.
- Si un chiffre est illisible, l'appli demande au lieu d'inventer. Si une recette ne convient pas au Cookeo, elle le dit.
- Les portions (4 ou 5) et la liste de courses sont calculées par le programme, pas par l'IA. Là, ton « zéro erreur », on peut le tenir.
- Des vérifications automatiques : elle contrôle qu'il y a au moins 200 ml de liquide avant toute cuisson sous pression, et elle prévient quand il y a de la crème, du vin ou du lait, que la notice cite comme causes possibles de débordement.
- Une recette n'est marquée « testée ✅ » qu'une fois réussie pour de vrai.

Une appli pro, ce n'est pas une IA qui ne se trompe jamais. C'est une appli qui te montre chaque doute au lieu de le cacher.

## 5. Une appli très professionnelle : la recherche approfondie

**Toi :** Jérôme j'aimerais vraiment une application vraiment mais vraiment très très très très professionnel vraiment un truc qui pourrait être vraiment à 100 % utile à toutes les familles du monde qui ont un cookeo plein d'autres idées un truc qui pourrait vraiment être bien gris pour tous ceux qui ont un cookeo  une application qui serait indispensable pour eux fais une recherche ultra ultra approfondie

**Claude :** Je lance une recherche approfondie : le marché du Cookeo, ce que disent les utilisateurs, les applis qui existent déjà et ce que font les concurrents. Je t'en ferai un dossier complet avec le concept de l'appli.

Le dossier est prêt. Commence par « En bref », puis modifie le texte ou ajoute tes commentaires directement dedans.

*Résultat : le dossier « L'appli indispensable pour les familles avec un Cookeo : étude et concept », recopié dans `docs/02-dossier-appli.md`.*

## 6. Le résumé de l'appli à faire

**Toi :** Bah fais-moi un résumé de l'application que je devrais faire alors

**Claude :** En une phrase : une appli qui transforme n'importe quelle recette en recette Cookeo vérifiée, puis aide toute la famille à la planifier et à la réussir. Elle marche avec tous les modèles, connectés ou non, et aussi avec le Tefal Cook4me, qui est le même appareil sous un autre nom.

**Ce que fait la première version :**

- **Convertir** : tu prends en photo une recette, une capture d'écran ou un lien. L'appli en fait une recette Cookeo, avec le mode, le temps, le liquide et les étapes, ainsi que la liste de courses.
- **Vérifier** : elle contrôle toute seule le liquide minimum, le remplissage de la cuve et les ingrédients qui font déborder. Si un chiffre est douteux, elle te demande au lieu de deviner.
- **Organiser** : un carnet de recettes pour la famille, avec tes notes, les votes de chacun et un badge « testée » une fois le plat réussi. Les portions et la liste de courses se recalculent en un clic.
- **Réussir** : « Je lance quand ? » te donne l'heure de démarrage, préchauffage compris, et sonne au bon moment.

**Plus tard :** un mode mains libres où l'appli lit les étapes à voix haute, les desserts, les allergies, les menus, l'aide en cas d'erreur, puis d'autres langues.

**Le modèle :** gratuit pour l'essentiel, avec 3 conversions par mois. Un abonnement Famille à environ 2,99 € par mois débloque les conversions illimitées.

**Deux règles à respecter :**

- Pas le mot « Cookeo » dans le nom de l'appli : les stores le refusent sans l'accord de la marque. Pistes de noms : Mijoto, Cocotte Pilote.
- Aucune IA ne garantit zéro erreur. Ta promesse, c'est qu'aucune erreur ne passe sans t'être montrée.

**Par quoi commencer :** réunir 50 vraies recettes pour tester l'appli, dont 10 gâteaux, puis construire la première version pour le téléphone.

## 7. Le prompt proposé par une autre IA

**Toi :** Et voilà ce que j'ai mis me propose c'est dis-moi ce que tu en penses c'est que c'est vrai il faudrait mettre et ce que ça sert à rien de mettre s'il te plaît on vaut pas la peine

*(fichier joint : le prompt, recopié dans `docs/prompt-autre-ia.txt`)*

**Claude :** C'est une bonne base, mais ce prompt mélange de vraies bonnes idées, des chiffres inventés et des promesses impossibles. Tel quel, il pousserait l'IA à inventer des données pour tout remplir, donc l'inverse de ton « zéro erreur ».

**✅ Juste et utile, à garder**

- Tes chiffres de cuve sont bons : 2 L utiles sur le Mini 3 L, environ 4 L sur le 6 L. La jauge de remplissage est une très bonne idée.
- Le minimum de 200 ml de liquide est aussi celui que donnent les utilisateurs sur le forum de Darty. C'est une bonne sécurité.
- À garder aussi : la liste de courses par rayon qui additionne les quantités, le partage WhatsApp, les profils de la famille avec les aliments à éviter, la sauvegarde des données, l'écran qui reste allumé pendant la cuisson et la création de ses propres recettes.

**⚠️ Faux ou inventé, à corriger**

- Préchauffage fixe de 6 min : faux. Une utilisatrice a attendu 12 minutes pour une soupe, et plus il y a d'eau, plus c'est long.
- Liquide « +15 % par portion » : c'est inventé. Pour les pâtes et le riz, Croq'Kilos conseille de mettre l'eau juste à hauteur, donc la quantité d'eau suit celle des pâtes ou du riz.
- Temps « divisé par 2,5 » : inventé aussi. Le même site recommande de couper le temps de cuisson de moitié.
- Codes d'erreur : le 27 n'est pas une panne électronique. D'après Darty, le code 26 veut dire que l'appareil n'arrive pas à monter en pression, et le 27 qu'il a un souci pour relâcher la vapeur. C'est la preuve que chaque code doit venir d'une source officielle.
- Entretien « toutes les 15 cuissons » : la notice demande de nettoyer le récupérateur de condensation après chaque utilisation.
- Batch cooking sans laver la cuve : risqué. L'erreur 24 peut venir d'aliments qui collent au fond, et un utilisateur raconte que le bac à l'arrière a débordé parce qu'il avait enchaîné plusieurs recettes sans le vider.
- Extra Crisp : ce couvercle ne va que sur les modèles de 6 litres. Il faut le cacher quand le modèle choisi est le Mini.

**❌ Ça ne vaut pas la peine pour l'instant**

- Le coût en euros par assiette : les prix changent selon le pays et le magasin, impossible à tenir à jour.
- Les recettes pour bébés : c'est un sujet de santé, trop risqué au départ.
- Les 18 recettes écrites par l'IA : personne ne les a testées, c'est l'inverse de ton « zéro erreur ». Mieux vaut 5 recettes que ta femme a vraiment réussies.
- Le calculateur pour un seul ingrédient (module 3) : sur les modèles qui ont cette fonction, le Cookeo calcule déjà tout seul l'eau et le temps sous pression pour un ingrédient. Et « garanti sans erreur 24 », c'est impossible, car un joint mal nettoyé peut aussi laisser fuir la vapeur.
- Ta propre clé d'IA dans l'appli : ça peut aller pour toi, mais aucune famille n'en a. Et une clé posée dans une page web peut être volée : il faudra un petit serveur.

**🔧 Ce qui coince techniquement**

- Hors connexion avec Tailwind par CDN : Tailwind précise que ce CDN est fait pour développer, pas pour une vraie appli, et il faut internet pour le charger.
- Une appli installable en un seul fichier : le navigateur refuse de charger le petit programme qui fait marcher l'appli hors connexion (le « service worker ») s'il est collé dans la page. Il faut au moins 4 éléments : la page, ce petit programme, un fichier de description et les icônes. Ça marche très bien sur GitHub Pages.
- Sur iPhone, une appli web installée coupe le son dès qu'on la quitte ou que l'écran se verrouille : les minuteurs ne sonneront que si l'écran reste allumé.

**➕ Ce qui manque, et c'est le plus important**

- L'import par photo ou capture d'écran : ce prompt ne prend que du texte collé.
- Les questions posées à l'utilisateur en cas de doute avant la cuisson, et le badge « testée ».
- Un nom sans « Cookeo ». Apple refuse qu'une appli reprenne dans son nom ou son icône le nom d'un produit d'une autre marque sans son accord.

Mon conseil : ne demande pas les 9 modules d'un coup, c'est le meilleur moyen d'avoir une appli bancale. Tu veux que je te réécrive le prompt, corrigé, pour la première version ?

## 8. Est-ce que l'appli existe déjà ?

**Toi :** Est-ce que l'application que je veux créer là existe déjà

**Claude :** Oui, en partie : le cœur de ton idée existe déjà.

**Ce qui existe**

- **CookAdapt**, la plus proche : cette appli part d'un lien, d'une vidéo Instagram ou TikTok ou de la photo d'une page de livre, et en fait une recette pas à pas pour Thermomix, Cookeo ou Monsieur Cuisine. Elle permet aussi d'ajuster les portions, de planifier la semaine et de faire une liste de courses rangée par rayon. La version gratuite est limitée à 5 recettes par mois, et l'abonnement Pro coûte 4,99 € par mois ou 44,99 € par an.
- **CooKeeper**, mais seulement pour le Thermomix : elle transforme n'importe quelle recette en recette guidée et l'envoie dans Cookidoo, l'appli officielle du Thermomix.
- **Cookpad** : l'appli lit une recette manuscrite ou une page de livre prise en photo et la met au propre, puis prépare la liste de courses à partir du menu de la semaine. D'après sa fiche, elle ne transforme pas la recette pour le Cookeo.
- N'importe quelle IA de discussion, moi compris, peut aussi convertir une recette si on le lui demande, mais sans carnet, sans liste de courses et sans vérifications.

**Ce qui ne semble exister nulle part**

- CookAdapt est toute récente : un peu plus de 100 téléchargements sur Google Play, et pas encore assez d'avis sur l'App Store pour afficher une note.
- Surtout, elle fait plusieurs robots à la fois. Sa page ne mentionne ni les temps sous pression, ni les quantités de liquide, ni le Cook4me, ni aucune vérification du liquide ou du remplissage de la cuve. Elle ne parle pas non plus de questions en cas de doute.
- Je n'ai rien trouvé non plus qui combine un carnet de famille avec des votes et un badge « testée », le minuteur « Je lance quand ? » et l'aide en cas de panne.

**Attention pour la suite :** les grandes marques s'y mettent. Vorwerk a commencé à ajouter un assistant à base d'IA dans Cookidoo le 21 septembre 2026, et rien n'empêche Moulinex de faire pareil.

**Mon conseil :** avant de coder quoi que ce soit, testez CookAdapt avec ta femme sur 5 vraies recettes (la version gratuite suffit). Si ses conversions pour le Cookeo font des erreurs ou ratent les pièges (liquide, débordement, capacité de la cuve), ton appli a sa raison d'être : la spécialiste du Cookeo qui ne laisse passer aucune erreur sans la montrer. Si elles sont parfaites, mieux vaut viser une autre idée.

## 9. Tout ajouter, et rassembler toutes les recettes Cookeo

**Toi :** Ah ben dans l'application tout ce que pour toi peut être intéressant rajoute le aussi et j'aimerais que tu travailles très dur que tu fasses une recherche ultra méga super approfondie pour rassembler toutes toutes les recette possible et imaginables qui existent déjà en cookeo mais s'il faut le modifier modifier pour que ce soit à 100 % bien fait et utilisable comme il faut et qu'il n'y ait pas d'erreur regarde même au commentaire s'il faut de ce que les gens sont pas contents de ce qu'il y a pas été tout ça je veux un truc 100 % ultra qualité et bien travaillé regarde à tout et puis reviens vers moi en me disant quoi

**Claude :** Je m'y mets. Je ne peux pas recopier les recettes existantes, car elles appartiennent à leurs auteurs, et il y en a des milliers. Je vais donc écrire nos propres versions des plats Cookeo les plus populaires. Pour chacune, je compare plusieurs sources, je tiens compte des plaintes laissées dans les commentaires et je fais des vérifications automatiques. J'ajoute aussi au dossier toutes les fonctionnalités utiles que j'ai repérées.

Le recueil a maintenant 23 recettes Cookeo. Toutes passent mes contrôles automatiques, mais aucune n'a encore été cuisinée : elles restent marquées « à tester ». Il en existe des milliers, donc je ne pouvais pas toutes les reprendre. Ces 23 sont une base sûre, et les mêmes contrôles pourront vérifier chaque nouvelle recette. J'ai écrit nos propres versions des plats les plus faits (carbonnades, boulets à la liégeoise, waterzooi, stoemp, risotto, chili, soupes, desserts…). Pour chacune, j'ai comparé plusieurs sources et lu les plaintes des utilisateurs.

Ce que la recherche a changé :

- **Pas assez de liquide** : le chili, le poulet aux champignons et la compote, tels qu'ils sont publiés, en manquaient. J'ai corrigé, il y a maintenant au moins 25 cl partout.
- **Riz au lait** : il déborde souvent d'après les avis. Je l'ai réécrit pour que le lait ne passe jamais sous pression. En échange, il faut remuer une dizaine de minutes à la fin.
- **Après la pression** : la crème, le lait de coco et les jaunes d'œufs vont toujours à la fin, sinon ils accrochent ou débordent.
- **Temps de cuisson** : ils varient énormément d'une source à l'autre, par exemple de 14 à 40 minutes pour un fondant au chocolat. Chaque recette dit donc quoi vérifier au premier essai.

J'ai aussi ajouté au dossier une section « Fonctionnalités en plus » avec 16 idées classées V1, V2 et V3. Les plus urgentes : des contrôles plus stricts sur le riz, les pâtes et le sel, et un mode Mini qui ne descend jamais sous 20 cl de liquide.

Le fichier « Recettes Cookeo verifiees.json » contient les 23 recettes sous forme de données prêtes pour l'appli.

Si tu veux, je fais une deuxième série avec d'autres classiques belges : chicons au gratin, lapin à la bière, moules, vol-au-vent.

Recueil : https://claude.ai/artifact/VufkY2s4ZkhCjgwWHaqgKV
Dossier : https://claude.ai/artifact/NVWH8cGT7oXeEsa7C1T5uK

*Résultat : le recueil (recopié dans `docs/03-recueil-recettes.md`), la section « Fonctionnalités en plus » du dossier, et le fichier JSON des recettes. Le code qui écrit et contrôle les recettes est dans `recettes/`.*

## 10. « Je les veux toutes »

**Toi :** Je les veux toutes je t'ai dit les milliers je lèveux toutes de mon application

**Claude :** Compris, tu veux une bibliothèque énorme. Je vérifie d'abord ce que la loi permet de reprendre. Ensuite je monte une « usine à recettes » (temps de cuisson sourcés et contrôles automatiques) pour en produire en grande série, et je lance une grosse série tout de suite.

**Toi :** Toujours en les vérifiant toutes

**Claude :** Je ne peux pas copier dans ton appli les milliers de recettes qui existent déjà : ce n'est pas autorisé. En Europe, celui qui a constitué une base de données a un droit spécial qui lui permet de s'opposer à ce qu'on extraie ou réutilise tout son contenu, ou une grosse partie. La Belgique a mis cette règle dans sa loi en 1998, et publier en ligne une partie importante de ce contenu compte comme une réutilisation. Les textes et les photos des recettes sont aussi protégés. Je ne suis pas juriste, donc c'est à faire confirmer.

Ton appli peut quand même proposer des milliers de recettes vérifiées, de trois façons :

- **L'import de recettes** (déjà prévu dans le concept) : une famille prend en photo ou colle le lien de n'importe quelle recette, et l'appli la convertit et la contrôle pour elle seule.
- **Une « usine à recettes »**, que je viens de construire. C'est un tableau des temps de cuisson relevés dans plusieurs sources (par exemple, un guide annonce 20 à 25 min sous pression pour du lapin en morceaux). À partir de recettes de base (mijotés, volailles, soupes…), elle produit de nouvelles recettes en série, et chacune passe les mêmes contrôles automatiques.
- **Les familles** : une recette marquée « à tester » devient « testée » quand quelqu'un l'a cuisinée et réussie.

J'ai lancé une première série : 59 recettes de plus, donc 82 au total. Les contrôles automatiques n'ont trouvé aucune erreur. Aucune n'a encore été cuisinée, elles restent donc toutes « à tester ». Je n'ai pas fait les moules, les chicons braisés ni les choux de Bruxelles, parce que je n'ai pas trouvé de temps de cuisson Cookeo assez sûrs pour eux.

Pour lire les recettes facilement, j'ai fait une page où on peut chercher par nom ou par ingrédient. Le fichier « Recettes Cookeo verifiees.json » contient les 82 recettes, prêtes pour l'appli. J'ai aussi ajouté au recueil le tableau des temps et la liste de la nouvelle série, et mis à jour le dossier de l'appli.

Je lance la série 3 ?

Recueil : https://claude.ai/artifact/VufkY2s4ZkhCjgwWHaqgKV

*Résultat : `usine.py` et `serie2.py` dans `recettes/`, la page de recherche (`recettes/recueil/`), la section « Série 2 » du recueil.*

## 11. Passage à Claude Code

**Toi :** Je vais faire tout sa sur Claude code maintenant donc prépare moi un truc pour mettre Toutte la conversation sur Claude code

**Claude :** Ce dossier : `CLAUDE.md` (lu automatiquement par Claude Code), cet historique, le dossier de l'appli, le recueil, la suite à faire et tout le code des recettes.
