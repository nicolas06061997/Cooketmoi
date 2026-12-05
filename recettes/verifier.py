"""Lance les contrôles et produit le markdown par catégorie, la liste des sources et le JSON."""
import sys
from urllib.parse import urlparse
from moteur import rapport, markdown_recette, export_json
from donnees import RECETTES, S
import serie2
from usine import SERIE2, S2, REF

RECETTES = RECETTES + SERIE2

ok, texte = rapport(RECETTES)
print(texte)
print(f"\n{len(RECETTES)} recettes")
print("TOUT EST CONFORME" if ok else "DES ERREURS SONT À CORRIGER")

categories = []
for r in RECETTES:
    if r["categorie"] not in categories:
        categories.append(r["categorie"])

for c in categories:
    md = "\n\n".join(markdown_recette(r) for r in RECETTES if r["categorie"] == c)
    nom = c.lower().replace(" ", "_").replace(",", "")
    with open(f"sortie_{nom}.md", "w", encoding="utf-8") as f:
        f.write(md)

# Sources : celles des recettes, plus celles des sections Méthode et Erreurs.
extra = [S["notice"], S["darty_quantite"], S["darty_erreur24"], S["darty_vapeur_sauce"],
         S["darty_rizaulait_debord"], S["darty_trop_liquide"], S["testachats"]]
vues, toutes = set(), []
for s in extra + [s for r in RECETTES for s in r["sources"]]:
    if s["url"] not in vues:
        vues.add(s["url"])
        toutes.append(s)


def groupe(s):
    hote = urlparse(s["url"]).netloc
    if "moulinex" in hote:
        return "Fiches recettes Cookeo du site Moulinex"
    if any(h in hote for h in ("darty", "electroguide", "mesdepanneurs", "test-achats")):
        return "Avis, forums et dépannage"
    if any(h in hote for h in ("electrodepot", "auchan")):
        return "Notice et fiche technique"
    return "Sites de recettes et guides"


ordre = ["Fiches recettes Cookeo du site Moulinex", "Sites de recettes et guides",
         "Avis, forums et dépannage", "Notice et fiche technique"]
lignes = []
for g in ordre:
    membres = sorted((s for s in toutes if groupe(s) == g), key=lambda s: s["nom"].lower())
    if not membres:
        continue
    lignes += [f"**{g}**", ""]
    lignes += [f"- [{s['nom']}]({s['url']})" for s in membres]
    lignes.append("")
with open("sortie_sources.md", "w", encoding="utf-8") as f:
    f.write("\n".join(lignes).strip())
print(f"{len(toutes)} sources uniques")

export_json(RECETTES, "recettes_cookeo.json")
sys.exit(0 if ok else 1)
