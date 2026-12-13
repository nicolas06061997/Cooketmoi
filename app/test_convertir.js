// Tests du convertisseur et de la liste de courses : node test_convertir.js doit afficher TOUT EST CONFORME.
var V = require("./convertir.js"), C = require("./controles.js"), K = require("./courses.js"), R = require("./recettes.json");
var erreurs = [];
function verifier(cond, msg) { if (!cond) erreurs.push(msg); }
function lire(t) { var L = V.lireTexte(t); L.texte = t; L.ingredients = L.ingredients.map(function (l) { return V.lireLigne(l); }); return L; }

// Doutes qui doivent bloquer (zéro erreur silencieuse)
[["2-3 poivrons", "deux quantités"], ["1 verre de vin blanc", "verre"], ["5OO g de tomates", "chiffre mal lu"],
 ["1 morceau de chorizo", "morceau"], ["1 1 de bouillon", "nombre en trop (l lu comme 1)"], ["1 boîte de tomates", "boîte sans poids"],
 ["2 bols de riz", "bol"], ["persil haché frais 3", "nombre non compris"], ["tomates", "pas de quantité"]].forEach(function (c) {
  verifier(V.lireLigne(c[0]).doutes.length > 0, "Doute non signalé (" + c[1] + ") : " + c[0]);
});
// Lectures qui doivent passer
[["400 g de spaghetti", 400, null], ["1 boîte de tomates concassées (400 g)", 400, null], ["75 cl de vin rouge", null, 750],
 ["2 c. à soupe d'huile d'olive", 20, null], ["1,2 kg de paleron, en cubes de 4 cm", 1200, null], ["Sel, poivre", null, null],
 ["1 bouquet garni", null, null], ["2 gousses d'ail", 10, null], ["1/2 l de lait", null, 500]].forEach(function (c) {
  var l = V.lireLigne(c[0]);
  verifier(!l.doutes.length, "Doute inattendu : " + c[0] + " → " + l.doutes.join(" / "));
  verifier(l.g === c[1] && l.ml === c[2], "Mauvaise lecture : " + c[0] + " → g=" + l.g + " ml=" + l.ml);
});
verifier(V.lireLigne("20 cl de crème fraîche").quand === "fin", "La crème doit passer après la pression");
verifier(V.lireLigne("1/2 l de lait").quand === "fin", "Le lait ne passe jamais sous pression");

// Recettes complètes : famille trouvée, recette construite et sans erreur sur tous les modèles
var cas = {
  pates: "Spaghetti bolognaise\nPour 4 personnes\nIngrédients\n400 g de spaghetti\n500 g de bœuf haché\n1 oignon\n1 boîte de tomates concassées (400 g)\n10 cl de vin rouge\nSel, poivre\n50 g de parmesan râpé",
  risotto: "Risotto\n4 personnes\n300 g de riz arborio\n1 l de bouillon de volaille\n1 échalote\n12 cl de vin blanc\n60 g de parmesan",
  soupe: "Velouté de potiron\nPour 4\n800 g de potiron\n1 oignon\n1 l de bouillon de légumes\n20 cl de crème liquide",
  boeuf: "Bœuf bourguignon\n6 personnes\n1,2 kg de paleron\n200 g de lardons\n2 oignons\n75 cl de vin rouge\n2 c. à soupe de farine\n1 c. à soupe d'huile"
};
Object.keys(cas).forEach(function (cle) {
  var L = lire(cas[cle]);
  verifier(L.ingredients.every(function (l) { return !l.doutes.length; }), cle + " : doutes inattendus");
  var f = V.familles(L.titre, L.ingredients);
  verifier(f.length && f[0].cle === cle, cle + " : famille trouvée = " + (f[0] && f[0].cle));
  if (!f.length) return;
  var r = V.construire(L, f[0].cle);
  verifier(r.etapes.some(function (e) { return e.mode === "Sous pression" && e.duree_min === f[0].min; }), cle + " : temps sous pression absent");
  verifier(r.ingredients.every(function (i) { return i.type !== "creme" || i.quand === "fin"; }), cle + " : crème avant la pression");
  C.MODELES.forEach(function (m) {
    var c = C.controler(r, m, C.portionsParDefaut(r, m));
    verifier(c.ok, cle + " bloquée sur " + m.nom + " : " + c.erreurs.map(function (e) { return e.texte; }).join(", "));
  });
});
// Nouvelles familles : détection, construction, aucune erreur sur les modèles 6 L
var cas2 = {
  riz: ["Riz basmati\nPour 4\n300 g de riz basmati\nSel", "Sous pression"],
  lentilles_vertes: ["Lentilles vertes\nPour 4\n300 g de lentilles vertes\n1 oignon\n2 carottes\n1 c. à café de sel", "Sous pression"],
  lentilles_corail: ["Dahl de lentilles corail\nPour 4\n250 g de lentilles corail\n1 oignon\n400 ml de lait de coco\n1 c. à café de curry", "Sous pression"],
  hache: ["Chili con carne\nPour 4\n500 g de bœuf haché\n1 oignon\n1 boîte de tomates concassées (400 g)\n1 boîte de haricots rouges égouttés (400 g)\n1 c. à café de cumin", "Sous pression"],
  poisson_sauce: ["Cabillaud à la tomate\nPour 4\n4 pavés de cabillaud (600 g)\n1 oignon\n1 boîte de tomates concassées (400 g)", "Sous pression"],
  puree: ["Purée maison\nPour 4\n1 kg de pommes de terre\n20 cl de lait\n50 g de beurre", "Vapeur"],
  ratatouille: ["Ratatouille\nPour 4\n2 courgettes\n1 aubergine\n2 poivrons\n1 oignon\n4 tomates\n2 c. à soupe d'huile d'olive", "Sous pression"],
  compote: ["Compote de pommes\nPour 6\n1 kg de pommes\n50 g de sucre", "Sous pression"],
  gateau: ["Gâteau au yaourt\nPour 6\n1 pot de yaourt nature (125 g)\n3 oeufs\n200 g de farine\n150 g de sucre\n5 cl d'huile\n1 sachet de levure (11 g)", "Sous pression"],
  cremes: ["Crème caramel\nPour 4\n50 cl de lait\n3 oeufs\n80 g de sucre", "Sous pression"]
};
Object.keys(cas2).forEach(function (cle) {
  var L = lire(cas2[cle][0]);
  verifier(L.ingredients.every(function (l) { return !l.doutes.length; }), cle + " : doutes inattendus " + L.ingredients.filter(function (l) { return l.doutes.length; }).map(function (l) { return l.brut; }).join(" / "));
  var f = V.familles(L.titre, L.ingredients);
  verifier(f.length && f[0].cle === cle, cle + " : famille trouvée = " + (f[0] && f[0].cle));
  if (!f.length || f[0].cle !== cle) return;
  var r = V.construire(L, cle);
  verifier(r.etapes.some(function (e) { return e.mode === cas2[cle][1] && e.duree_min === f[0].min; }), cle + " : temps " + cas2[cle][1] + " absent");
  verifier(r.ingredients.every(function (i) { return i.moule || i.type !== "creme" || i.quand === "fin"; }), cle + " : crème avant la pression");
  C.MODELES.filter(function (m) { return !m.mini; }).forEach(function (m) {
    var c = C.controler(r, m, C.portionsParDefaut(r, m));
    verifier(c.ok, cle + " bloquée sur " + m.nom + " : " + c.erreurs.map(function (e) { return e.texte; }).join(", "));
  });
});
var rl = V.construire(lire(cas2.lentilles_vertes[0]), "lentilles_vertes");
verifier(rl.ingredients.some(function (i) { return /^sel/.test(i.nom) && i.quand === "fin"; }), "Lentilles : le sel doit aller à la fin");
var rc = V.construire(lire(cas2.hache[0]), "hache");
verifier(rc.ingredients.some(function (i) { return /haricots/.test(i.nom) && i.quand === "fin"; }), "Chili : haricots en boîte à la fin");
verifier(V.familles("Riz au lait", lire("Riz au lait\n150 g de riz rond\n1 l de lait").ingredients).every(function (f) { return f.cle !== "riz"; }), "Le riz au lait n'est pas un riz nature");
// Pièces sans poids : poids moyen, ou choix de taille
verifier(V.lireLigne("1 orange").g === 200 && !V.lireLigne("1 orange").doutes.length, "1 orange : poids moyen attendu");
var bro = V.lireLigne("1 brocoli");
verifier(bro.doutes.length && bro.tailles && bro.tailles.length === 3, "1 brocoli : choix Petit / Moyen / Gros attendu");

// Bugs corrigés le 9 décembre 2026 : plus de fausse lecture ni de question inutile
verifier(V.lireTexte("Curry\n600 g de poulet\nPréparation\nLaisser cuire pour 20 minutes.").portions === null, "« pour 20 minutes » lu comme 20 personnes");
verifier(V.lireTexte("Gratin\nIngrédients (6 personnes)\n1 kg de pommes de terre").portions === 6, "« (6 personnes) » non lu");
[["Spaghetti : 400 g", 400], ["Tomates concassées 400 g", 400], ["500 g de pommes de terre (5 moyennes)", 500], ["1 c. à soupe de 4 épices", 10],
 ["1 oignon piqué de 2 clous de girofle", 150], ["1 tranche de pain d'épices", 30], ["1 cube de bouillon", 10]].forEach(function (c) {
  var l = V.lireLigne(c[0]);
  verifier(!l.doutes.length && l.g === c[1], "Question inutile ou mauvaise lecture : " + c[0] + " → " + l.g + " " + l.doutes.join(" / "));
});
["Beurre", "huile pour la cuisson", "1 botte de persil", "le jus d'un demi citron", "Sel et poivre du moulin"].forEach(function (t) {
  verifier(!V.lireLigne(t).doutes.length, "Question inutile : " + t);
});
verifier(V.lireLigne("Pour la sauce :").titrePartie, "Titre de partie non reconnu");
verifier(V.lireLigne("1 cube de bouillon").type !== "liquide", "Un cube de bouillon n'est pas un liquide");
["quelques champignons", "2 oignons 3 carottes", "eau"].forEach(function (t) { verifier(V.lireLigne(t).doutes.length, "Doute manquant : " + t); });
verifier(V.lireLigne("1 verre de vin blanc", 150).ml === 150, "Quantité saisie non prise en compte");
verifier(V.lireLigne("eau", 300).ml === 300, "Eau saisie non prise en compte");

// Courses : quantités additionnées, eau non comptée
var b = R.filter(function (r) { return r.id === "boeuf-bourguignon"; })[0];
var liste = K.calculer([{ recette: b, portions: 8 }]);
var tous = [].concat.apply([], liste.map(function (x) { return x.articles; }));
verifier(!tous.some(function (a) { return /^eau/i.test(a.nom); }), "L'eau ne doit pas être dans les courses");
verifier(tous.some(function (a) { return a.qte === "1,6 kg"; }), "Bœuf pour 8 : 1,6 kg attendu");

// Grille (quantité au-dessus du nom, 3 par ligne) et liste alignée à droite, d'après la position des mots.
function L(y, cellules) { var mots = []; cellules.forEach(function (c) { var x = c[0]; c[1].split(" ").forEach(function (t) { mots.push({ t: t, c: 95, x0: x, x1: x + t.length * 20, y0: y, y1: y + 40 }); x += t.length * 20 + 12; }); }); return { texte: mots.map(function (m) { return m.t; }).join(" "), mots: mots }; }
var g = V.grille([L(0, [[0, "Ingrédients"]]), L(100, [[0, "500 g"], [400, "400 g"], [800, "1"]]), L(145, [[0, "boeuf haché"], [400, "spaghetti"], [800, "oignon"]]),
  L(240, [[0, "2"], [400, "1 boîte"]]), L(285, [[0, "gousses d'ail"], [400, "tomates"]]), L(330, [[400, "concassées"]]), L(600, [[0, "Préparation"]])]).map(function (l) { return l.texte; });
verifier(g.join("|") === "Ingrédients|500 g boeuf haché|400 g spaghetti|1 oignon|2 gousses d'ail|1 boîte tomates concassées|Préparation", "Grille mal recollée : " + g.join("|"));
var d = V.grille([L(0, [[0, "Spaghetti"], [700, "400 g"]]), L(50, [[0, "Huile d'olive"], [700, "2 c. à soupe"]])]).map(function (l) { return l.texte; });
verifier(d.join("|") === "400 g Spaghetti|2 c. à soupe Huile d'olive", "Liste alignée à droite : " + d.join("|"));
var t1 = V.grille([L(0, [[0, "Faire revenir l'oignon dans l'huile."]])]).map(function (l) { return l.texte; });
verifier(t1[0] === "Faire revenir l'oignon dans l'huile.", "Phrase normale modifiée");
// Quantité sur une ligne, nom sur la suivante (texte collé ou photo)
var lt = V.lireTexte("Chili\nIngrédients\n500 g\nboeuf haché\n1\noignon\nPréparation\nÉtape 1\nCuire.");
verifier(lt.ingredients.join("|") === "500 g boeuf haché|1 oignon" && lt.etapes.join("|") === "Cuire.", "Lignes quantité / nom : " + JSON.stringify(lt));

// Recette recopiée à la main (retour du 13 décembre 2026) : unités absentes, gestes au milieu des ingrédients,
// nombre glissé en fin de ligne, deux ingrédients sur une ligne, « huile ou beurre », titre sans le mot « gâteau ».
var maman = V.lireTexte("Pomme\n\n3 œufs\n200 sucre\nFouetter 3 min\n200 lait\n100 huile ou beurre fondu   270\nfarine tamisée, pincee sel\n1 levure\n2 pommes morceaux\nCannelle\nFour 180 dg 40 min chaleur tournante");
verifier(maman.ingredients.join("|") === "3 œufs|200 sucre|200 lait|100 huile ou beurre fondu|270 farine tamisée|pincee sel|1 levure|2 pommes morceaux|Cannelle", "Recette de maman, lignes : " + maman.ingredients.join("|"));
verifier(maman.etapes.join("|") === "Fouetter 3 min|Four 180 dg 40 min chaleur tournante", "Recette de maman, étapes : " + maman.etapes.join("|"));
var su = V.lireLigne("200 sucre");
verifier(su.doutes.length && su.remplacer && su.remplacer[0][1] === "200 g de sucre" && !su.tailles, "« 200 sucre » : choix 200 g / 200 ml attendu");
verifier(V.lireLigne("200 lait").remplacer[0][0] === "200 ml", "« 200 lait » : 200 ml proposé d'abord");
verifier(V.lireLigne(V.lireLigne("200 sucre").remplacer[0][1]).g === 200, "Après le choix, 200 g de sucre lus");
var ou = V.lireLigne("100 huile ou beurre fondu");
verifier(ou.remplacer && ou.remplacer[1][1] === "100 beurre fondu", "« huile ou beurre fondu » : choix attendu");
verifier(V.lireLigne("100 huile").remplacer[0][1] === "100 ml d'huile", "« 100 huile » → 100 ml d'huile");
verifier(V.familles(maman.titre, maman.ingredients.map(function (x) { return V.lireLigne(x); }))[0].cle === "gateau", "Farine + levure + œufs : gâteau");
verifier(!V.familles("Crêpes", ["250 g de farine", "3 oeufs", "1 sachet de levure"].map(function (x) { return V.lireLigne(x); })).some(function (f) { return f.cle === "gateau"; }), "Des crêpes ne sont pas un gâteau");
verifier(V.lireTexte("Test\n1,2 kg de paleron\nSel, poivre").ingredients.join("|") === "1,2 kg de paleron|Sel, poivre", "Virgule d'un nombre ou « Sel, poivre » coupés à tort");
verifier(V.lireTexte("Test\n1 boîte de tomates (400 g)\n2 oignons").ingredients.join("|") === "1 boîte de tomates (400 g)|2 oignons", "Ligne normale modifiée");
["12 champignons", "2 c. à soupe de sucre", "200 g de sucre"].forEach(function (t) { verifier(!V.lireLigne(t).doutes.length, "Doute inutile : " + t); });

if (erreurs.length) { console.log(erreurs.join("\n")); process.exit(1); }
console.log("TOUT EST CONFORME");
