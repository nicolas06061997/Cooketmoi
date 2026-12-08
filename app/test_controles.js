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
console.log(echecs ? echecs + " échec(s)" : "TOUT EST CONFORME");
process.exit(echecs ? 1 : 0);
