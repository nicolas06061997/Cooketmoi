"""Contrôle automatique et mise en forme des recettes Cookeo.

Chaque recette est un dictionnaire. Chaque ingrédient porte :
  t       : texte affiché (français)
  qte, unite, nom : données structurées pour l'appli
  g       : masse approximative en grammes (pour estimer le volume), ou None
  ml      : volume de liquide en ml, ou None
  type    : "liquide", "solide", "creme", "epice", "assaisonnement"
  quand   : "debut" (dans la cuve avant la pression), "milieu" (ajouté entre deux
            cuissons sous pression) ou "fin" (après la pression)
  mousse  : True pour ce qui peut mousser ou déborder (lait, crème, vin, bière,
            lait de coco, fruits)
  absorbe : True pour ce qui boit le liquide pendant la cuisson (riz, pâtes)

Une recette peut porter "sel_justifie" (texte) quand l'absence de sel est voulue.
"""

import json
import re

CAPACITE_UTILE_6L = 4.0      # litres utiles d'un Cookeo 6 L (notice)
SEUIL_ALERTE = 0.90          # alerte au-delà de 90 % de la capacité utile
LIQUIDE_MIN_ML = 200         # minimum cité par les utilisateurs avant la pression
LIQUIDE_MARGE_ML = 250       # marge retenue pour nos recettes
LIQUIDE_MIN_MINI_ML = 200    # minimum conservé pour le Mini quand on divise par deux
RATIO_AMIDON_ERREUR = 1.5    # règle interne : ml de liquide par g de riz ou de pâtes
RATIO_AMIDON_ALERTE = 2.0

# Aliments qui gonflent : la notice du Cookeo Infinity (consignes 1520018235), celles du Cookeo+
# (1520015963) et la FAQ Moulinex du Cookeo+ 6 L interdisent de remplir la cuve au-delà de la moitié
# pour « le riz, les graines, les lentilles, les pois », « les légumineuses ou les légumes déshydratés ».
# « Moitié de la cuve » est pris au plus strict : la moitié de la capacité utile.
# Les pâtes ne sont pas citées : la notice leur réserve une règle à part (respecter les quantités).
GONFLE_MAX = 0.5 * CAPACITE_UTILE_6L  # 2 L sur un 6 L ; même rapport sur le Mini (1 L sur 2 L)
MOTS_GONFLE = re.compile(r"\briz\b|lentille|pois chiche|pois cass|haricots? (blancs?|rouges?|secs?|noirs?)|"
                         r"flageolet|f[èe]ves? s[èe]ches?|quinoa|boulgour|semoule|orge|[ée]peautre|sarrasin|"
                         r"l[ée]gumes? d[ée]shydrat", re.I)


def gonfle(ingredient):
    """Vrai pour un aliment qui gonfle à la cuisson (riz, légumineuses, graines, légumes déshydratés)."""
    if "gonfle" in ingredient:
        return bool(ingredient["gonfle"])
    return ingredient["type"] == "solide" and bool(MOTS_GONFLE.search(ingredient["nom"] + " " + ingredient["t"]))


def est_mode(etape, prefixe):
    return etape["mode"].lower().startswith(prefixe)


def a_pression(recette):
    return any(est_mode(e, "sous pression") for e in recette["etapes"])


def a_vapeur(recette):
    return any(est_mode(e, "vapeur") for e in recette["etapes"])


def volume_litres(ingredients, quand=("debut",)):
    total_ml = 0.0
    for i in ingredients:
        if i["quand"] not in quand:
            continue
        if i.get("ml"):
            total_ml += i["ml"]
        elif i.get("g"):
            total_ml += i["g"]  # densité prise à 1 : estimation volontairement simple
    return total_ml / 1000.0


def liquide_debut_ml(ingredients):
    return sum(i["ml"] for i in ingredients
               if i["type"] == "liquide" and i["quand"] == "debut" and i.get("ml"))


def controler(recette):
    """Renvoie (erreurs, alertes, notes, volume au départ, volume total) pour une recette."""
    erreurs, alertes, notes = [], [], []
    ing = recette["ingredients"]

    if a_pression(recette) or a_vapeur(recette):
        liq = liquide_debut_ml(ing)
        if liq < LIQUIDE_MIN_ML:
            erreurs.append(f"liquide avant pression {liq:.0f} ml < {LIQUIDE_MIN_ML} ml")
        elif liq < LIQUIDE_MARGE_ML:
            alertes.append(f"liquide avant pression {liq:.0f} ml, sous la marge de {LIQUIDE_MARGE_ML} ml")
        if liq / 2 < LIQUIDE_MIN_MINI_ML:
            notes.append("mini_liquide")
        for e in recette["etapes"]:
            if (est_mode(e, "sous pression") or est_mode(e, "vapeur")) and not e.get("duree_min"):
                erreurs.append(f"étape « {e['mode']} » sans durée")
        amidon_g = sum(i.get("g") or 0 for i in ing if i.get("absorbe") and i["quand"] == "debut")
        if amidon_g:
            ratio = liq / amidon_g
            message = f"{liq:.0f} ml de liquide pour {amidon_g:.0f} g de riz ou de pâtes (rapport {ratio:.1f})"
            if ratio < RATIO_AMIDON_ERREUR:
                erreurs.append(message)
            elif ratio < RATIO_AMIDON_ALERTE:
                alertes.append(message)
        # Règle de la notice : moitié de la cuve au plus pendant la pression s'il y a des aliments qui gonflent.
        if any(gonfle(i) and i["quand"] in ("debut", "milieu") for i in ing):
            v_pression = volume_litres(ing, ("debut", "milieu"))
            message = (f"aliments qui gonflent : {v_pression:.2f} L sous pression pour {GONFLE_MAX:.1f} L "
                       f"(moitié de la cuve)")
            if v_pression > GONFLE_MAX:
                erreurs.append(message)
            elif v_pression > SEUIL_ALERTE * GONFLE_MAX:
                alertes.append(message)

    v_debut = volume_litres(ing, ("debut",))
    v_total = volume_litres(ing, ("debut", "milieu", "fin"))
    if v_total > CAPACITE_UTILE_6L:
        erreurs.append(f"volume estimé {v_total:.2f} L > capacité utile {CAPACITE_UTILE_6L} L")
    elif v_total > SEUIL_ALERTE * CAPACITE_UTILE_6L:
        alertes.append(f"volume estimé {v_total:.2f} L, proche de la capacité utile")

    for i in ing:
        if i["type"] == "creme" and i["quand"] == "debut":
            alertes.append(f"crème avant la pression : {i['t']}")
        if i.get("mousse") and i["quand"] == "debut":
            notes.append("mousse:" + i["nom"])

    if not any(i["type"] == "assaisonnement" and i.get("qte") for i in ing):
        if recette.get("sel_justifie"):
            notes.append("sans_sel")
        else:
            erreurs.append("pas de quantité de sel indiquée")

    return erreurs, alertes, notes, round(v_debut, 2), round(v_total, 2)


def temps_mode(recette, prefixe):
    return sum(e.get("duree_min", 0) for e in recette["etapes"] if est_mode(e, prefixe))


def temps_pression(recette):
    return temps_mode(recette, "sous pression")


def temps_vapeur(recette):
    return temps_mode(recette, "vapeur")


def markdown_recette(r):
    erreurs, alertes, notes, v_debut, v_total = controler(r)
    tp, tv = temps_pression(r), temps_vapeur(r)
    lignes = [f"### {r['nom']}", ""]
    entete = f"{r['portions']} personnes · préparation {r['prepa_min']} min"
    cuissons = []
    if tp:
        cuissons.append(f"{tp} min sous pression")
    if tv:
        cuissons.append(f"{tv} min à la vapeur")
    if cuissons:
        entete += " · " + " et ".join(cuissons) + ", plus la montée et la descente en pression"
    entete += " · statut : à tester"
    lignes += [entete, ""]
    lignes += ["**Ingrédients**", ""]
    for i in r["ingredients"]:
        suffixe = {"fin": " (après la pression)", "milieu": " (au deuxième temps)"}.get(i["quand"], "")
        lignes.append(f"- {i['t']}{suffixe}")
    lignes += ["", "**Étapes**", ""]
    for n, e in enumerate(r["etapes"], 1):
        duree = f", {e['duree_min']} min" if e.get("duree_min") else ""
        lignes.append(f"{n}. **{e['mode']}{duree}** : {e['texte']}")
    lignes += ["", "**Points de vigilance**", ""]
    vig = list(r["vigilance"])
    if "mini_liquide" in notes:
        vig.append("Cookeo Mini : diviser les ingrédients par deux, mais garder au moins 20 cl de liquide.")
    for v in vig:
        lignes.append(f"- {v}")
    lignes += ["", "Recoupée avec : " + ", ".join(f"[{s['nom']}]({s['url']})" for s in r["sources"]) + "."]
    return "\n".join(lignes)


def rapport(recettes):
    lignes = []
    ok = True
    for r in recettes:
        erreurs, alertes, notes, v_debut, v_total = controler(r)
        etat = "OK" if not erreurs else "ERREUR"
        if erreurs:
            ok = False
        lignes.append(f"{etat:6} {r['id']:28} liquide={liquide_debut_ml(r['ingredients']):5.0f} ml "
                      f"volume={v_total:4.2f} L pression={temps_pression(r):3d} min vapeur={temps_vapeur(r):3d} min")
        for e in erreurs:
            lignes.append(f"       ERREUR : {e}")
        for a in alertes:
            lignes.append(f"       alerte : {a}")
        for n in notes:
            lignes.append(f"       note   : {n}")
    return ok, "\n".join(lignes)


def export_json(recettes, chemin):
    sortie = []
    for r in recettes:
        erreurs, alertes, notes, v_debut, v_total = controler(r)
        sortie.append({
            "id": r["id"],
            "nom": r["nom"],
            "categorie": r["categorie"],
            "serie": r.get("serie", 1),
            "resume": r.get("resume"),
            "portions": r["portions"],
            "modele_reference": "Cookeo 6 L, cuisson sous pression par défaut",
            "preparation_min": r["prepa_min"],
            "pression_min": temps_pression(r),
            "vapeur_min": temps_vapeur(r),
            "statut": "a_tester",
            "ingredients": [dict({k: i.get(k) for k in ("qte", "unite", "nom", "t", "g", "ml", "quand", "type",
                                                        "mousse", "absorbe")}, gonfle=gonfle(i))
                            for i in r["ingredients"]],
            "etapes": r["etapes"],
            "vigilance": r["vigilance"],
            "controles": {
                "liquide_avant_pression_ml": liquide_debut_ml(r["ingredients"]),
                "volume_estime_l": v_total,
                "volume_sous_pression_l": round(volume_litres(r["ingredients"], ("debut", "milieu")), 2),
                "aliments_qui_gonflent": any(gonfle(i) for i in r["ingredients"]),
                "alertes": alertes,
                "mini_garder_20cl": "mini_liquide" in notes,
                "sans_sel_justifie": r.get("sel_justifie"),
            },
            "sources": r["sources"],
        })
    with open(chemin, "w", encoding="utf-8") as f:
        json.dump(sortie, f, ensure_ascii=False, indent=2)
