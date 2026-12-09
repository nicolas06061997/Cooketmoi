// Vérifie que les 82 recettes passent les contrôles sur chaque modèle, aux portions par défaut,
// et que le recalcul du texte ne touche pas aux durées ni aux tailles. Lancer : node test_controles.js
const C = require("./controles.js");
const R = require("./recettes.json");
let echecs = 0;
for (const m of C.MODELES) for (const r of R) {
  const c = C.controler(r, m, C.portionsParDefaut(r, m));
  if (!c.ok || c.alertes.length) { echecs++; console.log("ÉCHEC", m.id, r.id, c.lignes.filter(l => !l.ok).map(l => l.texte)); }
}
const cas = [["350 g de pâtes à 10 ou 11 min de cuisson", 2, "700 g de pâtes à 10 ou 11 min de cuisson"],
  ["800 g de bœuf, en cubes de 4 à 5 cm", 1.5, "1,2 kg de bœuf, en cubes de 4 à 5 cm"],
  ["2 gousses d'ail", 0.5, "1 gousse d'ail"], ["1 kg de potimarron", 2, "2 kg de potimarron"]];
for (const [t, f, attendu] of cas) {
  const obtenu = C.recalculerTexte(t, f);
  if (obtenu !== attendu) { echecs++; console.log("ÉCHEC texte :", obtenu, "au lieu de", attendu); }
}
// Quantités intelligentes : boîtes entières, œufs entiers, herbes non doublées, poids par boîte inchangé.
const intel = [[{ t: "1 boîte de concentré de tomate" }, 1.25, "2 boîtes de concentré de tomate"],
  [{ t: "1 boîte de tomates concassées (400 g)" }, 1.25, "2 boîtes de tomates concassées (800 g)"],
  [{ t: "2 boîtes de tomates (400 g)", estime: "2 × 400 g = 800 g" }, 1.5, "3 boîtes de tomates (400 g)"],
  [{ t: "2 œufs" }, 1.25, "3 œufs"], [{ t: "3 œufs" }, 0.25, "1 œuf"], [{ t: "1 oignon" }, 1.25, "1 oignon"],
  [{ t: "1 oignon" }, 0.5, "½ oignon"], [{ t: "1 bouquet garni" }, 1.5, "1 bouquet garni"],
  [{ t: "1 verre de vin blanc (15 cl)" }, 1.25, "1 ½ verre de vin blanc (23 cl)"],
  [{ t: "350 g de pâtes", absorbe: true }, 1.5, "525 g de pâtes"], [{ t: "4 cuisses de poulet" }, 1.25, "5 cuisses de poulet"],
  [{ t: "400 g de tomates concassées (1 boîte)" }, 1.25, "800 g de tomates concassées (2 boîtes)"]];
for (const [i, f, attendu] of intel) {
  const obtenu = C.ajuster(i, f).t;
  if (obtenu !== attendu) { echecs++; console.log("ÉCHEC quantité :", obtenu, "au lieu de", attendu); }
}
if (C.ajuster({ t: "2 boîtes de tomates (400 g)", estime: "2 × 400 g = 800 g" }, 1.5).estime !== "3 × 400 g = 1200 g") { echecs++; console.log("ÉCHEC estimation par boîte"); }
// Découpe détaillée : chaque oignon, carotte, ail ou viande des recettes a une consigne de découpe.
const D = require("./decoupe.js");
for (const r of R) for (const x of D.preparer(r.ingredients)) {
  if (/^(Oignon|Carotte|Ail|Viande|Poivron|Poireau|Courgette|Pommes de terre)$/.test(x.nom) && x.faire.length < 2) { echecs++; console.log("ÉCHEC découpe :", r.id, x.nom); }
}
const d1 = D.preparer([{ t: "1 oignon" }, { t: "800 g de bœuf" }, { t: "1 cube de bouillon de bœuf" }]);
if (d1.length !== 2 || !/taille conseillée/.test(d1[0].faire[1]) || !/4 cm/.test(d1[1].faire[1])) { echecs++; console.log("ÉCHEC découpe par défaut", JSON.stringify(d1)); }
console.log(echecs ? echecs + " échec(s)" : "TOUT EST CONFORME");
process.exit(echecs ? 1 : 0);
