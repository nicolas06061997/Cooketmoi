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
# Familles tirées des recettes de la bibliothèque : même temps, mêmes sources (au moins 2), relevés dans
# docs/03-recueil-recettes.md (« Le référentiel des temps »). Seules les sources qui donnent un temps sont reprises.
with open("recettes_cookeo.json", encoding="utf-8") as fj:
    BIB = {r["id"]: r for r in json.load(fj)}


def src(rid, *mots):
    """Sources de la recette rid dont le nom contient l'un des mots (les sources de temps, pas les avertissements)."""
    res = [x for x in BIB[rid]["sources"] if any(m.lower() in x["nom"].lower() for m in mots)]
    assert len(res) >= 1, (rid, mots)
    return res


AUTRES = {
    "riz": (5, "le riz blanc long (basmati, thaï), cuit dans beaucoup d'eau puis égoutté", "5 à 6 min",
            src("riz-blanc", "cuisson du riz"), "Goûter un grain : s'il est encore ferme, 1 min de plus la prochaine fois.", "riz"),
    "lentilles_vertes": (15, "les lentilles vertes", "15 à 24 min", src("salade-lentilles-vertes", "lentilles vertes"),
                         "15 min les gardent fermes (salade) ; 5 min de plus pour des lentilles fondantes.", "lentilles"),
    "lentilles_corail": (6, "les lentilles corail", "5 à 10 min", src("dahl-lentilles-corail", "dahl", "lentilles corail"),
                         "Elles se défont : c'est normal (dahl, soupe).", "lentilles"),
    "hache": (10, "la viande hachée en sauce (chili, sauce à la viande)", "7 à 20 min",
              src("chili-con-carne", "croq", "chili", "demotivateur"), "Couper un morceau : plus de rose au centre.", "hache"),
    "poisson_sauce": (4, "les pavés de poisson posés sur une sauce", "3 à 6 min",
                      src("cabillaud-provencale", "umvie") + src("blanquette-saumon", "croq", "saumon"),
                      "La chair doit se séparer en lamelles nacrées ; sinon, 1 min de plus.", "poisson_sauce"),
    "poisson_vapeur": (4, "les pavés de poisson blanc (cabillaud, colin, lieu) à la vapeur", "3 à 5 min",
                       src("cabillaud-vapeur-citron", "umvie") + src("saumon-vapeur-legumes", "cuisson vapeur"),
                       "La chair doit se séparer en lamelles nacrées ; sinon, 1 min de plus.", "vapeur"),
    "saumon_vapeur": (5, "les pavés de saumon à la vapeur", "5 à 7 min",
                      src("saumon-vapeur-legumes", "cuisson vapeur", "saumon", "demotivateur"),
                      "Encore translucide au centre : 1 à 2 min de plus.", "vapeur"),
    "pdt_vapeur": (12, "les pommes de terre en quartiers, à la vapeur", "8 à 12 min",
                   src("pommes-de-terre-vapeur", "selectra", "umvie", "pommes de terre"),
                   "La pointe d'un couteau doit entrer sans forcer ; sinon, 2 min de plus.", "vapeur"),
    "puree": (10, "les pommes de terre farineuses en morceaux de 3 cm (purée)", "8 à 10 min",
              src("puree-maison", "demotivateur", "umvie", "selectra"), "Elles doivent s'écraser sans effort ; sinon, 2 min de plus.", "puree"),
    "carottes": (6, "les carottes en rondelles de 1 cm", "3 à 8 min", src("carottes-vichy", "umvie", "bocal"),
                 "Plus fines, elles se transforment en purée.", "legumes"),
    "brocoli": (4, "le brocoli en bouquets, à la vapeur", "3 à 5 min", src("brocoli-ail", "bocal"),
                "Au-delà de 5 min, il se défait.", "vapeur"),
    "ratatouille": (5, "les légumes du soleil en morceaux de 3 cm (ratatouille)", "4 à 10 min", src("ratatouille", "bocal"),
                    "Il reste beaucoup de jus : on le fait réduire couvercle ouvert à la fin.", "legumes_sauce"),
    "compote": (6, "les pommes ou poires en quartiers (compote)", "6 à 15 min", src("compote-pommes", "croq", "moulinex", "bocal"),
                "Encore des morceaux fermes : 2 min de plus.", "compote"),
    "gateau": (30, "un gâteau dans un moule de 18 cm (gâteau au yaourt, quatre-quarts, cake)", "30 à 45 min",
               src("gateau-yaourt", "croq", "demotivateur", "bocal"), "La lame d'un couteau doit ressortir sèche ; sinon, 5 min de plus.", "gateau"),
    "fondant": (20, "un fondant au chocolat dans un moule de 18 cm", "14 à 40 min", src("fondant-chocolat", "moulinex"),
                "La lame doit ressortir à peine humide ; centre encore liquide : 3 min de plus.", "gateau"),
    "moelleux": (8, "des moelleux au chocolat en ramequins", "8 min", src("moelleux-coulant", "croq", "moulinex"),
                 "Le cœur reste coulant : c'est voulu.", "ramequins"),
    "cremes": (9, "des crèmes aux œufs en ramequins (crème caramel, crème vanille)", "8 à 9 min",
               src("creme-caramel", "croq", "instant pot"), "Prises mais tremblotantes au centre ; liquides : 2 min de plus.", "ramequins"),
}
for cle, (t, label, plage, sources, test, genre) in AUTRES.items():
    assert len(sources) >= 2, cle
    FAMILLES[cle] = {"min": t, "label": label, "plage": plage, "sources": sources, "test": test, "genre": genre}

EXTRA = {"pates": [S["dubocalalassiette_pates"], S["mesdepanneurs_24"]], "risotto": [S["mesdepanneurs_24"]],
         "notice": [S["notice"]]}
with open("../app/references.js", "w", encoding="utf-8") as f:
    f.write("/* Généré par recettes/exporter_references.py : ne pas modifier à la main.\n"
            "   Temps sous pression recoupés dans au moins 2 sources (règle n°2 des recettes). */\n")
    f.write("(function (r) {\n  var REF = " + json.dumps({"familles": FAMILLES, "extra": EXTRA}, ensure_ascii=False, indent=1)
            + ";\n  if (typeof module === \"object\" && module.exports) module.exports = REF; else r.References = REF;\n})(this);\n")
print(len(FAMILLES), "familles exportées")
