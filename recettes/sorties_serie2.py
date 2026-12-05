"""Produit la section « Série 2 » du recueil (tableaux compacts) et la liste des sources ajoutées."""
from moteur import est_mode
from donnees import RECETTES as SERIE1, S
import serie2  # noqa: F401  (remplit SERIE2)
from usine import SERIE2, S2, REF

ORDRE = ["Plats mijotés", "Volailles", "Pâtes et riz", "Légumineuses et soupes", "Poissons et légumes", "Desserts"]


def temps(r):
    p = [e["duree_min"] for e in r["etapes"] if est_mode(e, "sous pression")]
    v = [e["duree_min"] for e in r["etapes"] if est_mode(e, "vapeur")]
    morceaux = []
    if p:
        morceaux.append(" + ".join(str(x) for x in p) + " min")
    if v:
        morceaux.append(" + ".join(str(x) for x in v) + " min vapeur")
    return ", ".join(morceaux)


lignes = ["## Série 2 : 59 recettes de plus", "",
          "Ces recettes sortent de l'usine à recettes. Chaque temps sous pression vient du référentiel ci-dessous, "
          "chaque recette change seulement les saveurs d'une base vérifiée, et toutes passent les mêmes contrôles "
          "automatiques que la série 1. Elles restent « à tester » jusqu'à une première réussite en cuisine.", "",
          "### Le référentiel des temps", "",
          "| Ingrédient | Temps retenu | Recettes consultées |", "|---|---|---|"]
for cle in ["boeuf", "porc", "agneau", "veau", "lapin", "cuisses", "morceaux", "dinde", "pates", "risotto"]:
    t, label, plage, _, _ = REF[cle]
    lignes.append(f"| {label[0].upper() + label[1:]} | {t} min | {plage} |")
autres = [
    ("Soupes de légumes en morceaux", "10 à 15 min", "10 à 15 min"),
    ("Soupes de légumes tendres (brocoli, courgette, champignons)", "6 à 8 min", "2 à 5 min par légume"),
    ("Lentilles corail", "6 min", "5 à 10 min"),
    ("Lentilles vertes pour une salade", "15 min", "15 à 24 min"),
    ("Pommes de terre en quartiers, vapeur", "12 min", "8 à 12 min"),
    ("Carottes en rondelles de 1 cm", "6 min", "3 à 8 min"),
    ("Brocoli en bouquets, vapeur", "4 min", "3 à 5 min"),
    ("Pavés de poisson blanc", "4 min", "3 à 5 min"),
    ("Crèmes et moelleux en ramequins", "8 à 9 min", "8 à 9 min"),
    ("Gâteaux et flans dans un moule de 18 cm", "30 min", "30 à 45 min"),
]
lignes += [f"| {a} | {b} | {c} |" for a, b, c in autres]
lignes.append("")

for cat in ORDRE:
    rs = [r for r in SERIE2 if r["categorie"] == cat]
    lignes += [f"### {cat} · {len(rs)} recettes", "", "| Recette | Temps | Ce qui la distingue |", "|---|---|---|"]
    lignes += [f"| {r['nom']} | {temps(r)} | {r['resume']} |" for r in rs]
    lignes.append("")

lignes.append("Les recettes complètes (ingrédients, étapes, points de vigilance et sources) sont dans le fichier de "
              "l'appli et sur la page du recueil complet.")
open("sortie_serie2.md", "w", encoding="utf-8").write("\n".join(lignes))

deja = {s["url"] for r in SERIE1 for s in r["sources"]}
deja |= {S[k]["url"] for k in ("notice", "darty_quantite", "darty_erreur24", "darty_vapeur_sauce",
                                "darty_rizaulait_debord", "darty_trop_liquide", "testachats")}
nouvelles, vues = [], set()
for r in SERIE2:
    for s in r["sources"]:
        if s["url"] not in deja and s["url"] not in vues:
            vues.add(s["url"])
            nouvelles.append(s)
nouvelles.sort(key=lambda s: s["nom"].lower())
open("sortie_sources2.md", "w", encoding="utf-8").write(
    "**Sources ajoutées pour la série 2**\n\n" + "\n".join(f"- [{s['nom']}]({s['url']})" for s in nouvelles))
print(len(SERIE2), "recettes en série 2 ;", len(nouvelles), "sources nouvelles")
print({c: sum(r["categorie"] == c for r in SERIE2) for c in ORDRE})
