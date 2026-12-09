"""Exporte les temps sourcés (REF de usine.py) vers app/references.js pour le convertisseur.
Lancer après toute modification de REF : python3 exporter_references.py"""
import json
from donnees import S
from usine import REF, S2

FAMILLES = {}
for cle, (t, label, plage, src, test) in REF.items():
    genre = "pates" if cle == "pates" else "risotto" if cle == "risotto" else "mijote"
    FAMILLES[cle] = {"min": t, "label": label, "plage": plage, "sources": src, "test": test, "genre": genre}
FAMILLES["soupe"] = {"min": 10, "label": "les légumes en morceaux de 2 à 3 cm (soupe ou velouté)", "plage": "10 à 15 min",
                     "sources": [S["croq_butternut"], S["moulinex_potimarron"]], "genre": "soupe",
                     "test": "Les légumes doivent s'écraser facilement ; sinon, 3 min de plus."}
EXTRA = {"pates": [S["dubocalalassiette_pates"], S["mesdepanneurs_24"]], "risotto": [S["mesdepanneurs_24"]],
         "notice": [S["notice"]]}
with open("../app/references.js", "w", encoding="utf-8") as f:
    f.write("/* Généré par recettes/exporter_references.py : ne pas modifier à la main.\n"
            "   Temps sous pression recoupés dans au moins 2 sources (règle n°2 des recettes). */\n")
    f.write("(function (r) {\n  var REF = " + json.dumps({"familles": FAMILLES, "extra": EXTRA}, ensure_ascii=False, indent=1)
            + ";\n  if (typeof module === \"object\" && module.exports) module.exports = REF; else r.References = REF;\n})(this);\n")
print(len(FAMILLES), "familles exportées")
