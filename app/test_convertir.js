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
verifier(!V.familles("Gâteau au yaourt", lire("Gâteau au yaourt\n3 oeufs\n200 g de farine").ingredients).length, "Un gâteau ne doit pas être converti");

// Courses : quantités additionnées, eau non comptée
var b = R.filter(function (r) { return r.id === "boeuf-bourguignon"; })[0];
var liste = K.calculer([{ recette: b, portions: 8 }]);
var tous = [].concat.apply([], liste.map(function (x) { return x.articles; }));
verifier(!tous.some(function (a) { return /^eau/i.test(a.nom); }), "L'eau ne doit pas être dans les courses");
verifier(tous.some(function (a) { return a.qte === "1,6 kg"; }), "Bœuf pour 8 : 1,6 kg attendu");

if (erreurs.length) { console.log(erreurs.join("\n")); process.exit(1); }
console.log("TOUT EST CONFORME");
