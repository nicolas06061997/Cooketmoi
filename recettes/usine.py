"""Usine à recettes : référentiel des temps sourcés et constructeurs par famille de plats.

Chaque recette produite ici prend son temps sous pression dans le référentiel REF,
puis passe les mêmes contrôles automatiques que les recettes écrites à la main (moteur.py).
"""
from donnees import I, E, S

S2 = {
    "dubocalalassiette_saute_porc": {"nom": "Du bocal à l'assiette, sauté de porc au Cookeo",
                                     "url": "https://dubocalalassiette.fr/blog/saute-de-porc-cookeo-champignon/"},
    "dubocalalassiette_porc_chorizo": {"nom": "Du bocal à l'assiette, porc au chorizo au Cookeo",
                                       "url": "https://dubocalalassiette.fr/blog/porc-au-chorizo-cookeo/"},
    "dubocalalassiette_porc_cidre": {"nom": "Du bocal à l'assiette, porc au cidre au Cookeo",
                                     "url": "https://dubocalalassiette.fr/blog/porc-au-cidre-cookeo/"},
    "umvie_saute_porc": {"nom": "Umvie, sauté de porc au Cookeo",
                         "url": "https://umvie.com/recette-facile-saute-de-porc-au-cookeo-en-30-minutes/"},
    "umvie_navarin": {"nom": "Umvie, navarin d'agneau au Cookeo",
                      "url": "https://umvie.com/recette-facile-de-navarin-dagneau-au-cookeo/"},
    "instantpot_tajine_agneau": {"nom": "Instant Pot, tajine d'agneau sous pression",
                                 "url": "https://instantpot.com/fr/blogs/recipes/moroccan-lamb-tajine"},
    "dubocalalassiette_lapin": {"nom": "Du bocal à l'assiette, lapin au Cookeo",
                                "url": "https://dubocalalassiette.fr/blog/cuisson-lapin-cookeo/"},
    "dubocalalassiette_lapin_cuisses": {"nom": "Du bocal à l'assiette, cuisses de lapin au Cookeo",
                                        "url": "https://dubocalalassiette.fr/blog/temps-de-cuisson-cuisse-de-lapin-cookeo/"},
    "umvie_lapin": {"nom": "Umvie, lapin au Cookeo",
                    "url": "https://umvie.com/decouvrez-la-meilleure-recette-de-lapin-au-cookeo/"},
    "moulinex_dahl": {"nom": "Moulinex, dahl de lentilles corail et carottes",
                      "url": "https://www.moulinex.be/nl/recepten/detail/PRO/dahl+lentilles+corail+et+carottes/2436686"},
    "dubocalalassiette_corail": {"nom": "Du bocal à l'assiette, cuisson des lentilles corail",
                                 "url": "https://dubocalalassiette.fr/blog/lentilles-roses-cuisson/"},
    "dubocalalassiette_corail_cookeo": {"nom": "Du bocal à l'assiette, lentilles corail au Cookeo",
                                        "url": "https://dubocalalassiette.fr/blog/cuisson-lentilles-corail-cookeo/"},
    "dubocalalassiette_lentilles_trempage": {"nom": "Du bocal à l'assiette, lentilles vertes au Cookeo",
                                             "url": "https://dubocalalassiette.fr/blog/faut-il-faire-tremper-les-lentilles-vertes-avant-cuisson/"},
    "dubocalalassiette_equivalence": {"nom": "Du bocal à l'assiette, temps des légumes à l'autocuiseur",
                                      "url": "https://dubocalalassiette.fr/blog/equivalence-temps-de-cuisson-cocotte-minute/"},
    "umvie_cocotte": {"nom": "Umvie, temps de cuisson au Cookeo",
                      "url": "https://umvie.com/cocotte-minute-et-cookeo-temps-de-cuisson/"},
    "selectra_seb": {"nom": "Selectra, temps du livret SEB",
                     "url": "https://selectra.info/energie/actualites/marche/autocuiseur-cocotte-minute-economie-cuisson"},
    "notice_cookeo_douce": {"nom": "notice Cookeo, cuisson douce pour les poissons",
                            "url": "https://media-prod-eu-1.mirakl.net/SOURCE/0e0730ea3c2a43208b6bf074269dbc72"},
    "instantpot_caramel": {"nom": "Instant Pot, crèmes au caramel sous pression",
                           "url": "https://instantpot.com/fr/blogs/recipes/caramel-bowls"},
    "moulinex_flan": {"nom": "Moulinex, flan caramel",
                      "url": "https://www.moulinex.be/fr/recette/detail/PRO/flan-caramel/2834540"},
    "moulinex_fondant_express": {"nom": "Moulinex, fondant au chocolat express",
                                 "url": "https://www.moulinex.fr/recipe/detail/PRO/Fondant+au+chocolat+express/2491638"},
    "dubocalalassiette_desserts": {"nom": "Du bocal à l'assiette, desserts au Cookeo",
                                   "url": "https://dubocalalassiette.fr/blog/recette-dessert-cookeo-sans-moule/"},
}

VIANDE = "Si la viande résiste, 5 à 10 min de plus sous pression."
OS = "Le jus qui coule près de l'os doit être clair ; sinon, 3 min de plus."
COEUR = "Un morceau coupé en deux doit être blanc à cœur ; sinon, 2 min de plus."

# clé : (minutes retenues, libellé, fourchette relevée, sources, test de cuisson)
REF = {
    "boeuf": (45, "le bœuf à mijoter (joue, paleron)", "35 à 50 min",
              [S["moulinex_gege"], S["moulinex_boeuf_carottes"]], VIANDE),
    "porc": (20, "l'échine de porc en cubes de 4 cm", "10 à 40 min",
             [S2["dubocalalassiette_saute_porc"], S2["dubocalalassiette_porc_chorizo"], S2["umvie_saute_porc"],
              S2["dubocalalassiette_porc_cidre"]], VIANDE),
    "agneau": (25, "l'épaule d'agneau en cubes de 4 cm", "25 à 30 min",
               [S2["umvie_navarin"], S2["instantpot_tajine_agneau"]], VIANDE),
    "veau": (25, "l'épaule de veau en cubes de 4 cm", "18 à 25 min",
             [S["croq_blanquette"], S["demotivateur_15"]], VIANDE),
    "lapin": (20, "le lapin en morceaux", "20 à 25 min",
              [S2["dubocalalassiette_lapin"], S2["dubocalalassiette_lapin_cuisses"], S2["umvie_lapin"]],
              "La chair doit se détacher de l'os ; sinon, 5 min de plus."),
    "cuisses": (15, "les cuisses de poulet coupées en deux", "13 à 15 min",
                [S["croq_basquaise"], S["demotivateur_15"], S["croq_20min"]], OS),
    "morceaux": (10, "le poulet désossé en morceaux de 4 cm", "8 à 10 min",
                 [S["croq_20min"], S["platetrecette"]], COEUR),
    "dinde": (10, "la dinde en dés de 3 cm", "8 à 10 min", [S["croq_20min"], S["platetrecette"]], COEUR),
    "pates": (5, "les pâtes à 10 ou 11 min sur le paquet", "5 à 8 min",
              [S["croq_20min"], S["moulinex_bolo_onepot"]], ""),
    "risotto": (10, "le riz à risotto", "10 à 12 min", [S["croq_20min"], S["moulinex_risotto_chorizo"]], ""),
}


def A(c, t, qte, unite, nom, **kw):
    d = I(t, qte, unite, nom, **kw)
    d["c"] = c
    return d


def L(c, t, ml, nom, mousse=False, quand="debut"):
    return A(c, t, ml / 10, "cl", nom, ml=ml, type="liquide", mousse=mousse, quand=quand)


def G(c, t, g, nom, quand="debut", unite="g", qte=None, absorbe=False, type="solide", mousse=False):
    return A(c, t, qte if qte is not None else g, unite, nom, g=g, quand=quand, absorbe=absorbe, type=type,
             mousse=mousse)


def P(c, t, n, nom, g, quand="debut"):
    return A(c, t, n, "pièce", nom, g=g, quand=quand)


def X(c, t, nom, quand="debut"):
    return A(c, t, 1, "pièce", nom, type="epice", quand=quand)


def C(c, t, ml, nom):
    return A(c, t, ml / 10, "cl", nom, ml=ml, type="creme", quand="fin", mousse=True)


def SEL(t="1 c. à café de sel et du poivre", qte=1, unite="c. à café", quand="debut"):
    return A("le sel", t, qte, unite, "sel", type="assaisonnement", quand=quand)


def HUILE(t="1 c. à soupe d'huile"):
    return A("l'huile", t, 1, "c. à soupe", "huile", g=10)


def liste(items):
    noms = [i["c"] for i in items if i.get("c")]
    if not noms:
        return ""
    return noms[0] if len(noms) == 1 else ", ".join(noms[:-1]) + " et " + noms[-1]


def cap(s):
    return s[:1].upper() + s[1:]


def vig_auto(ing):
    lignes = []
    for i in ing:
        if i["quand"] == "fin" and i["type"] == "creme":
            lignes.append(f"Ajouter {i['c']} seulement après la pression : sous pression, les produits laitiers "
                          "accrochent et peuvent déborder.")
        elif i["quand"] == "fin" and "coco" in i["nom"]:
            lignes.append(f"Ajouter {i['c']} seulement après la pression : comme la crème, il accroche et mousse.")
        elif i["quand"] == "debut" and i.get("mousse") and i["type"] == "liquide":
            lignes.append(f"{cap(i['c'])} peut mousser : ne pas dépasser la quantité indiquée.")
    return list(dict.fromkeys(lignes))


def uniques(sources):
    vus, out = set(), []
    for s in sources:
        if s["url"] not in vus:
            vus.add(s["url"])
            out.append(s)
    return out


def besoin_notice(ing):
    return any((i["quand"] == "fin" and (i["type"] == "creme" or "coco" in i["nom"]))
               or (i["quand"] == "debut" and i.get("mousse")) for i in ing)


SERIE2 = []


def ajouter(r, resume):
    r["serie"] = 2
    r["resume"] = resume
    SERIE2.append(r)


def mijote(id, nom, resume, coupe, viande, arom, liq, debut=(), fin=(), finir=(), deux=None, sel=None,
           farine=False, vig=(), src=(), cat="Plats mijotés", portions=4, prepa=20, sel_justifie=None):
    t, label, plage, rsrc, test = REF[coupe]
    ing = [viande, HUILE()]
    if farine:
        ing.append(A("la farine", "1 c. à soupe de farine", 1, "c. à soupe", "farine", g=10))
    ing += list(arom) + list(liq) + list(debut)
    if sel is not False:
        ing.append(sel or SEL())
    if deux:
        ing += deux[0]
    ing += list(fin)
    et = [E("Dorer", ("Rouler la viande dans la farine. " if farine else "")
            + f"Faire dorer {viande['c']} dans l'huile en deux fois, 4 à 5 min par fournée, sans tasser. Retirer.", 10),
          E("Dorer", f"Faire revenir {liste(arom)}.", 3)]
    reste = list(liq[1:]) + list(debut)
    txt = f"Verser {liq[0]['c']} et gratter le fond pour décoller les sucs. Remettre {viande['c']}"
    if reste:
        txt += f", ajouter {liste(reste)}"
    txt += (", saler et poivrer" if sel is not False else ", poivrer") + ", puis bien mélanger."
    et += [E("Avant de fermer", txt), E("Sous pression", "Fermer et lancer la cuisson.", t)]
    if deux:
        et += [E("Avant de refermer", f"Ouvrir quand la pression est retombée et ajouter {liste(deux[0])}."),
               E("Sous pression", "Refermer et poursuivre la cuisson.", deux[1])]
    et += [E(*f) for f in finir] or [E("Finir", "Goûter et rectifier l'assaisonnement.")]
    vigs = [f"Temps retenu pour {label} : {t} min ; les recettes consultées vont de {plage}. {test}"]
    vigs += vig_auto(ing) + list(vig)
    srcs = uniques(rsrc + ([S["notice"]] if besoin_notice(ing) else []) + list(src))
    r = {"id": id, "nom": nom, "categorie": cat, "portions": portions, "prepa_min": prepa,
         "ingredients": ing, "etapes": et, "vigilance": vigs, "sources": srcs}
    if sel_justifie:
        r["sel_justifie"] = sel_justifie
    ajouter(r, resume)


def onepot(id, nom, resume, base, eau, pates, debut=(), dessus=(), fin=(), finir=(), sel=None, vig=(), src=()):
    t, label, plage, rsrc, _ = REF["pates"]
    ing = [HUILE("1 c. à soupe d'huile d'olive")] + list(base) + [eau] + list(debut) + [pates] + list(dessus)
    ing += [sel or SEL()] + list(fin)
    et = [E("Dorer", f"Faire revenir {liste(base)} dans l'huile.", 5)] if base else []
    txt = f"Verser {eau['c']} et gratter soigneusement le fond."
    if debut:
        txt += f" Ajouter {liste(debut)}."
    txt += f" Saler, poivrer, puis ajouter {pates['c']} en les enfonçant dans le liquide."
    if dessus:
        txt += f" Verser {liste(dessus)} par-dessus, sans mélanger."
    et += [E("Avant de fermer", txt),
           E("Sous pression", "Fermer et lancer la cuisson (6 min pour des pâtes à 12 min sur le paquet).", t)]
    et += [E(*f) for f in finir]
    vigs = ["Les pâtes boivent le liquide : bien gratter le fond avant de fermer et ne pas réduire l'eau, sinon "
            "l'erreur 24 guette.",
            f"Temps retenu : {t} min ; les recettes Cookeo consultées cuisent les pâtes de {plage}."]
    if dessus:
        vigs.append("Les tomates sont versées en dernier, sans mélanger, pour limiter le risque qu'elles accrochent.")
    vigs += vig_auto(ing) + list(vig)
    srcs = uniques(rsrc + [S["dubocalalassiette_pates"], S["mesdepanneurs_24"]]
                   + ([S["notice"]] if besoin_notice(ing) else []) + list(src))
    ajouter({"id": id, "nom": nom, "categorie": "Pâtes et riz", "portions": 4, "prepa_min": 15,
             "ingredients": ing, "etapes": et, "vigilance": vigs, "sources": srcs}, resume)


def risotto(id, nom, resume, garniture=(), debut=(), fin=(), finir=(), oignon="1 oignon (150 g), haché finement",
            vig=(), src=()):
    t, label, plage, rsrc, _ = REF["risotto"]
    oi = P("l'échalote" if "échalote" in oignon else "l'oignon", oignon, 1, "oignon", 150)
    riz = G("le riz", "250 g de riz à risotto (arborio), sans le rincer", 250, "riz arborio", absorbe=True)
    vin = L("le vin", "10 cl de vin blanc sec", 100, "vin blanc sec", mousse=True)
    bouillon = L("le bouillon", "65 cl d'eau chaude avec 1 cube de bouillon de légumes", 650, "eau")
    ing = [HUILE("1 c. à soupe d'huile d'olive"), oi] + list(garniture) + [riz, vin, bouillon] + list(debut)
    ing += [SEL("½ c. à café de sel (le bouillon est salé) et du poivre", 0.5)] + list(fin)
    et = [E("Dorer", f"Faire revenir {liste([oi] + list(garniture))} dans l'huile.", 4),
          E("Dorer", "Ajouter le riz et le remuer 2 min, jusqu'à ce que les grains deviennent translucides sur les "
                     "bords. Verser le vin et gratter le fond.", 3),
          E("Avant de fermer", "Verser le bouillon" + (f", ajouter {liste(debut)}" if debut else "")
            + ", saler, poivrer, puis bien mélanger en décollant tout ce qui accroche au fond."),
          E("Sous pression", "Fermer et lancer la cuisson.", t)]
    et += [E(*f) for f in finir]
    vigs = [f"Temps retenu : {t} min ; les recettes Cookeo consultées donnent {plage}. Le risotto épaissit en "
            "refroidissant.",
            "Garder trois fois le poids du riz en liquide : le riz boit beaucoup, et un manque de liquide peut "
            "provoquer l'erreur 24."]
    vigs += vig_auto(ing) + list(vig)
    srcs = uniques(rsrc + [S["mesdepanneurs_24"]] + ([S["notice"]] if besoin_notice(ing) else []) + list(src))
    ajouter({"id": id, "nom": nom, "categorie": "Pâtes et riz", "portions": 4, "prepa_min": 15,
             "ingredients": ing, "etapes": et, "vigilance": vigs, "sources": srcs}, resume)


SOUPE = {
    "dense": ("Les soupes Cookeo consultées cuisent de 10 à 15 min sous pression ; {t} min suffisent pour des "
              "légumes en morceaux de 2 à 3 cm.", [S["croq_butternut"], S["moulinex_potimarron"]]),
    "tendre": ("Ces légumes cuisent en 2 à 5 min sous pression d'après les tableaux Cookeo ; {t} min les rendent "
               "assez tendres pour être mixés.", [S["dubocalalassiette_legumes"], S["croq_butternut"]]),
    "corail": ("Les lentilles corail cuisent en 5 à 10 min sous pression et se défont dans la soupe : c'est voulu.",
               [S2["moulinex_dahl"], S2["dubocalalassiette_corail_cookeo"]]),
}


def soupe(id, nom, resume, arom, legumes, liquide, t, fin=(), fin_txt="", genre="dense", sel=None, vig=(), src=(),
          cat="Légumineuses et soupes"):
    txt_ref, rsrc = SOUPE[genre]
    beurre = [A("le beurre", "1 c. à soupe de beurre", 1, "c. à soupe", "beurre", g=15)] if arom else []
    ing = beurre + list(arom) + list(legumes) + [liquide]
    ing += [sel or SEL("1 pincée de sel (le bouillon est salé) et du poivre", 1, "pincée")] + list(fin)
    et = [E("Dorer", f"Faire fondre {liste(arom)} dans le beurre.", 4)] if arom else []
    et += [E("Avant de fermer", f"Ajouter {liste(legumes)} et {liquide['c']}, saler et poivrer. Vérifier que la "
                                "cuve n'est pas remplie au-delà du repère maximum."),
           E("Sous pression", "Fermer et lancer la cuisson.", t),
           E("Finir", "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir. " + fin_txt
             + "Mixer sans racler le fond ni les parois de la cuve, ou dans un blender rempli à moitié au plus. "
               "Goûter.")]
    vigs = [txt_ref.format(t=t),
            "Rester sous la capacité utile de 4 L d'un Cookeo de 6 L : une cuve trop remplie fait sortir vapeur et "
            "soupe. Rallonger avec de l'eau chaude après la cuisson si besoin.",
            "Par précaution, ne pas racler le revêtement antiadhésif de la cuve avec la lame du mixeur."]
    vigs += vig_auto(ing) + list(vig)
    srcs = uniques(rsrc + [S["notice"], S["darty_vapeur_sauce"], S["auchan_cuve"]] + list(src))
    ajouter({"id": id, "nom": nom, "categorie": cat, "portions": 4, "prepa_min": 15,
             "ingredients": ing, "etapes": et, "vigilance": vigs, "sources": srcs}, resume)


def libre(id, nom, resume, cat, ing, et, vig, src, portions=4, prepa=15, sel_justifie=None):
    r = {"id": id, "nom": nom, "categorie": cat, "portions": portions, "prepa_min": prepa,
         "ingredients": ing, "etapes": et, "vigilance": list(vig) + vig_auto(ing), "sources": uniques(src)}
    if sel_justifie:
        r["sel_justifie"] = sel_justifie
    ajouter(r, resume)
