/* Cooketmoi : « Préparer les ingrédients », découpe détaillée, calculée par le programme pour toutes les recettes
   (celles de la bibliothèque comme celles converties). Pour chaque ingrédient : comment l'éplucher ou le nettoyer,
   puis comment le couper et à quelle taille. La taille écrite dans la recette est toujours reprise telle quelle ;
   si la recette n'en donne pas, une taille courante est proposée et signalée « taille conseillée ». */
(function (racine) {
  "use strict";

  function sa(s) { return String(s || "").replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

  // [motif, nom affiché, nettoyage, découpe proposée si la recette n'en donne pas]
  var ING = [
    [/\bpommes? de terre\b/, "Pommes de terre", "Éplucher avec un économe, retirer les yeux et les parties vertes, rincer.", "morceaux"],
    [/\bpetits? oignons?\b|\boignons?\b/, "Oignon", "Couper les deux bouts, retirer la peau sèche (et la première couche si elle est molle ou abîmée).", "petits des"],
    [/\bechalotes?\b/, "Échalote", "Couper les deux bouts, retirer la peau.", "hache"],
    [/\bgousses? d'ail\b|\bousses? d'ail\b|\bail\b/, "Ail", "Détacher les gousses, couper le petit bout dur. Poser la gousse à plat, l'écraser légèrement avec le plat d'un grand couteau : la peau s'enlève toute seule. S'il y a un germe vert au centre, le retirer (il est amer).", "hache"],
    [/\bcarottes?\b/, "Carotte", "Éplucher avec un économe, couper les deux bouts, rincer.", "rondelles"],
    [/\bpoireaux?\b/, "Poireau", "Couper la racine et le vert foncé. Fendre en deux dans la longueur et rincer sous l'eau en écartant les feuilles : la terre se cache entre elles.", "rondelles"],
    [/\bpoivrons?\b/, "Poivron", "Laver, couper en deux de haut en bas, retirer la queue, les graines et les parties blanches.", "lanieres"],
    [/\bcourgettes?\b/, "Courgette", "Laver, couper les deux bouts. Ne pas éplucher.", "rondelles"],
    [/\baubergines?\b/, "Aubergine", "Laver, couper la queue. Ne pas éplucher.", "cubes"],
    [/\bceleri\b/, "Céleri", "Laver, couper la base et les feuilles, retirer les fils les plus durs avec un économe.", "troncons"],
    [/\bnavets?\b/, "Navet", "Éplucher avec un économe, couper les deux bouts.", "quartiers"],
    [/\bbutternut\b/, "Butternut", "Couper les deux bouts, éplucher avec un économe, couper en deux, retirer graines et filaments avec une cuillère.", "cubes"],
    [/\bpotimarron\b|\bpotiron\b/, "Potimarron", "Laver et brosser la peau (celle du potimarron se mange ; le potiron, lui, s'épluche). Couper en deux, retirer graines et filaments avec une cuillère.", "cubes"],
    [/\bchampignons?\b/, "Champignons", "Couper le bout terreux du pied, essuyer avec un papier humide. Ne pas les faire tremper : ils boivent l'eau.", "emince"],
    [/\bbrocolis?\b|\bchou-fleur\b/, "Brocoli ou chou-fleur", "Retirer les feuilles, rincer.", "bouquets"],
    [/\bepinards?\b/, "Épinards", "Rincer et égoutter. Rien à couper.", false],
    [/\bgingembre\b/, "Gingembre", "Éplucher en grattant la peau avec le bord d'une petite cuillère.", "rape"],
    [/\bpersil\b|\bcoriandre fraiche\b|\bde la coriandre\b|\bcerfeuil\b|\bbasilic\b|\baneth\b|\bciboulette\b/, "Herbes fraîches", "Rincer, sécher dans un torchon, garder les feuilles (jeter les grosses tiges).", "hache"],
    [/\bpommes?\b(?! de terre)/, "Pommes", "Éplucher si la recette le dit, couper en 4, retirer le cœur et les pépins.", "quartiers"],
    [/\bpoires?\b/, "Poires", "Éplucher avec un économe, couper en 4, retirer le cœur et les pépins.", "quartiers"],
    [/\bcitron confit\b/, "Citron confit", "Rincer pour enlever l'excès de sel.", null],
    [/\bjus d'un demi-citron|\bjus de citron|\bjus d'un citron/, "Citron", "Presser le citron au dernier moment et retirer les pépins.", false],
    [/\bviande hachee\b|^[\d\s]+g de hache\b/, "Viande hachée", "Rien à couper. La garder au frigo jusqu'au moment de la cuire.", false],
    [/\blapin\b/, "Lapin", "Le plus simple : demander au boucher de le découper en 8 morceaux. Retirer les petits morceaux d'os éclatés.", null],
    [/\bpoulet\b|\bdinde\b/, "Volaille", "Retirer les gros morceaux de gras. Couper sur une planche réservée à la viande crue, puis se laver les mains et laver la planche.", null],
    [/\bpetit sale\b/, "Petit salé", "Le dessaler d'abord (voir la recette), puis l'égoutter.", null],
    [/^(?!.*viande hachee).*(\bboeuf\b|\bveau\b|\bporc\b|\bagneau\b|\bpaleron\b|\bjoue\b|\bcarbonnade\b)/, "Viande", "Retirer les gros morceaux de gras et les nerfs blancs. Sécher les morceaux avec du papier absorbant : la viande dorera au lieu de bouillir.", "cubesViande"],
    [/\bsaumon fume\b/, "Saumon fumé", "Couper avec des ciseaux, c'est plus facile.", null],
    [/\bsaumon\b|\bcabillaud\b/, "Poisson", "Passer le doigt sur la chair pour sentir les arêtes et les retirer (une pince à épiler propre marche très bien). Pour enlever la peau : glisser un couteau entre la chair et la peau, à plat.", null],
    [/\bchorizo\b/, "Chorizo", "Retirer la peau fine (elle se décolle avec l'ongle).", null],
    [/\bsaucisses?\b/, "Saucisses", "Rien à éplucher.", false],
    [/\blardons\b/, "Lardons", "Rien à couper.", false],
    [/\bthon\b/, "Thon", "Ouvrir les boîtes et bien égoutter en appuyant avec le couvercle.", null],
    [/\blentilles?\b/, "Lentilles", "Verser dans une passoire, rincer à l'eau froide en remuant avec la main. Retirer les petits cailloux éventuels.", false],
    [/\briz a risotto\b|\bsans le rincer\b/, "Riz à risotto", "Ne pas le rincer : son amidon rend le risotto crémeux.", false],
    [/\briz\b.*\brince\b/, "Riz", "Verser dans une passoire et rincer à l'eau froide en remuant avec la main, jusqu'à ce que l'eau soit presque claire.", false],
    [/\bharicots (blancs|rouges)\b|\bpois chiches\b|\bmais en boite\b/, "Conserves", "Verser dans une passoire, rincer à l'eau froide et laisser égoutter.", false],
    [/\btomates concassees\b/, "Tomates concassées", "Ouvrir la boîte. Ne pas égoutter : le jus compte dans le liquide de cuisson. Rien à couper.", false],
    [/\bolives\b/, "Olives", "Égoutter. Si elles ont un noyau, l'enlever.", false],
    [/\bchocolat\b/, "Chocolat", "Casser ou hacher en petits morceaux pour qu'il fonde vite et sans grumeaux.", null]
  ];

  function cm(n) { return n.replace(".", ",") + " cm"; }

  // Découpe : [motif dans le texte de la recette, fonction(ingrédient, taille lue) → consigne]
  var COUPES = [
    [/hache(e)?s? finement/, function () { return "Hacher finement : couper en tranches très fines, puis en travers, en tout petits dés de 2 à 3 mm."; }],
    [/piques? (de|d'un) (\d+ )?clous? de girofle/, function () { return "Ne pas le couper : piquer les clous de girofle dans l'oignon entier épluché (on le retire à la fin)."; }],
    [/emincee?s?/, function (n) { return /champignon/.test(n) ? "Émincer : couper en tranches de 5 mm, de haut en bas." : "Émincer : couper en deux de haut en bas, poser à plat, puis trancher en fines demi-lunes de 3 mm."; }],
    [/petits des/, function () { return "Petits dés de 5 mm : couper en tranches de 5 mm, puis en bâtonnets de 5 mm, puis en cubes."; }],
    [/des de ([\d,.]+) cm/, function (n, t) { return "Dés de " + cm(t) + " : tous de la même taille, pour qu'ils cuisent en même temps."; }],
    [/\ben des\b/, function () { return "Dés de 1 cm (taille conseillée) : couper en tranches de 1 cm, puis en bâtonnets, puis en cubes."; }],
    [/cubes de ([\d,.]+(?: a [\d,.]+)?) cm/, function (n, t) { return "Cubes de " + cm(t.replace(" a ", " à ")) + " : tous de la même taille, pour qu'ils cuisent en même temps. Plus petits, ils sècheraient sous pression."; }],
    [/rondelles fines/, function () { return "Rondelles fines de 3 mm."; }],
    [/rondelles epaisses/, function () { return "Rondelles épaisses de 1,5 cm."; }],
    [/rondelles de ([\d,.]+) cm/, function (n, t) { return "Rondelles de " + cm(t) + "."; }],
    [/demi-rondelles/, function () { return "Demi-rondelles : couper en deux dans la longueur, puis en tranches de 1 cm (taille conseillée)."; }],
    [/rondelles/, function (n) { return /carotte|courgette|pomme/.test(n) ? "Rondelles de 1 cm (taille conseillée) : plus fines, elles se transforment en purée sous pression." : "Rondelles de 1 cm (taille conseillée)."; }],
    [/troncons de ([\d,.]+) cm/, function (n, t) { return "Tronçons de " + cm(t) + "."; }],
    [/troncons/, function () { return "Tronçons de 4 cm (taille conseillée)."; }],
    [/batonnets/, function () { return "Bâtonnets : couper en morceaux de 5 cm, puis chaque morceau en bâtonnets de 1 cm d'épaisseur (taille conseillée)."; }],
    [/lanieres/, function (n) { return /saumon/.test(n) ? "Lanières de 1 cm de large." : "Lanières de 1 cm de large, dans la longueur (taille conseillée)."; }],
    [/lamelles/, function () { return "Lamelles fines de 2 à 3 mm."; }],
    [/quartiers/, function (n) { return /champignon/.test(n) ? "Quartiers : couper en 4 de haut en bas (les petits seulement en 2)." : "Quartiers : couper en 4 dans la longueur" + (/pomme de terre|pommes de terre/.test(n) ? " (les grosses en 6)." : "."); }],
    [/en (\d+) gros morceaux/, function (n, t) { return "Couper en " + t + " gros morceaux de même taille."; }],
    [/morceaux de ([\d,.]+) cm/, function (n, t) { return "Morceaux de " + cm(t) + "."; }],
    [/gros morceaux/, function () { return "Gros morceaux de 5 cm environ (taille conseillée)."; }],
    [/decoupe en (\d+) morceaux/, function (n, t) { return "En " + t + " morceaux."; }],
    [/coupee?s? en deux/, function (n) { return /cuisse/.test(n) ? "Couper chaque cuisse en deux à l'articulation, entre le pilon et le haut de cuisse : plier la cuisse pour sentir l'articulation, puis couper dedans, sans forcer sur l'os." : "Couper en deux."; }],
    [/en (\d+) morceaux/, function (n, t) { return "Couper en " + t + " morceaux de même taille."; }],
    [/morceaux/, function () { return "Morceaux de 3 cm (taille conseillée), tous de la même taille."; }],
    [/bouquets/, function () { return "Détacher les bouquets en coupant leur tige près du tronc : des bouquets de 3 à 4 cm."; }],
    [/ecrasee?s?/, function () { return "Écraser : poser la gousse épluchée sous le plat du couteau et appuyer fort avec la paume, puis hacher grossièrement."; }],
    [/rapee?s?/, function () { return "Râper finement (côté fin de la râpe)."; }],
    [/emiette/, function () { return "Émietter à la fourchette."; }],
    [/hachee?s?/, function () { return "Hacher : couper en tranches fines, puis en travers, en petits dés de 3 à 5 mm."; }]
  ];

  // Découpe proposée quand la recette n'en dit rien (recettes converties surtout).
  var PAR_DEFAUT = {
    "petits des": "en petits des", hache: "hachee", rondelles: "en rondelles", lanieres: "en lanieres", cubes: "en cubes de 3 cm",
    cubesViande: "en cubes de 4 cm", troncons: "en troncons", quartiers: "en quartiers", morceaux: "en morceaux", emince: "emince", bouquets: "en bouquets", rape: "rape"
  };

  function coupe(texteSa, nom) {
    for (var i = 0; i < COUPES.length; i++) {
      var m = texteSa.match(COUPES[i][0]);
      if (m) return COUPES[i][1](nom, m[1] && /\d/.test(m[1]) ? m[1] : m[2]);
    }
    return null;
  }

  /* ingredients : [{ t }] → [{ nom, texte, faire: [consignes] }], dans l'ordre de la recette, sans doublon. */
  function preparer(ingredients) {
    var vus = {}, sortie = [];
    (ingredients || []).forEach(function (ing) {
      var s = sa(ing.t);
      // « haché de bœuf » est une viande, pas une découpe à faire ; bouillon et fond ne sont pas de la viande à couper.
      s = s.replace(/\bhache (de (boeuf|porc)|et \d+ g de hache)/g, "viande hachee $1").replace(/\b(\d+ )?(cubes? de )?(bouillon|fond)( de [a-z]+)?|\blait de coco|\bcreme de coco/g, "");
      var c = coupe(s.replace(/viande hachee/g, ""), s);
      ING.forEach(function (r) {
        if (!r[0].test(s)) return;
        // « … et 1 carotte, en petits dés » : on prend la découpe écrite ; sinon celle proposée pour cet ingrédient.
        var consigne = r[3] === false ? null : c;
        if (!consigne && r[3]) {
          consigne = coupe(PAR_DEFAUT[r[3]], sa(r[1]));
          if (consigne && /\d (cm|mm)/.test(consigne) && !/taille conseillee/.test(sa(consigne))) consigne = consigne.replace(/\.$/, "") + " (taille conseillée).";
        }
        var cle = r[1] + "|" + (consigne || "");
        if (vus[cle]) return;
        vus[cle] = true;
        sortie.push({ nom: r[1], texte: ing.t, faire: [r[2]].concat(consigne ? [consigne] : []) });
      });
    });
    return sortie;
  }

  var api = { preparer: preparer };
  if (typeof module === "object" && module.exports) module.exports = api; else racine.Decoupe = api;
})(this);
