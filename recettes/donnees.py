"""Recettes Cookeo : versions originales, recoupées sur plusieurs sources (voir 'sources')."""


def I(t, qte, unite, nom, g=None, ml=None, type="solide", quand="debut", mousse=False, absorbe=False):
    return {"t": t, "qte": qte, "unite": unite, "nom": nom, "g": g, "ml": ml,
            "type": type, "quand": quand, "mousse": mousse, "absorbe": absorbe}


def E(mode, texte, duree_min=None):
    e = {"mode": mode, "texte": texte}
    if duree_min:
        e["duree_min"] = duree_min
    return e


S = {
    "moulinex_gege": {"nom": "Moulinex, Bourguignon by Gégé",
                      "url": "https://www.moulinex.be/fr/recette/detail/PRO/Bourguignon+by+G%C3%A9g%C3%A9/1600706"},
    "moulinex_boeuf_carottes": {"nom": "Moulinex, Bœuf carottes fondant",
                                "url": "https://www.moulinex.fr/recipe/detail/PRO/Boeuf+carottes+fondant/250933"},
    "darty_bourguignon": {"nom": "forum Darty, bourguignon",
                          "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/PETITE-QUESTION-SUR-LE-BOEUF-BOURGUIGNON/1854164/264770"},
    "croq_carbonade": {"nom": "Croq'Kilos, carbonade et avis",
                       "url": "https://www.croq-kilos.com/nos-recettes/carbonade-flamande?page=1"},
    "demotivateur_15": {"nom": "Demotivateur, 15 recettes Cookeo",
                        "url": "https://www.demotivateur.fr/food/15-recettes-cookeo-faciles-a-faire-a-la-maison-28962"},
    "testachats": {"nom": "Test-Achats",
                   "url": "https://www.test-achats.be/electromenager/multicuiseurs/news/moulinex-cookeo-une-intelligence-limitee"},
    "croq_blanquette": {"nom": "Croq'Kilos, blanquette au Cookeo",
                        "url": "https://www.croq-kilos.com/actus/recette-de-blanquette-de-veau-au-cookeo"},
    "rtbf_boulets": {"nom": "RTBF, recette du Gay Boulet",
                     "url": "https://www.rtbf.be/article/connaissez-vous-la-meilleure-recette-des-boulets-a-la-liegeoise-10539712"},
    "instantpot_boulettes": {"nom": "Instant Pot, boulettes sous pression",
                             "url": "https://instantpot.com/fr/blogs/recipes/meatball-sliders"},
    "croq_20min": {"nom": "Croq'Kilos, 10 recettes Cookeo",
                   "url": "https://www.croq-kilos.com/actus/10-recettes-au-cookeo-pretes-en-moins-de-20-minutes"},
    "platetrecette": {"nom": "Plat et Recette, poulet aux champignons",
                      "url": "https://platetrecette.com/saute-de-poulet-aux-lardons-et-champignons"},
    "umvie_waterzooi": {"nom": "Umvie, waterzooi au Cookeo",
                        "url": "https://umvie.com/recette-facile-de-waterzooi-de-poulet-au-cookeo/"},
    "croq_basquaise": {"nom": "Croq'Kilos, avis sur le poulet basquaise",
                       "url": "https://www.croq-kilos.com/nos-recettes/poulet-basquaise?page=2"},
    "darty_erreur24": {"nom": "forum Darty, erreur 24",
                       "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/ERREUR-24/1091329/264770"},
    "notice": {"nom": "notice Cookeo",
               "url": "https://www.electrodepot.fr/media/wysiwyg/page/international/notice/pdf/N10020264.pdf"},
    "croq_petitsale": {"nom": "Croq'Kilos, petit salé aux lentilles et avis",
                       "url": "https://www.croq-kilos.com/nos-recettes/petit-sale-aux-lentilles"},
    "croq_petitsale_avis": {"nom": "Croq'Kilos, autres avis sur le petit salé",
                            "url": "https://www.croq-kilos.com/nos-recettes/petit-sale-aux-lentilles?page=3"},
    "croq_butternut": {"nom": "Croq'Kilos, soupe butternut au Cookeo",
                       "url": "https://www.croq-kilos.com/actus/soupe-butternut-simple-plaisir-pour-lautomne"},
    "croq_desserts": {"nom": "Croq'Kilos, 10 desserts au Cookeo",
                      "url": "https://www.croq-kilos.com/actus/10-desserts-a-faire-au-cookeo"},
    "moulinex_risotto_chorizo": {"nom": "Moulinex, risotto chorizo champignons",
                                 "url": "https://www.moulinex.be/fr/recette/detail/PRO/risotto-chorizo-champignons/1032112"},
    "moulinex_risotto_chevre": {"nom": "Moulinex, risotto champignons et chèvre",
                                "url": "https://www.moulinex.be/nl/recipe/detail/PRO/risotto-aux-champignons-et-chevre/2944285"},
    "moulinex_bolo_onepot": {"nom": "Moulinex, one pot pasta bœuf bolognaise",
                             "url": "https://www.moulinex.be/fr/recette/detail/PRO/One+pot+pasta+b%C5%93uf+bolognaise/233643"},
    "moulinex_pates_bolo": {"nom": "Moulinex, pâtes façon bolognaise",
                            "url": "https://www.moulinex.be/nl/recipe/detail/PRO/pates-facon-bolognaise/412065"},
    "moulinex_chili": {"nom": "Moulinex, chili con carne chorizo",
                       "url": "https://www.moulinex.be/nl/recipe/detail/PRO/Chili+con+carne+chorizo/872017"},
    "moulinex_potimarron": {"nom": "Moulinex, velouté potimarron",
                            "url": "https://www.moulinex.fr/recipe/detail/PRO/veloute-potimarron/262807"},
    "moulinex_compote_rhubarbe": {"nom": "Moulinex, compote pommes et rhubarbe",
                                  "url": "https://www.moulinex.be/nl/recipe/detail/PRO/Compote+pommes+et+rhubarbe/1845652"},
    "moulinex_fondant_delphine": {"nom": "Moulinex, fondant au chocolat en 14 min",
                                  "url": "https://www.moulinex.be/fr/recipe/detail/PRO/Fondant+au+chocolat/688963"},
    "moulinex_fondant_v3": {"nom": "Moulinex, fondant au chocolat pour Cookeo V3",
                            "url": "https://www.moulinex.be/fr/recipe/detail/PRO/fondant-au-chocolat/2676358"},
    "moulinex_fondant_satsouki": {"nom": "Moulinex, gâteau fondant au chocolat de 18 à 25 min",
                                  "url": "https://www.moulinex.be/fr/recette/detail/PRO/gateau-fondant-au-chocolat-%F0%9F%8D%AB/950221"},
    "moulinex_fondant_danielle": {"nom": "Moulinex, gâteau fondant au chocolat en 40 min",
                                  "url": "https://www.moulinex.be/fr/recipe/detail/PRO/gateau-fondant-au-chocolat/915833"},
    "moulinex_fondant_gwen": {"nom": "Moulinex, fondant au chocolat, moule de 18 cm au plus",
                              "url": "https://www.moulinex.be/fr/recipe/detail/PRO/fondant-au-chocolat/347932"},
    "demotivateur_riz": {"nom": "Demotivateur, cuisson du riz au Cookeo",
                         "url": "https://www.demotivateur.fr/food/bien-reussir-la-cuisson-du-riz-au-cookeo-29127"},
    "demotivateur_simples": {"nom": "Demotivateur, 15 recettes Cookeo ultra simples",
                             "url": "https://www.demotivateur.fr/food/15-recettes-de-cookeo-ultra-simples-a-concocter-40213"},
    "demotivateur_meilleures": {"nom": "Demotivateur, 15 meilleures recettes Cookeo",
                                "url": "https://www.demotivateur.fr/food/15-meilleures-recettes-cookeo-a-decouvrir-28975"},
    "dubocalalassiette_riz": {"nom": "Du bocal à l'assiette, cuisson du riz au Cookeo",
                              "url": "https://dubocalalassiette.fr/blog/temps-cuisson-riz-cookeo/"},
    "dubocalalassiette_pates": {"nom": "Du bocal à l'assiette, pâtes au Cookeo",
                                "url": "https://dubocalalassiette.fr/blog/pate-au-cookeo-recette/"},
    "dubocalalassiette_lentilles": {"nom": "Du bocal à l'assiette, cuisson des lentilles vertes",
                                    "url": "https://dubocalalassiette.fr/blog/cuisson-lentilles-vertes-cocotte-minute-seb/"},
    "dubocalalassiette_pdt_carottes": {"nom": "Du bocal à l'assiette, pommes de terre et carottes au Cookeo",
                                       "url": "https://dubocalalassiette.fr/blog/recette-pomme-de-terre-carotte-en-sauce-cookeo/"},
    "dubocalalassiette_vapeur": {"nom": "Du bocal à l'assiette, cuisson vapeur au Cookeo",
                                 "url": "https://dubocalalassiette.fr/blog/temps-de-cuisson-vapeur-cookeo/"},
    "dubocalalassiette_ratatouille": {"nom": "Du bocal à l'assiette, ratatouille au Cookeo",
                                      "url": "https://dubocalalassiette.fr/blog/ratatouille-viande-cookeo/"},
    "dubocalalassiette_legumes": {"nom": "Du bocal à l'assiette, temps de cuisson des légumes",
                                  "url": "https://dubocalalassiette.fr/blog/temps-cuisson-carotte-cookeo-sous-pression/"},
    "dubocalalassiette_compote": {"nom": "Du bocal à l'assiette, compote au Cookeo",
                                  "url": "https://dubocalalassiette.fr/blog/temps-de-cuisson-pomme-cookeo/"},
    "umvie_saumon": {"nom": "Umvie, recettes de saumon au Cookeo",
                     "url": "https://umvie.com/decouvrez-les-meilleures-recettes-de-saumon-au-cookeo/"},
    "rtbf_stoemp_chef": {"nom": "RTBF, le stoemp d'un chef",
                         "url": "https://www.rtbf.be/article/que-cuisinent-nos-chefs-en-confinement-du-stoemp-reconfort-10624874"},
    "vikidia_stoemp": {"nom": "Vikidia, le stoemp",
                       "url": "https://fr.vikidia.org/wiki/Stoemp"},
    "ediblevermont_stoemp": {"nom": "Edible Vermont, stoemp aux carottes",
                             "url": "https://ediblevermont.ediblecommunities.com/recipes/belgian-stoemp-aux-carottes"},
    "mesdepanneurs_24": {"nom": "MesDépanneurs, code erreur 24",
                         "url": "https://www.mesdepanneurs.fr/blog/code-erreur-24-cookeo"},
    "darty_riz": {"nom": "forum Darty, cuisson du riz au Cookeo",
                  "url": "https://sav.darty.com/forum/SEB/CE704110/CUISSON-DU-RIZ/3915667/382773"},
    "darty_lentilles": {"nom": "forum Darty (Companion), lentilles encore dures",
                        "url": "https://sav.darty.com/forum/MOULINEX/CUISINE-COMPANION/LENTILLES/1111555/310189"},
    "darty_vapeur_sauce": {"nom": "forum Darty, vapeur et sauce partout",
                           "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/VAPEUR-ET-SAUCE-PARTOUT/4022606/264770"},
    "darty_saumon_panier": {"nom": "forum Darty (Companion), pavés de saumon dans le panier",
                            "url": "https://sav.darty.com/forum/MOULINEX/CUISINE-COMPANION/PAVE-DE-SAUMON-AU-PESTO/2031054/310189"},
    "darty_trop_liquide": {"nom": "forum Darty, trop de liquide en fin de cuisson",
                           "url": "https://sav.darty.com/forum/MOULINEX/CE851100-COOKEO/CUISSON-RAPIDE/3201734/480545"},
    "darty_rizaulait_debord": {"nom": "forum Darty, débordement d'un riz au lait",
                               "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/COOKEO-BLOQUE-EN-PRECHAUFFAGE--/1582022/264770"},
    "darty_sortie_vapeur": {"nom": "forum Darty, jus sorti par la valve",
                            "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/PROBLEME-DE-SORTIE-DE-LA-VAPEUR/2674017/264770"},
    "darty_quantite": {"nom": "forum Darty, quantité de liquide",
                       "url": "https://sav.darty.com/forum/MOULINEX/COOKEO-CUISEUR-VAPEUR/QUANTITE-DE-LIQUIDE/2001011/264770"},
    "electroguide_rizaulait": {"nom": "Electroguide, lait qui coule pendant un riz au lait",
                               "url": "https://www.electroguide.com/communaute/space/robot-de-cuisine/post/probleme-infiltration-de-graisse-cookeo"},
    "auchan_cuve": {"nom": "Auchan, cuve Cookeo à revêtement antiadhésif",
                    "url": "https://www.auchan.fr/moulinex-cuve-6-litres-xa605011-pour-cookeo/pr-C1041401"},
}

RECETTES = []

# ---------------------------------------------------------------- Plats mijotés

RECETTES.append({
    "id": "boeuf-bourguignon", "nom": "Bœuf bourguignon", "categorie": "Plats mijotés",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("800 g de joue de bœuf ou de paleron, en cubes de 4 à 5 cm", 800, "g", "joue de bœuf ou paleron", g=800),
        I("2 c. à soupe de farine", 2, "c. à soupe", "farine", g=20),
        I("1 c. à soupe d'huile", 1, "c. à soupe", "huile", g=10),
        I("150 g de lardons fumés", 150, "g", "lardons fumés", g=150),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 gousses d'ail, écrasées", 2, "pièce", "ail", g=10),
        I("2 carottes (250 g), en rondelles de 2 cm", 2, "pièce", "carotte", g=250),
        I("250 g de champignons de Paris, en quartiers", 250, "g", "champignons de Paris", g=250),
        I("25 cl de vin rouge", 25, "cl", "vin rouge", ml=250, type="liquide", mousse=True),
        I("15 cl d'eau avec 1 c. à soupe de fond de veau", 15, "cl", "eau", ml=150, type="liquide"),
        I("1 bouquet garni", 1, "pièce", "bouquet garni", type="epice"),
        I("1 c. à café rase de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Rouler la viande dans la farine. Chauffer l'huile, puis dorer la viande en deux fois, "
                   "5 min par fournée, sans la tasser. La retirer.", 10),
        E("Dorer", "Faire revenir les lardons, l'oignon et l'ail.", 3),
        E("Avant de fermer", "Verser le vin et l'eau avec le fond de veau, puis gratter le fond pour décoller les sucs. "
                             "Remettre la viande, ajouter les carottes, les champignons, le bouquet garni, le sel et "
                             "le poivre. Bien mélanger."),
        E("Sous pression", "Fermer et lancer la cuisson.", 45),
        E("Finir", "Quand la pression est retombée, ouvrir et goûter un morceau : s'il résiste, refermer pour 10 min "
                   "de plus. Si la sauce est trop liquide, la réduire 5 à 8 min en mode dorer, couvercle ouvert."),
    ],
    "vigilance": [
        "La joue et le paleron deviennent fondants ; un morceau trop maigre reste dur même en prolongeant la cuisson.",
        "Gratter le fond avant de fermer : des sucs collés peuvent déclencher l'erreur 24.",
        "Les 45 min se situent entre les 35 min d'une recette Moulinex et les 50 min d'une autre, très bien notée.",
    ],
    "sources": [S["moulinex_gege"], S["moulinex_boeuf_carottes"], S["darty_bourguignon"], S["testachats"]],
})

RECETTES.append({
    "id": "carbonnades-flamandes", "nom": "Carbonnades flamandes", "categorie": "Plats mijotés",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("1 kg de carbonnade de bœuf (paleron ou collier), en morceaux de 5 cm", 1000, "g", "carbonnade de bœuf", g=1000),
        I("1 c. à soupe de beurre et 1 c. à soupe d'huile", 2, "c. à soupe", "beurre et huile", g=25),
        I("2 gros oignons (400 g), émincés", 2, "pièce", "oignon", g=400),
        I("2 c. à soupe de cassonade brune", 2, "c. à soupe", "cassonade brune", g=25),
        I("1 c. à soupe de farine", 1, "c. à soupe", "farine", g=10),
        I("50 cl de bière brune belge", 50, "cl", "bière brune", ml=500, type="liquide", mousse=True),
        I("2 tranches de pain d'épices", 2, "pièce", "pain d'épices", g=60),
        I("1 c. à soupe de moutarde", 1, "c. à soupe", "moutarde", g=15),
        I("2 brins de thym et 1 feuille de laurier", 1, "pièce", "thym et laurier", type="epice"),
        I("1 c. à café rase de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Chauffer le beurre et l'huile, puis dorer la viande en trois fois, 4 min par fournée, sans la "
                   "tasser : elle doit colorer, pas bouillir. La retirer.", 12),
        E("Dorer", "Faire revenir les oignons avec la cassonade jusqu'à ce qu'ils soient bien dorés.", 6),
        E("Avant de fermer", "Saupoudrer de farine et mélanger 1 min. Verser la bière en grattant le fond. Remettre "
                             "la viande, ajouter le thym, le laurier, le sel et le poivre. Tartiner le pain d'épices "
                             "de moutarde et le poser sur le dessus."),
        E("Sous pression", "Fermer et lancer la cuisson.", 40),
        E("Finir", "Ouvrir quand la pression est retombée et mélanger : le pain d'épices fond et épaissit la sauce. "
                   "Si la viande résiste, 10 min de plus sous pression. Si la sauce est trop liquide, 5 à 10 min en "
                   "mode dorer, couvercle ouvert."),
    ],
    "vigilance": [
        "Lors du test de Test-Achats, des carbonnades pas assez dorées ont bouilli : dorer par petites quantités.",
        "La bière peut mousser : ne pas dépasser 50 cl et respecter le repère maximum de la cuve.",
        "Encore meilleures réchauffées le lendemain.",
    ],
    "sources": [S["croq_carbonade"], S["demotivateur_15"], S["testachats"]],
})

RECETTES.append({
    "id": "blanquette-de-veau", "nom": "Blanquette de veau", "categorie": "Plats mijotés",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("800 g d'épaule ou de tendron de veau, en cubes de 4 cm", 800, "g", "épaule ou tendron de veau", g=800),
        I("1 c. à soupe de beurre", 1, "c. à soupe", "beurre", g=15),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 carottes (250 g), en rondelles", 2, "pièce", "carotte", g=250),
        I("2 c. à soupe de farine", 2, "c. à soupe", "farine", g=20),
        I("10 cl de vin blanc sec", 10, "cl", "vin blanc sec", ml=100, type="liquide", mousse=True),
        I("25 cl d'eau avec 1 cube de bouillon de volaille", 25, "cl", "eau", ml=250, type="liquide"),
        I("1 bouquet garni", 1, "pièce", "bouquet garni", type="epice"),
        I("½ c. à café de sel (le bouillon est déjà salé) et du poivre", 0.5, "c. à café", "sel", type="assaisonnement"),
        I("250 g de champignons de Paris, en quartiers", 250, "g", "champignons de Paris", g=250, quand="fin"),
        I("15 cl de crème fraîche épaisse", 15, "cl", "crème fraîche épaisse", ml=150, type="creme", quand="fin", mousse=True),
        I("1 jaune d'œuf (facultatif) et le jus d'un demi-citron", 1, "pièce", "jaune d'œuf et citron", g=20, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Saisir la viande dans le beurre sans trop la colorer. La retirer.", 4),
        E("Dorer", "Faire revenir l'oignon et les carottes 3 min, saupoudrer de farine et mélanger 1 min. Verser le "
                   "vin et laisser réduire 1 min en grattant le fond.", 5),
        E("Avant de fermer", "Remettre la viande, verser le bouillon, ajouter le bouquet garni, le sel et le poivre. "
                             "Mélanger."),
        E("Sous pression", "Fermer et lancer la cuisson (20 min si les cubes font 3 cm).", 25),
        E("Dorer", "Ouvrir, retirer le bouquet garni, ajouter les champignons et laisser réduire, couvercle ouvert.", 5),
        E("Finir", "Passer en maintien au chaud. Mélanger la crème, le jaune d'œuf et le citron, puis les incorporer "
                   "sans faire bouillir."),
    ],
    "vigilance": [
        "Les champignons crus rendent de l'eau : les ajouter après la pression évite une sauce trop liquide.",
        "La crème et le jaune ne doivent pas bouillir, sinon le jaune fait des grumeaux.",
        "Les recettes Cookeo consultées vont de 18 à 20 min sous pression ; 25 min rendent les gros cubes plus fondants.",
    ],
    "sources": [S["croq_blanquette"], S["demotivateur_15"]],
})

RECETTES.append({
    "id": "boulets-liegeoise", "nom": "Boulets à la liégeoise", "categorie": "Plats mijotés",
    "portions": 4, "prepa_min": 30,
    "ingredients": [
        I("250 g de haché de bœuf et 550 g de haché de porc", 800, "g", "haché bœuf et porc", g=800),
        I("3 tranches de pain de mie trempées dans 10 cl de lait, puis pressées", 3, "pièce", "pain de mie trempé", g=120),
        I("2 œufs", 2, "pièce", "œuf", g=100),
        I("1 oignon (150 g) haché finement et 2 c. à soupe de persil", 1, "pièce", "oignon et persil", g=160),
        I("2 c. à soupe de chapelure", 2, "c. à soupe", "chapelure", g=20),
        I("1 c. à café de sel, du poivre et une pincée de muscade", 1, "c. à café", "sel", type="assaisonnement"),
        I("1 c. à soupe d'huile", 1, "c. à soupe", "huile", g=10),
        I("3 oignons (450 g), émincés", 3, "pièce", "oignon", g=450),
        I("2 c. à soupe de cassonade brune", 2, "c. à soupe", "cassonade brune", g=25),
        I("3 c. à soupe de vinaigre de vin", 3, "c. à soupe", "vinaigre de vin", ml=45, type="liquide"),
        I("40 cl d'eau avec 1 cube de bouillon de bœuf", 40, "cl", "eau", ml=400, type="liquide"),
        I("2 c. à soupe bombées de sirop de Liège", 2, "c. à soupe", "sirop de Liège", g=60),
        I("1 brin de thym, 1 feuille de laurier, 2 clous de girofle et 4 baies de genièvre", 1, "pièce", "aromates", type="epice"),
        I("40 g de raisins de Corinthe", 40, "g", "raisins de Corinthe", g=40, quand="fin"),
        I("1 c. à soupe de maïzena délayée dans 3 c. à soupe d'eau froide", 1, "c. à soupe", "maïzena", g=55, quand="fin"),
    ],
    "etapes": [
        E("Préparer", "Mélanger les ingrédients des boulets et former 8 boulets d'environ 150 g, les mains mouillées."),
        E("Dorer", "Chauffer l'huile et dorer les boulets en deux fois, 5 min par fournée, en les tournant. "
                   "Les retirer.", 10),
        E("Dorer", "Faire revenir les oignons avec la cassonade jusqu'à ce qu'ils caramélisent légèrement. Verser le "
                   "vinaigre et gratter le fond.", 6),
        E("Avant de fermer", "Ajouter le bouillon, le sirop de Liège, le thym, le laurier, les clous de girofle et le "
                             "genièvre. Bien remuer pour dissoudre le sirop, puis remettre les boulets."),
        E("Sous pression", "Fermer et lancer la cuisson.", 15),
        E("Dorer", "Ouvrir et couper un boulet en deux : le centre ne doit plus être rosé (sinon, 5 min de plus sous "
                   "pression). Retirer les boulets, ajouter la maïzena et les raisins, et laisser épaissir en "
                   "remuant. Remettre les boulets et goûter la sauce.", 4),
    ],
    "vigilance": [
        "Bien dissoudre le sirop et le sucre et gratter le fond avant de fermer : le sucre qui accroche peut "
        "déclencher l'erreur 24.",
        "Le porc haché doit être cuit à cœur : toujours vérifier le centre d'un boulet.",
        "Le temps sous pression est extrapolé des 5 min données pour de petites boulettes ; à confirmer au premier essai.",
    ],
    "sources": [S["rtbf_boulets"], S["instantpot_boulettes"], S["darty_erreur24"]],
})

RECETTES.append({
    "id": "pot-au-feu", "nom": "Pot-au-feu", "categorie": "Plats mijotés",
    "portions": 4, "prepa_min": 25,
    "ingredients": [
        I("1 kg de bœuf à pot-au-feu (paleron, plat de côtes ou jarret), en 4 gros morceaux", 1000, "g", "bœuf à pot-au-feu", g=1000),
        I("1 oignon (150 g) piqué de 2 clous de girofle", 1, "pièce", "oignon", g=150),
        I("1 bouquet garni et 6 grains de poivre", 1, "pièce", "bouquet garni", type="epice"),
        I("1 c. à café de gros sel", 1, "c. à café", "gros sel", type="assaisonnement"),
        I("90 cl d'eau froide", 90, "cl", "eau", ml=900, type="liquide"),
        I("4 carottes (400 g), en tronçons de 5 cm", 4, "pièce", "carotte", g=400, quand="milieu"),
        I("2 blancs de poireaux (300 g), en tronçons", 2, "pièce", "poireau", g=300, quand="milieu"),
        I("2 navets (200 g), en quartiers", 2, "pièce", "navet", g=200, quand="milieu"),
        I("4 pommes de terre fermes (400 g), coupées en deux", 4, "pièce", "pomme de terre", g=400, quand="milieu"),
        I("2 os à moelle, facultatifs", 2, "pièce", "os à moelle", g=200, quand="milieu"),
    ],
    "etapes": [
        E("Dorer", "Facultatif, pour plus de goût : dorer les morceaux de viande sur toutes les faces.", 5),
        E("Avant de fermer", "Ajouter l'oignon, le bouquet garni, le poivre, le sel et l'eau."),
        E("Sous pression", "Fermer et lancer la cuisson de la viande.", 40),
        E("Avant de refermer", "Quand la pression est retombée, ouvrir, écumer si besoin, puis ajouter les légumes et "
                               "les os à moelle. Ne pas dépasser le repère maximum de la cuve."),
        E("Sous pression", "Refermer et cuire les légumes.", 10),
        E("Finir", "Servir avec du gros sel, de la moutarde et des cornichons ; le bouillon fait une soupe en entrée."),
    ],
    "vigilance": [
        "Ce plat remplit beaucoup la cuve : avec ces quantités, il reste sous la capacité utile d'un Cookeo de 6 L. "
        "Ne pas ajouter d'eau ni de légumes.",
        "Les légumes sont ajoutés en deuxième temps pour ne pas finir en purée.",
        "Pour le Cookeo Mini, diviser toutes les quantités par deux.",
    ],
    "sources": [S["demotivateur_15"], S["notice"]],
})

# ---------------------------------------------------------------- Volailles

RECETTES.append({
    "id": "poulet-basquaise", "nom": "Poulet basquaise", "categorie": "Volailles",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("4 cuisses de poulet (1 kg environ), coupées en deux", 4, "pièce", "cuisse de poulet", g=1000),
        I("1 c. à soupe d'huile d'olive", 1, "c. à soupe", "huile d'olive", g=10),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 gousses d'ail, écrasées", 2, "pièce", "ail", g=10),
        I("3 poivrons de couleurs différentes (450 g), en lanières", 3, "pièce", "poivron", g=450),
        I("1 c. à soupe de concentré de tomate", 1, "c. à soupe", "concentré de tomate", g=20),
        I("10 cl de vin blanc sec", 10, "cl", "vin blanc sec", ml=100, type="liquide", mousse=True),
        I("15 cl d'eau", 15, "cl", "eau", ml=150, type="liquide"),
        I("400 g de tomates concassées (1 boîte)", 400, "g", "tomates concassées", g=400),
        I("1 c. à café de piment d'Espelette et 1 bouquet garni", 1, "c. à café", "piment d'Espelette", type="epice"),
        I("1 c. à café de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Dorer les morceaux de poulet dans l'huile en deux fois, côté peau d'abord. Les retirer.", 8),
        E("Dorer", "Faire revenir l'oignon, l'ail et les poivrons.", 4),
        E("Avant de fermer", "Ajouter le concentré, verser le vin et gratter le fond. Ajouter l'eau, les tomates, le "
                             "piment, le bouquet garni, le sel et le poivre, puis remettre le poulet."),
        E("Sous pression", "Fermer et lancer la cuisson.", 15),
        E("Finir", "Le jus qui coule près de l'os doit être clair. Si la sauce est trop liquide, 5 min en mode "
                   "dorer, couvercle ouvert."),
    ],
    "vigilance": [
        "Deux utilisatrices de Croq'Kilos ont cuit ce plat 15 min au Cookeo ; une autre recette indique 13 min.",
        "Les tomates en boîte ne comptent pas comme liquide : les 25 cl de vin et d'eau évitent le message de manque "
        "de liquide.",
    ],
    "sources": [S["croq_basquaise"], S["demotivateur_15"]],
})

RECETTES.append({
    "id": "curry-poulet-coco", "nom": "Curry de poulet au lait de coco", "categorie": "Volailles",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("700 g de hauts de cuisses de poulet désossés (ou de blancs), en morceaux de 4 cm", 700, "g", "poulet", g=700),
        I("1 c. à soupe d'huile", 1, "c. à soupe", "huile", g=10),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 gousses d'ail et 2 cm de gingembre, râpés", 2, "pièce", "ail et gingembre", g=20),
        I("2 c. à soupe de curry en poudre", 2, "c. à soupe", "curry en poudre", type="epice"),
        I("25 cl d'eau avec ½ cube de bouillon de volaille", 25, "cl", "eau", ml=250, type="liquide"),
        I("200 g de tomates concassées", 200, "g", "tomates concassées", g=200),
        I("½ c. à café de sel", 0.5, "c. à café", "sel", type="assaisonnement"),
        I("40 cl de lait de coco", 40, "cl", "lait de coco", ml=400, type="liquide", quand="fin", mousse=True),
        I("le jus d'un demi-citron vert et de la coriandre fraîche", 1, "pièce", "citron vert et coriandre", g=20, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir l'oignon dans l'huile 2 min, puis le poulet 4 min.", 6),
        E("Dorer", "Ajouter le curry, l'ail et le gingembre et mélanger, sans laisser brûler.", 1),
        E("Avant de fermer", "Verser le bouillon et les tomates, gratter le fond, saler."),
        E("Sous pression", "Fermer et lancer la cuisson (8 min avec des blancs).", 10),
        E("Dorer", "Ouvrir, verser le lait de coco et laisser frémir, couvercle ouvert.", 4),
        E("Finir", "Ajouter le citron vert et la coriandre, goûter et rectifier."),
    ],
    "vigilance": [
        "Le lait de coco est ajouté après la pression : comme le lait et la crème, il peut accrocher au fond et mousser.",
        "Une recette Cookeo publiée indique 8 min sous pression pour des blancs ; les hauts de cuisses, plus gras, "
        "supportent 10 min.",
    ],
    "sources": [S["croq_20min"], S["notice"]],
})

RECETTES.append({
    "id": "poulet-creme-champignons", "nom": "Poulet à la crème et aux champignons", "categorie": "Volailles",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("700 g de hauts de cuisses de poulet désossés (ou 600 g de blancs), en morceaux", 700, "g", "poulet", g=700),
        I("150 g de lardons fumés (facultatif)", 150, "g", "lardons fumés", g=150),
        I("400 g de champignons de Paris, émincés", 400, "g", "champignons de Paris", g=400),
        I("2 échalotes et 1 gousse d'ail, hachées", 2, "pièce", "échalote et ail", g=60),
        I("1 c. à soupe d'huile", 1, "c. à soupe", "huile", g=10),
        I("25 cl d'eau avec ½ cube de bouillon de volaille", 25, "cl", "eau", ml=250, type="liquide"),
        I("½ c. à café de sel et du poivre", 0.5, "c. à café", "sel", type="assaisonnement"),
        I("20 cl de crème fraîche", 20, "cl", "crème fraîche", ml=200, type="creme", quand="fin", mousse=True),
        I("1 c. à soupe de maïzena délayée dans la crème froide", 1, "c. à soupe", "maïzena", g=10, quand="fin"),
        I("1 c. à café de moutarde (facultatif) et du persil", 1, "c. à café", "moutarde et persil", g=10, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir les lardons, les champignons et les échalotes dans l'huile, jusqu'à ce que l'eau "
                   "des champignons s'évapore en partie.", 6),
        E("Dorer", "Ajouter le poulet et l'ail et les faire colorer.", 3),
        E("Avant de fermer", "Verser le bouillon, gratter le fond, saler et poivrer."),
        E("Sous pression", "Fermer et lancer la cuisson (8 min avec des blancs).", 10),
        E("Dorer", "Ouvrir, verser la crème mélangée à la maïzena et à la moutarde, et laisser épaissir en remuant.", 4),
        E("Finir", "Parsemer de persil et goûter."),
    ],
    "vigilance": [
        "Une recette publiée cuit ce plat 8 min sous pression sans aucun liquide : avec 25 cl de bouillon, on évite le "
        "message de manque de liquide.",
        "La crème est ajoutée après la pression, avec la maïzena, pour une sauce nappante.",
    ],
    "sources": [S["platetrecette"], S["notice"]],
})

RECETTES.append({
    "id": "waterzooi-poulet", "nom": "Waterzooi de poulet", "categorie": "Volailles",
    "portions": 4, "prepa_min": 25,
    "ingredients": [
        I("4 cuisses de poulet (1 kg environ), coupées en deux", 4, "pièce", "cuisse de poulet", g=1000),
        I("1 c. à soupe de beurre", 1, "c. à soupe", "beurre", g=15),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("3 carottes (300 g), en bâtonnets", 3, "pièce", "carotte", g=300),
        I("2 blancs de poireaux (300 g), en tronçons", 2, "pièce", "poireau", g=300),
        I("2 branches de céleri (150 g), en tronçons", 2, "pièce", "céleri", g=150),
        I("4 pommes de terre fermes (400 g), en gros morceaux", 4, "pièce", "pomme de terre", g=400),
        I("70 cl d'eau avec 1 cube de bouillon de volaille", 70, "cl", "eau", ml=700, type="liquide"),
        I("1 brin de thym et 1 feuille de laurier", 1, "pièce", "thym et laurier", type="epice"),
        I("½ c. à café de sel et du poivre", 0.5, "c. à café", "sel", type="assaisonnement"),
        I("20 cl de crème fraîche liquide et 2 jaunes d'œufs", 20, "cl", "crème et jaunes d'œufs", ml=200, type="creme", quand="fin", mousse=True),
        I("2 c. à soupe de persil ou de cerfeuil hachés", 2, "c. à soupe", "persil ou cerfeuil", g=10, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Saisir le poulet dans le beurre sans trop le colorer, puis ajouter l'oignon 1 min.", 5),
        E("Avant de fermer", "Ajouter les légumes, le bouillon, le thym, le laurier, le sel et le poivre."),
        E("Sous pression", "Fermer et lancer la cuisson.", 15),
        E("Finir", "Ouvrir, vérifier que le jus près de l'os est clair, retirer le thym et le laurier, puis passer en "
                   "maintien au chaud. Mélanger la crème et les jaunes avec une louche de bouillon chaud, verser dans "
                   "la cuve en remuant, sans faire bouillir. Parsemer d'herbes."),
    ],
    "vigilance": [
        "Une recette Cookeo publiée cuit ce plat 25 min ; 15 min suffisent en principe pour des cuisses coupées en "
        "deux et gardent les légumes entiers, à vérifier près de l'os.",
        "Les jaunes d'œufs ne doivent pas bouillir, sinon ils font des grumeaux.",
        "Avec ces quantités, on reste sous la capacité utile d'un Cookeo de 6 L : ne pas ajouter de bouillon.",
    ],
    "sources": [S["umvie_waterzooi"], S["notice"]],
})

# ---------------------------------------------------------------- Pâtes et riz

RECETTES.append({
    "id": "riz-blanc", "nom": "Riz blanc, méthode à l'égouttage", "categorie": "Pâtes et riz",
    "portions": 4, "prepa_min": 5,
    "ingredients": [
        I("300 g de riz long (basmati ou thaï), rincé", 300, "g", "riz long", g=300, absorbe=True),
        I("1,2 L d'eau", 120, "cl", "eau", ml=1200, type="liquide"),
        I("1 c. à café de sel", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Avant de fermer", "Verser l'eau, le sel et le riz dans la cuve : le riz doit être entièrement recouvert. "
                             "Mélanger une fois."),
        E("Sous pression", "Fermer et lancer la cuisson (9 min pour un riz complet).", 5),
        E("Finir", "Quand il ne sort plus de vapeur, ouvrir et égoutter le riz dans une passoire. Servir aussitôt."),
    ],
    "vigilance": [
        "Sous pression, l'eau ne s'évapore pas : avec cette méthode, on égoutte toujours le riz après la cuisson.",
        "Les guides Cookeo donnent 6 min pour le basmati et le thaï ; 5 min suffisent ici parce que le riz baigne "
        "dans beaucoup d'eau. Ajuster d'une minute après le premier essai.",
        "Beaucoup d'eau, c'est aussi moins de riz collé au fond, une des causes de l'erreur 24.",
    ],
    "sources": [S["darty_riz"], S["demotivateur_riz"], S["dubocalalassiette_riz"], S["mesdepanneurs_24"]],
})

RECETTES.append({
    "id": "risotto-champignons", "nom": "Risotto aux champignons", "categorie": "Pâtes et riz",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("1 c. à soupe d'huile d'olive", 1, "c. à soupe", "huile d'olive", g=10),
        I("1 oignon (150 g), haché finement", 1, "pièce", "oignon", g=150),
        I("250 g de champignons de Paris, émincés", 250, "g", "champignons de Paris", g=250),
        I("250 g de riz à risotto (arborio), sans le rincer", 250, "g", "riz arborio", g=250, absorbe=True),
        I("10 cl de vin blanc sec", 10, "cl", "vin blanc sec", ml=100, type="liquide", mousse=True),
        I("65 cl d'eau chaude avec 1 cube de bouillon de légumes", 65, "cl", "eau", ml=650, type="liquide"),
        I("½ c. à café de sel (le bouillon est déjà salé) et du poivre", 0.5, "c. à café", "sel", type="assaisonnement"),
        I("50 g de parmesan râpé et 20 g de beurre", 70, "g", "parmesan et beurre", g=70, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir l'oignon et les champignons dans l'huile.", 4),
        E("Dorer", "Ajouter le riz et le remuer 2 min, jusqu'à ce que les grains deviennent translucides sur les "
                   "bords. Verser le vin et gratter le fond.", 3),
        E("Avant de fermer", "Verser le bouillon, saler, poivrer, puis bien mélanger en décollant tout ce qui "
                             "accroche au fond."),
        E("Sous pression", "Fermer et lancer la cuisson.", 10),
        E("Finir", "Ouvrir et mélanger vivement 1 min. Si c'est encore trop liquide, 1 à 2 min en mode dorer en "
                   "remuant ; le risotto épaissit aussi en refroidissant. Passer en maintien au chaud, ajouter le "
                   "parmesan et le beurre, mélanger et servir."),
    ],
    "vigilance": [
        "Les recettes Cookeo consultées donnent 10 à 12 min sous pression ; 10 min laissent le grain légèrement "
        "ferme. Ajuster d'une minute après le premier essai.",
        "Garder environ trois fois le poids du riz en liquide : le riz boit beaucoup, et un manque de liquide peut "
        "provoquer l'erreur 24.",
    ],
    "sources": [S["croq_20min"], S["moulinex_risotto_chorizo"], S["moulinex_risotto_chevre"], S["mesdepanneurs_24"]],
})

RECETTES.append({
    "id": "pates-bolognaise", "nom": "Pâtes bolognaise en une seule cuve", "categorie": "Pâtes et riz",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("1 c. à soupe d'huile d'olive", 1, "c. à soupe", "huile d'olive", g=10),
        I("400 g de haché de bœuf (ou moitié porc)", 400, "g", "haché", g=400),
        I("1 oignon (150 g) et 1 carotte (100 g), en petits dés", 1, "pièce", "oignon et carotte", g=250),
        I("2 gousses d'ail, écrasées", 2, "pièce", "ail", g=10),
        I("1 c. à soupe de concentré de tomate", 1, "c. à soupe", "concentré de tomate", g=20),
        I("70 cl d'eau", 70, "cl", "eau", ml=700, type="liquide"),
        I("350 g de pâtes courtes (penne, fusilli) à 10 ou 11 min de cuisson sur le paquet", 350, "g",
          "pâtes courtes", g=350, absorbe=True),
        I("400 g de tomates concassées (1 boîte)", 400, "g", "tomates concassées", g=400),
        I("1 c. à café d'origan séché", 1, "c. à café", "origan", type="epice"),
        I("1 c. à café de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
        I("50 g de parmesan râpé", 50, "g", "parmesan", g=50, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir le haché dans l'huile en l'émiettant, avec l'oignon et la carotte.", 6),
        E("Dorer", "Ajouter l'ail et le concentré de tomate, mélanger.", 1),
        E("Avant de fermer", "Verser l'eau et gratter soigneusement le fond. Ajouter le sel, le poivre et l'origan, "
                             "puis les pâtes en les enfonçant dans le liquide. Verser les tomates par-dessus, sans "
                             "mélanger."),
        E("Sous pression", "Fermer et lancer la cuisson (6 min pour des pâtes à 12 min sur le paquet).", 5),
        E("Finir", "Ouvrir, mélanger et laisser reposer 2 min : la sauce épaissit. Servir avec le parmesan."),
    ],
    "vigilance": [
        "Les pâtes boivent le liquide et peuvent accrocher : bien gratter le fond avant de fermer et ne pas réduire "
        "l'eau, sinon l'erreur 24 guette.",
        "Les tomates sont versées en dernier, sans mélanger, pour limiter le risque qu'elles accrochent au fond "
        "pendant la montée en pression.",
        "Les recettes Cookeo consultées cuisent les pâtes de 5 à 8 min sous pression ; 5 min correspondent à la "
        "moitié du temps du paquet.",
        "Spaghettis : les casser en deux pour qu'ils tiennent dans la cuve et restent sous l'eau.",
    ],
    "sources": [S["moulinex_bolo_onepot"], S["moulinex_pates_bolo"], S["croq_20min"], S["dubocalalassiette_pates"],
                S["mesdepanneurs_24"]],
})

RECETTES.append({
    "id": "pates-carbonara", "nom": "Pâtes carbonara en une seule cuve", "categorie": "Pâtes et riz",
    "portions": 4, "prepa_min": 10,
    "ingredients": [
        I("200 g de lardons fumés", 200, "g", "lardons fumés", g=200),
        I("1 oignon (150 g), émincé (facultatif)", 1, "pièce", "oignon", g=150),
        I("75 cl d'eau", 75, "cl", "eau", ml=750, type="liquide"),
        I("350 g de pâtes (tagliatelles sèches ou penne) à 10 ou 11 min de cuisson sur le paquet", 350, "g", "pâtes",
          g=350, absorbe=True),
        I("½ c. à café de sel (les lardons et le parmesan salent déjà) et beaucoup de poivre", 0.5, "c. à café", "sel",
          type="assaisonnement"),
        I("3 jaunes d'œufs", 3, "pièce", "jaune d'œuf", g=60, quand="fin"),
        I("15 cl de crème fraîche liquide", 15, "cl", "crème fraîche liquide", ml=150, type="creme", quand="fin",
          mousse=True),
        I("60 g de parmesan râpé", 60, "g", "parmesan", g=60, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir les lardons et l'oignon, sans matière grasse.", 5),
        E("Avant de fermer", "Verser l'eau et gratter le fond. Ajouter les pâtes en les enfonçant sous l'eau, saler "
                             "et poivrer."),
        E("Sous pression", "Fermer et lancer la cuisson.", 5),
        E("Finir", "Pendant la cuisson, mélanger dans un bol les jaunes, la crème et le parmesan. Ouvrir, laisser le "
                   "Cookeo en maintien au chaud (jamais en mode dorer), verser le mélange et remuer 1 min : la sauce "
                   "devient crémeuse et épaissit encore en 2 min."),
    ],
    "vigilance": [
        "Les jaunes ne doivent pas bouillir, sinon ils font des grumeaux.",
        "Une recette Cookeo publiée cuit 300 g de pâtes 5 min sous pression dans 75 cl d'eau ; la même eau pour "
        "350 g donne une sauce plus nappante.",
        "Spaghettis : les casser en deux pour qu'ils tiennent dans la cuve et restent sous l'eau.",
    ],
    "sources": [S["croq_20min"], S["dubocalalassiette_pates"], S["mesdepanneurs_24"]],
})

# ---------------------------------------------------------------- Légumineuses et soupes

RECETTES.append({
    "id": "petit-sale-lentilles", "nom": "Petit salé aux lentilles", "categorie": "Légumineuses et soupes",
    "portions": 4, "prepa_min": 20,
    "sel_justifie": "pas de sel au départ : le petit salé et la saucisse salent déjà le plat ; goûter à la fin",
    "ingredients": [
        I("500 g de petit salé (palette ou poitrine demi-sel), en 4 morceaux", 500, "g", "petit salé", g=500),
        I("1 petit oignon (100 g) piqué de 2 clous de girofle", 1, "pièce", "oignon", g=100),
        I("1 gousse d'ail et 1 bouquet garni", 1, "pièce", "ail et bouquet garni", type="epice"),
        I("55 cl d'eau froide", 55, "cl", "eau", ml=550, type="liquide"),
        I("250 g de lentilles vertes (du Puy de préférence), rincées", 250, "g", "lentilles vertes", g=250,
          quand="milieu"),
        I("1 grosse carotte (150 g), en rondelles épaisses", 1, "pièce", "carotte", g=150, quand="milieu"),
        I("2 saucisses fumées (200 g), coupées en tronçons", 2, "pièce", "saucisse fumée", g=200, quand="milieu"),
        I("du poivre, et de la moutarde pour servir", 1, "pièce", "poivre et moutarde", type="epice", quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Dessaler : mettre le petit salé dans la cuve, le couvrir d'eau froide et chauffer jusqu'à "
                   "frémissement, puis 5 min. Jeter l'eau.", 10),
        E("Avant de fermer", "Remettre la viande avec l'oignon, l'ail, le bouquet garni et les 55 cl d'eau froide."),
        E("Sous pression", "Fermer et lancer la cuisson de la viande.", 20),
        E("Avant de refermer", "Ouvrir quand la pression est retombée. Ajouter les lentilles, les carottes et la "
                               "saucisse, sans eau ni sel supplémentaires. Mélanger."),
        E("Sous pression", "Refermer et cuire les lentilles.", 15),
        E("Finir", "Les lentilles doivent être tendres mais entières ; sinon, 5 min de plus sous pression. Si c'est "
                   "trop liquide, 5 min en mode dorer, couvercle ouvert. Retirer l'oignon et le bouquet garni, "
                   "poivrer, goûter et saler seulement si nécessaire."),
    ],
    "vigilance": [
        "Sans dessalage (2 h dans l'eau froide changée plusieurs fois, ou le blanchiment de l'étape 1), le plat "
        "risque d'être beaucoup trop salé.",
        "Ne pas saler les lentilles avant la cuisson : le sel durcit leur peau.",
        "La cuisson varie selon les lentilles et l'eau du robinet ; en eau calcaire, une petite pincée de "
        "bicarbonate les aide à cuire.",
        "Une utilisatrice a trouvé ce plat trop liquide au Cookeo : on ne rajoute donc pas d'eau avec les lentilles.",
        "Les lentilles gonflent : la notice Moulinex interdit de remplir la cuve au-delà de la moitié pour les "
        "légumineuses. Les quantités sont calculées pour rester sous cette limite : ne pas les augmenter.",
    ],
    "sources": [S["croq_petitsale"], S["croq_petitsale_avis"], S["darty_lentilles"], S["dubocalalassiette_lentilles"]],
})

RECETTES.append({
    "id": "chili-con-carne", "nom": "Chili con carne", "categorie": "Légumineuses et soupes",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("1 c. à soupe d'huile", 1, "c. à soupe", "huile", g=10),
        I("500 g de haché de bœuf", 500, "g", "haché de bœuf", g=500),
        I("1 oignon (150 g) et 1 poivron rouge (150 g), en dés", 1, "pièce", "oignon et poivron", g=300),
        I("2 gousses d'ail, écrasées", 2, "pièce", "ail", g=10),
        I("2 c. à café de cumin, 1 c. à café de paprika et ½ c. à café de piment en poudre", 1, "pièce",
          "épices du chili", type="epice"),
        I("1 c. à soupe de concentré de tomate", 1, "c. à soupe", "concentré de tomate", g=20),
        I("25 cl d'eau", 25, "cl", "eau", ml=250, type="liquide"),
        I("400 g de tomates concassées (1 boîte)", 400, "g", "tomates concassées", g=400),
        I("1 c. à café de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
        I("400 g de haricots rouges en boîte, égouttés et rincés", 400, "g", "haricots rouges", g=400, quand="fin"),
        I("150 g de maïs en boîte, égoutté (facultatif)", 150, "g", "maïs", g=150, quand="fin"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir le haché dans l'huile en l'émiettant, avec l'oignon et le poivron.", 6),
        E("Dorer", "Ajouter l'ail, les épices et le concentré de tomate, et mélanger sans laisser brûler.", 1),
        E("Avant de fermer", "Verser l'eau et gratter le fond. Saler, poivrer, puis verser les tomates par-dessus, "
                             "sans mélanger."),
        E("Sous pression", "Fermer et lancer la cuisson.", 10),
        E("Dorer", "Ouvrir, ajouter les haricots et le maïs, et laisser mijoter couvercle ouvert en remuant, "
                   "jusqu'à la consistance voulue.", 5),
        E("Finir", "Goûter et ajuster le piment : il est plus facile d'en ajouter que d'en retirer."),
    ],
    "vigilance": [
        "Une recette publiée cuit son chili 12 min sous pression sans aucun liquide : les 25 cl d'eau évitent le "
        "manque de liquide.",
        "Les haricots en boîte sont déjà cuits : ajoutés après la pression, ils restent entiers.",
        "Les recettes Cookeo consultées vont de 7 à 20 min ; 10 min suffisent pour du haché.",
    ],
    "sources": [S["croq_20min"], S["moulinex_chili"], S["demotivateur_simples"]],
})

RECETTES.append({
    "id": "potage-legumes", "nom": "Potage aux légumes", "categorie": "Légumineuses et soupes",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("1 c. à soupe de beurre", 1, "c. à soupe", "beurre", g=15),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 poireaux (300 g), en rondelles", 2, "pièce", "poireau", g=300),
        I("3 carottes (300 g), en morceaux", 3, "pièce", "carotte", g=300),
        I("2 pommes de terre (300 g), en morceaux", 2, "pièce", "pomme de terre", g=300),
        I("1 branche de céleri (100 g), en morceaux", 1, "pièce", "céleri", g=100),
        I("1,2 L d'eau avec 2 cubes de bouillon de légumes", 120, "cl", "eau", ml=1200, type="liquide"),
        I("1 pincée de sel (les cubes sont salés) et du poivre", 1, "pincée", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Faire fondre l'oignon et les poireaux dans le beurre.", 4),
        E("Avant de fermer", "Ajouter les autres légumes, l'eau, les cubes, le sel et le poivre. Vérifier que la cuve "
                             "n'est pas remplie au-delà du repère maximum."),
        E("Sous pression", "Fermer et lancer la cuisson.", 10),
        E("Finir", "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir. Mixer avec un mixeur plongeant sans racler "
                   "le fond ni les parois, ou dans un blender rempli à moitié au plus. Goûter."),
    ],
    "vigilance": [
        "Une soupe, c'est beaucoup de liquide : rester sous la capacité utile de 4 L d'un Cookeo de 6 L. Une cuve "
        "trop remplie fait sortir vapeur et sauce.",
        "Par précaution, ne pas racler le revêtement antiadhésif de la cuve avec la lame du mixeur.",
        "Avec 1,2 L d'eau, la montée en pression prend plus de temps qu'avec un plat en sauce : c'est normal.",
    ],
    "sources": [S["croq_butternut"], S["notice"], S["darty_vapeur_sauce"], S["auchan_cuve"]],
})

RECETTES.append({
    "id": "veloute-potimarron", "nom": "Velouté de potimarron ou de potiron", "categorie": "Légumineuses et soupes",
    "portions": 4, "prepa_min": 10,
    "ingredients": [
        I("1 kg de potimarron avec sa peau, épépiné, en cubes de 3 cm (ou de potiron épluché)", 1000, "g",
          "potimarron", g=1000),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("1 pomme de terre (150 g), en morceaux", 1, "pièce", "pomme de terre", g=150),
        I("70 cl d'eau avec 1 cube de bouillon de légumes", 70, "cl", "eau", ml=700, type="liquide"),
        I("1 pincée de sel, du poivre et une pincée de muscade", 1, "pincée", "sel", type="assaisonnement"),
        I("5 cl de crème fraîche", 5, "cl", "crème fraîche", ml=50, type="creme", quand="fin", mousse=True),
    ],
    "etapes": [
        E("Avant de fermer", "Mettre le potimarron, l'oignon, la pomme de terre, l'eau, le cube, le sel, le poivre et "
                             "la muscade dans la cuve."),
        E("Sous pression", "Fermer et lancer la cuisson.", 15),
        E("Finir", "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir. Ajouter la crème et mixer sans racler la "
                   "cuve. Si le velouté est trop épais, ajouter un peu d'eau chaude après le mixage."),
    ],
    "vigilance": [
        "La peau du potimarron se mange et se mixe ; celle du potiron et du butternut s'épluche.",
        "Une recette Cookeo très bien notée utilise ces proportions (1 kg pour 70 cl d'eau, 15 min) : le velouté "
        "est épais, c'est voulu.",
        "Rallonger avec de l'eau après la cuisson plutôt qu'avant, pour ne pas trop remplir la cuve.",
    ],
    "sources": [S["moulinex_potimarron"], S["demotivateur_meilleures"], S["croq_butternut"]],
})

# ---------------------------------------------------------------- Poissons et légumes

RECETTES.append({
    "id": "saumon-vapeur-legumes", "nom": "Saumon vapeur, pommes de terre et haricots verts",
    "categorie": "Poissons et légumes",
    "portions": 4, "prepa_min": 15,
    "ingredients": [
        I("25 cl d'eau, dans la cuve", 25, "cl", "eau", ml=250, type="liquide"),
        I("800 g de pommes de terre fermes, en rondelles de 1,5 cm", 800, "g", "pomme de terre", g=800),
        I("300 g de haricots verts", 300, "g", "haricots verts", g=300, quand="milieu"),
        I("4 pavés de saumon (600 g environ)", 4, "pièce", "pavé de saumon", g=600, quand="milieu"),
        I("1 c. à café de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
        I("10 cl de crème fraîche, le jus d'un demi-citron et 1 c. à soupe d'aneth", 10, "cl",
          "sauce crème, citron et aneth", ml=100, type="creme", quand="fin"),
    ],
    "etapes": [
        E("Avant de fermer", "Verser l'eau dans la cuve. Mettre les pommes de terre dans le panier vapeur, les "
                             "saler, puis poser le panier dans la cuve."),
        E("Vapeur", "Fermer et lancer la cuisson des pommes de terre.", 6),
        E("Avant de refermer", "Quand il ne sort plus de vapeur, ouvrir et réserver les pommes de terre dans un plat "
                               "couvert. Vérifier qu'il reste au moins 20 cl d'eau dans la cuve, sinon compléter. "
                               "Mettre les haricots dans le panier, puis les pavés par-dessus, peau en dessous, salés "
                               "et poivrés, sans boucher tous les trous."),
        E("Vapeur", "Refermer et cuire le saumon et les haricots.", 5),
        E("Finir", "Mélanger la crème, le citron, l'aneth, une pincée de sel et du poivre. Servir le saumon avec les "
                   "légumes et la sauce."),
    ],
    "vigilance": [
        "Le saumon est cuit quand sa chair se sépare en lamelles ; s'il est encore translucide au centre, 1 à 2 min "
        "de plus.",
        "Les recettes Cookeo consultées cuisent le saumon de 5 à 7 min : 5 min gardent le cœur de pavés de 150 g "
        "moelleux.",
        "Laisser de l'espace entre les morceaux dans le panier : la vapeur doit circuler.",
    ],
    "sources": [S["dubocalalassiette_pdt_carottes"], S["dubocalalassiette_vapeur"], S["umvie_saumon"],
                S["demotivateur_15"], S["darty_saumon_panier"]],
})

RECETTES.append({
    "id": "ratatouille", "nom": "Ratatouille", "categorie": "Poissons et légumes",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("2 c. à soupe d'huile d'olive", 2, "c. à soupe", "huile d'olive", g=20),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("2 poivrons (300 g), en morceaux de 3 cm", 2, "pièce", "poivron", g=300),
        I("1 aubergine (300 g), en cubes de 3 cm", 1, "pièce", "aubergine", g=300),
        I("2 courgettes (400 g), en rondelles de 2 cm", 2, "pièce", "courgette", g=400),
        I("2 gousses d'ail, écrasées", 2, "pièce", "ail", g=10),
        I("25 cl d'eau", 25, "cl", "eau", ml=250, type="liquide"),
        I("400 g de tomates concassées (1 boîte)", 400, "g", "tomates concassées", g=400),
        I("1 c. à café d'herbes de Provence et 1 feuille de laurier", 1, "c. à café", "herbes de Provence",
          type="epice"),
        I("1 c. à café de sel et du poivre", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Faire revenir l'oignon et les poivrons dans l'huile.", 5),
        E("Dorer", "Ajouter l'aubergine et la faire colorer en remuant.", 3),
        E("Avant de fermer", "Ajouter les courgettes, l'ail, l'eau, les herbes, le sel et le poivre, gratter le fond, "
                             "puis verser les tomates par-dessus."),
        E("Sous pression", "Fermer et lancer la cuisson.", 5),
        E("Dorer", "Ouvrir et laisser réduire couvercle ouvert, en remuant doucement, jusqu'à ce que le jus nappe les "
                   "légumes.", 10),
        E("Finir", "Retirer le laurier et goûter. Encore meilleure réchauffée le lendemain."),
    ],
    "vigilance": [
        "Sous pression, les légumes rendent beaucoup d'eau : c'est la réduction finale qui fait la différence. Un "
        "utilisateur se plaint justement qu'il reste toujours trop de liquide en fin de cuisson.",
        "L'aubergine cuit en 4 à 5 min sous pression ; une recette Cookeo va jusqu'à 10 min, nous restons à 5 min "
        "pour garder des morceaux.",
    ],
    "sources": [S["dubocalalassiette_ratatouille"], S["dubocalalassiette_legumes"], S["darty_trop_liquide"]],
})

RECETTES.append({
    "id": "stoemp-carottes", "nom": "Stoemp aux carottes et saucisses", "categorie": "Poissons et légumes",
    "portions": 4, "prepa_min": 20,
    "ingredients": [
        I("4 saucisses de campagne (500 g)", 4, "pièce", "saucisse", g=500),
        I("40 g de beurre", 40, "g", "beurre", g=40),
        I("1 oignon (150 g), émincé", 1, "pièce", "oignon", g=150),
        I("1 kg de pommes de terre farineuses (bintje), en morceaux de 3 cm", 1000, "g", "pomme de terre farineuse",
          g=1000),
        I("500 g de carottes, en rondelles de 1 cm", 500, "g", "carotte", g=500),
        I("30 cl d'eau", 30, "cl", "eau", ml=300, type="liquide"),
        I("1 brin de thym et 1 feuille de laurier", 1, "pièce", "thym et laurier", type="epice"),
        I("1 c. à café de sel, du poivre et une pincée de muscade", 1, "c. à café", "sel", type="assaisonnement"),
    ],
    "etapes": [
        E("Dorer", "Dorer les saucisses sur toutes les faces dans 10 g de beurre. Les retirer.", 8),
        E("Dorer", "Faire fondre l'oignon dans le reste du beurre.", 3),
        E("Avant de fermer", "Ajouter les carottes, les pommes de terre, l'eau, le thym, le laurier, le sel et le "
                             "poivre, gratter le fond, puis poser les saucisses sur les légumes."),
        E("Sous pression", "Fermer et lancer la cuisson.", 10),
        E("Finir", "Retirer les saucisses (le centre ne doit plus être rosé), le thym et le laurier. Écraser les "
                   "légumes avec leur jus au presse-purée, ajouter la muscade et goûter. Si le stoemp est trop "
                   "liquide, 2 à 3 min en mode dorer en remuant."),
    ],
    "vigilance": [
        "On ne vide pas l'eau : comme dans la recette traditionnelle, le jus de cuisson passe dans la purée, et c'est "
        "son dosage qui fait la réussite du plat.",
        "Écraser au presse-purée, pas au mixeur, pour garder une texture rustique.",
        "Le temps sous pression est celui d'une purée au Cookeo ; à confirmer au premier essai selon la taille des "
        "morceaux.",
    ],
    "sources": [S["rtbf_stoemp_chef"], S["vikidia_stoemp"], S["demotivateur_meilleures"], S["ediblevermont_stoemp"]],
})

# ---------------------------------------------------------------- Desserts

RECETTES.append({
    "id": "riz-au-lait", "nom": "Riz au lait sans débordement", "categorie": "Desserts",
    "portions": 6, "prepa_min": 5,
    "ingredients": [
        I("180 g de riz rond", 180, "g", "riz rond", g=180, absorbe=True),
        I("40 cl d'eau", 40, "cl", "eau", ml=400, type="liquide"),
        I("1 pincée de sel", 1, "pincée", "sel", type="assaisonnement"),
        I("80 cl de lait entier", 80, "cl", "lait entier", ml=800, type="liquide", quand="fin", mousse=True),
        I("80 g de sucre", 80, "g", "sucre", g=80, quand="fin"),
        I("1 gousse de vanille fendue (ou 1 sachet de sucre vanillé)", 1, "pièce", "vanille", type="epice",
          quand="fin"),
    ],
    "etapes": [
        E("Avant de fermer", "Mettre le riz, l'eau et le sel dans la cuve et mélanger."),
        E("Sous pression", "Fermer et lancer la cuisson : le riz gonfle dans l'eau, sans lait.", 5),
        E("Dorer", "Ouvrir quand il ne sort plus de vapeur. Ajouter le lait, le sucre et la vanille, et laisser "
                   "frémir couvercle ouvert (en rissolage doux si votre modèle le propose), en remuant et en grattant "
                   "le fond toutes les 2 min, jusqu'à ce que le riz soit tendre et crémeux.", 12),
        E("Finir", "Retirer la gousse et laisser tiédir : le riz au lait épaissit en refroidissant. Servir tiède ou "
                   "froid."),
    ],
    "vigilance": [
        "Ici, le lait ne passe jamais sous pression : dans les témoignages d'utilisateurs, c'est lui qui déborde par "
        "l'arrière ou par la valve, et qui accroche au fond.",
        "La notice cite d'ailleurs le lait parmi les ingrédients qui peuvent faire couler de l'eau derrière "
        "l'appareil.",
        "Une recette publiée cuit 1 L de lait et 180 g de riz 14 min sous pression ; notre version demande de "
        "remuer, mais elle évite le débordement.",
    ],
    "sources": [S["croq_desserts"], S["darty_rizaulait_debord"], S["electroguide_rizaulait"], S["notice"]],
})

RECETTES.append({
    "id": "compote-pommes", "nom": "Compote de pommes", "categorie": "Desserts",
    "portions": 6, "prepa_min": 15,
    "sel_justifie": "dessert aux fruits : pas de sel",
    "ingredients": [
        I("25 cl d'eau", 25, "cl", "eau", ml=250, type="liquide"),
        I("le jus d'un demi-citron", 1, "pièce", "jus de citron", ml=20, type="liquide"),
        I("40 g de sucre (facultatif) et 1 sachet de sucre vanillé ou 1 pincée de cannelle", 40, "g", "sucre", g=40),
        I("1,5 kg de pommes (Boskoop, Jonagold ou Golden), pelées, en quartiers", 1500, "g", "pommes", g=1500,
          mousse=True),
    ],
    "etapes": [
        E("Avant de fermer", "Verser l'eau, le jus de citron et le sucre au fond de la cuve, puis ajouter les pommes. "
                             "Ne pas dépasser cette quantité de fruits."),
        E("Sous pression", "Fermer et lancer la cuisson.", 6),
        E("Finir", "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir. Écraser au presse-purée ou mixer. Si la "
                   "compote est trop liquide, 5 min en mode dorer en remuant."),
    ],
    "vigilance": [
        "Une recette publiée cuit sa compote 6 min sans indiquer d'eau : nous mettons 25 cl d'eau au fond pour "
        "atteindre le minimum de liquide et éviter que le sucre accroche.",
        "Les fruits moussent : des utilisateurs ont vu du jus sortir par la valve après une compote, à cause d'une "
        "quantité trop grande ou de l'écrou du couvercle trop serré.",
        "D'autres recettes Cookeo vont jusqu'à 10 ou 15 min ; 6 min suffisent pour des pommes en quartiers, à "
        "vérifier au premier essai.",
    ],
    "sources": [S["croq_desserts"], S["moulinex_compote_rhubarbe"], S["dubocalalassiette_compote"],
                S["darty_sortie_vapeur"]],
})

RECETTES.append({
    "id": "fondant-chocolat", "nom": "Fondant au chocolat", "categorie": "Desserts",
    "portions": 6, "prepa_min": 15,
    "ingredients": [
        I("180 g de chocolat noir pâtissier", 180, "g", "chocolat noir", g=180),
        I("125 g de beurre, plus un peu pour le moule", 125, "g", "beurre", g=125),
        I("100 g de sucre", 100, "g", "sucre", g=100),
        I("4 œufs", 4, "pièce", "œuf", g=200),
        I("100 g de farine", 100, "g", "farine", g=100),
        I("1 pincée de sel", 1, "pincée", "sel", type="assaisonnement"),
        I("25 cl d'eau, dans la cuve", 25, "cl", "eau", ml=250, type="liquide"),
    ],
    "etapes": [
        E("Préparer", "Faire fondre le chocolat avec le beurre (micro-ondes ou bain-marie). Fouetter les œufs avec le "
                      "sucre et le sel, ajouter la farine, puis le chocolat fondu. Verser dans un moule beurré de "
                      "18 cm au plus, qui entre dans le panier vapeur, et le couvrir d'une feuille d'aluminium bien "
                      "serrée."),
        E("Avant de fermer", "Verser l'eau dans la cuve, poser le moule dans le panier vapeur et placer le panier dans "
                             "la cuve."),
        E("Sous pression", "Fermer et lancer la cuisson.", 20),
        E("Finir", "Ouvrir quand il ne sort plus de vapeur et retirer l'aluminium : la lame d'un couteau doit "
                   "ressortir à peine humide. Si le centre est encore liquide, 3 à 5 min de plus. Laisser refroidir "
                   "au moins 1 h avant de démouler."),
    ],
    "vigilance": [
        "Les temps publiés pour ce gâteau vont de 14 à 40 min selon le moule et la façon de le couvrir : vérifier "
        "au couteau au premier essai et noter le bon temps pour votre moule.",
        "Couvrir le moule empêche la vapeur condensée de tomber dans le gâteau.",
        "Moule de 18 cm au plus, pour qu'il entre dans le panier.",
    ],
    "sources": [S["moulinex_fondant_delphine"], S["moulinex_fondant_v3"], S["moulinex_fondant_satsouki"],
                S["moulinex_fondant_danielle"], S["moulinex_fondant_gwen"]],
})
