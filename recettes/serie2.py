"""Série 2 : recettes originales produites par l'usine, chacune avec un temps tiré du référentiel."""
from donnees import E, S
from usine import (S2, A, L, G, P, X, C, SEL, HUILE, mijote, onepot, risotto, soupe, libre, SERIE2)


def oignon(n=1):
    return P("l'oignon" if n == 1 else "les oignons", f"{n} oignon{'s' if n > 1 else ''} ({150 * n} g), émincé{'s' if n > 1 else ''}",
             n, "oignon", 150 * n)


def ail(t="2 gousses d'ail, écrasées"):
    return X("l'ail", t, "ail")


def ail_gingembre():
    return X("l'ail et le gingembre", "2 gousses d'ail et 2 cm de gingembre, râpés", "ail et gingembre")


def echalotes(n=2):
    return P("les échalotes", f"{n} échalotes ({30 * n} g), hachées", n, "échalote", 30 * n)


def lardons(g=100):
    return G("les lardons", f"{g} g de lardons fumés", g, "lardons fumés")


def tomates(g=400):
    return G("les tomates concassées", f"{g} g de tomates concassées" + (" (1 boîte)" if g == 400 else ""), g,
             "tomates concassées")


def concentre():
    return G("le concentré de tomate", "1 c. à soupe de concentré de tomate", 20, "concentré de tomate",
             unite="c. à soupe", qte=1)


def bouquet():
    return X("le bouquet garni", "1 bouquet garni", "bouquet garni")


def thym_laurier():
    return X("le thym et le laurier", "1 brin de thym et 1 feuille de laurier", "thym et laurier")


def champignons(g=250):
    return G("les champignons", f"{g} g de champignons de Paris, en quartiers", g, "champignons de Paris", quand="fin")


def creme(ml=150, t=None):
    return C("la crème", t or f"{ml // 10} cl de crème fraîche", ml, "crème fraîche")


def coco(ml=400):
    return L("le lait de coco", f"{ml // 10} cl de lait de coco", ml, "lait de coco", mousse=True, quand="fin")


def coriandre():
    return X("la coriandre", "de la coriandre fraîche", "coriandre", quand="fin")


def vin_blanc(ml=100):
    return L("le vin blanc", f"{ml // 10} cl de vin blanc sec", ml, "vin blanc sec", mousse=True)


def eau(ml, cube="½ cube de bouillon de volaille"):
    return L("l'eau", f"{ml // 10} cl d'eau" + (f" avec {cube}" if cube else ""), ml, "eau")


def porc():
    return G("la viande", "800 g d'échine de porc, en cubes de 4 cm", 800, "échine de porc")


def agneau():
    return G("la viande", "800 g d'épaule d'agneau désossée, en cubes de 4 cm", 800, "épaule d'agneau")


def veau():
    return G("la viande", "800 g d'épaule de veau, en cubes de 4 cm", 800, "épaule de veau")


def boeuf(g=1000, t="1 kg de joue ou de paleron de bœuf, en cubes de 5 cm"):
    return G("la viande", t, g, "bœuf à mijoter")


def cuisses():
    return P("le poulet", "4 cuisses de poulet (1 kg environ), coupées en deux", 4, "cuisse de poulet", 1000)


def morceaux():
    return G("le poulet", "700 g de hauts de cuisses de poulet désossés, en morceaux de 4 cm", 700, "poulet")


def dinde():
    return G("la dinde", "700 g d'escalopes de dinde, en dés de 3 cm", 700, "dinde")


def lapin():
    return P("le lapin", "1 lapin (1,2 kg environ), découpé en 8 morceaux", 1, "lapin", 1200)


def sel_demi(t="½ c. à café de sel et du poivre"):
    return SEL(t, 0.5)


PAPRIKA = "Le paprika brûle vite : le remuer 30 secondes seulement avant de verser le liquide."
SUCRE = ("Bien dissoudre le sucre ou le miel et gratter le fond avant de fermer : ce qui accroche peut "
         "déclencher l'erreur 24.")
CHAMPI = "Les champignons crus rendent de l'eau : ajoutés après la pression, ils ne délaient pas la sauce."

# ---------------------------------------------------------------- Plats mijotés : porc
mijote("porc-cidre-pommes", "Échine de porc au cidre et aux pommes", "cidre, lardons, pommes ajoutées à la fin",
       "porc", porc(), [oignon(), lardons()],
       [L("le cidre", "25 cl de cidre brut", 250, "cidre brut", mousse=True), eau(100)],
       debut=[X("le thym", "1 brin de thym", "thym")],
       fin=[P("les pommes", "2 pommes (Boskoop ou Jonagold), en quartiers", 2, "pomme", 300, quand="fin"),
            creme(100, "10 cl de crème fraîche (facultatif)")],
       finir=[("Dorer", "Ouvrir, ajouter les pommes et laisser réduire couvercle ouvert jusqu'à ce qu'elles soient "
                        "tendres. Ajouter la crème si vous en mettez, puis goûter.", 6)],
       sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"),
       vig=["Les pommes vont après la pression pour rester en quartiers."])

mijote("porc-moutarde", "Sauté de porc à la moutarde", "vin blanc, moutarde à l'ancienne et crème",
       "porc", porc(), [oignon(), ail()], [vin_blanc(), eau(200)], debut=[thym_laurier()],
       fin=[G("la moutarde", "2 c. à soupe de moutarde à l'ancienne", 30, "moutarde à l'ancienne", quand="fin",
              unite="c. à soupe", qte=2), creme()],
       finir=[("Dorer", "Ouvrir, retirer le thym et le laurier, ajouter la moutarde et la crème, et laisser épaissir "
                        "en remuant. Goûter.", 4)],
       farine=True)

mijote("porc-pruneaux-biere", "Porc aux pruneaux et à la bière brune", "bière brune, pruneaux, cassonade",
       "porc", porc(), [oignon(2)], [L("la bière", "33 cl de bière brune", 330, "bière brune", mousse=True)],
       debut=[G("les pruneaux", "150 g de pruneaux dénoyautés", 150, "pruneaux"), thym_laurier(),
              G("la cassonade", "1 c. à soupe de cassonade brune", 15, "cassonade", unite="c. à soupe", qte=1)],
       finir=[("Finir", "Ouvrir et mélanger. Si la sauce est trop liquide, 5 min en mode dorer, couvercle ouvert. "
                        "Goûter.", None)],
       farine=True, vig=[SUCRE], src=[S["darty_erreur24"]])

mijote("porc-curry-coco", "Curry de porc au lait de coco", "curry, tomates, lait de coco à la fin",
       "porc", porc(), [oignon(), ail_gingembre(),
                        X("le curry", "2 c. à soupe de curry en poudre", "curry")],
       [eau(250)], debut=[tomates(200)], fin=[coco(), coriandre()],
       finir=[("Dorer", "Ouvrir, verser le lait de coco et laisser frémir couvercle ouvert. Parsemer de coriandre et "
                        "goûter.", 4)])

mijote("goulash-porc", "Goulash de porc au paprika", "paprika, poivrons, tomates",
       "porc", porc(), [oignon(2), ail(), X("le paprika et le cumin", "2 c. à soupe de paprika doux et 1 c. à café "
                                            "de cumin", "paprika et cumin")],
       [eau(300, "1 cube de bouillon de bœuf")],
       debut=[P("les poivrons", "2 poivrons (300 g), en lanières", 2, "poivron", 300), tomates(), concentre()],
       fin=[C("la crème aigre", "10 cl de crème aigre (facultatif)", 100, "crème aigre")],
       finir=[("Finir", "Ouvrir, goûter, et servir avec une cuillerée de crème aigre si vous aimez.", None)],
       vig=[PAPRIKA])

# ---------------------------------------------------------------- Plats mijotés : agneau
mijote("navarin-agneau", "Navarin d'agneau printanier", "carottes et navets, pommes de terre au deuxième temps",
       "agneau", agneau(), [oignon(), ail()], [vin_blanc(), eau(300, "1 cube de bouillon de légumes")],
       debut=[concentre(), bouquet(), P("les carottes", "3 carottes (300 g), en tronçons de 4 cm", 3, "carotte", 300),
              P("les navets", "2 navets (200 g), en quartiers", 2, "navet", 200)],
       deux=([G("les pommes de terre", "500 g de pommes de terre fermes, en morceaux de 3 cm", 500,
                "pomme de terre", quand="milieu")], 8),
       fin=[G("les petits pois", "150 g de petits pois surgelés", 150, "petits pois", quand="fin")],
       finir=[("Dorer", "Ouvrir, ajouter les petits pois et laisser frémir couvercle ouvert. Retirer le bouquet garni "
                        "et goûter.", 3)],
       farine=True,
       vig=["Les pommes de terre cuisent au deuxième temps et les petits pois à la fin, pour rester entiers."],
       src=[S2["umvie_cocotte"]])

mijote("tajine-agneau-pruneaux", "Tajine d'agneau aux pruneaux et aux amandes", "ras el-hanout, pruneaux, miel, amandes",
       "agneau", agneau(), [oignon(2), ail(), X("les épices", "2 c. à café de ras el-hanout, 1 c. à café de cannelle "
                                                "et 1 c. à café de gingembre", "épices")],
       [eau(350, "1 cube de bouillon de légumes")],
       debut=[G("les pruneaux", "200 g de pruneaux dénoyautés", 200, "pruneaux"),
              G("le miel", "1 c. à soupe de miel", 20, "miel", unite="c. à soupe", qte=1)],
       fin=[G("les amandes", "50 g d'amandes effilées grillées et de la coriandre", 50, "amandes et coriandre",
              quand="fin")],
       finir=[("Finir", "Ouvrir, goûter, puis parsemer d'amandes grillées et de coriandre.", None)],
       vig=[SUCRE], src=[S["darty_erreur24"]])

mijote("curry-agneau", "Curry d'agneau", "épices, tomates, yaourt grec à la fin",
       "agneau", agneau(), [oignon(), ail_gingembre(),
                            X("le curry", "2 c. à soupe de curry en poudre et 1 c. à café de cumin", "curry et cumin")],
       [eau(300, "1 cube de bouillon de légumes")], debut=[tomates()],
       fin=[G("le yaourt", "150 g de yaourt grec", 150, "yaourt grec", quand="fin", type="creme"), coriandre()],
       finir=[("Finir", "Ouvrir, passer en maintien au chaud, puis incorporer le yaourt sans faire bouillir. "
                        "Parsemer de coriandre.", None)],
       vig=["Le yaourt tranche s'il bout : toujours l'ajouter en maintien au chaud."])
# le yaourt est ajouté comme un produit laitier : la phrase automatique le rappelle

mijote("agneau-haricots", "Agneau aux haricots blancs et au romarin", "tomates, romarin, haricots blancs à la fin",
       "agneau", agneau(), [oignon(), ail()], [vin_blanc(), eau(200, "1 cube de bouillon de légumes")],
       debut=[tomates(), X("le romarin", "2 brins de romarin", "romarin")],
       fin=[G("les haricots", "2 boîtes de haricots blancs (480 g égouttés), rincés", 480, "haricots blancs",
              quand="fin")],
       finir=[("Dorer", "Ouvrir, retirer le romarin, ajouter les haricots et laisser mijoter couvercle ouvert en "
                        "remuant doucement. Goûter.", 5)],
       vig=["Les haricots en boîte sont déjà cuits : ajoutés après la pression, ils restent entiers."])

# ---------------------------------------------------------------- Plats mijotés : veau et bœuf
mijote("veau-marengo", "Veau Marengo", "vin blanc, tomates, champignons à la fin",
       "veau", veau(), [oignon(), ail()], [vin_blanc(150), eau(150)], debut=[tomates(), bouquet()],
       fin=[champignons()],
       finir=[("Dorer", "Ouvrir, retirer le bouquet garni, ajouter les champignons et laisser réduire couvercle "
                        "ouvert. Goûter.", 6)],
       farine=True, vig=[CHAMPI])

mijote("veau-olives", "Sauté de veau aux olives", "tomates, herbes, olives vertes à la fin",
       "veau", veau(), [oignon(), ail()], [vin_blanc(), eau(200)],
       debut=[tomates(200), X("les herbes", "1 c. à café d'herbes de Provence", "herbes de Provence")],
       fin=[G("les olives", "100 g d'olives vertes dénoyautées, rincées", 100, "olives vertes", quand="fin")],
       finir=[("Dorer", "Ouvrir, ajouter les olives et laisser réduire couvercle ouvert. Goûter avant de resaler : "
                        "les olives sont salées.", 5)],
       sel=sel_demi("½ c. à café de sel (les olives salent déjà) et du poivre"))

mijote("daube-provencale", "Daube provençale", "vin rouge, zeste d'orange, olives noires",
       "boeuf", boeuf(), [oignon(2), ail("3 gousses d'ail, écrasées"), lardons()],
       [L("le vin rouge", "25 cl de vin rouge", 250, "vin rouge", mousse=True), eau(150, None)],
       debut=[P("les carottes", "3 carottes (300 g), en rondelles épaisses", 3, "carotte", 300),
              X("le zeste et les aromates", "le zeste d'une orange, 1 bouquet garni et 1 clou de girofle",
                "zeste d'orange et aromates"), concentre()],
       fin=[G("les olives", "100 g d'olives noires", 100, "olives noires", quand="fin")],
       finir=[("Dorer", "Ouvrir et goûter un morceau (s'il résiste, 10 min de plus sous pression). Retirer le bouquet "
                        "garni, ajouter les olives et laisser réduire couvercle ouvert.", 5)],
       farine=True, sel=sel_demi("½ c. à café de sel (lardons et olives salent déjà) et du poivre"))

mijote("goulash-boeuf", "Goulash de bœuf", "paprika, carvi, poivrons, tomates",
       "boeuf", boeuf(), [oignon(2), ail(), X("les épices", "2 c. à soupe de paprika doux, 1 c. à café de cumin et "
                                              "1 c. à café de carvi", "paprika, cumin et carvi")],
       [eau(400, "1 cube de bouillon de bœuf")],
       debut=[P("les poivrons", "2 poivrons (300 g), en lanières", 2, "poivron", 300), tomates(), concentre()],
       fin=[C("la crème aigre", "10 cl de crème aigre (facultatif)", 100, "crème aigre")],
       finir=[("Finir", "Ouvrir et goûter un morceau : s'il résiste, 10 min de plus sous pression. Si la sauce est "
                        "trop liquide, 5 min en mode dorer, couvercle ouvert.", None)],
       vig=[PAPRIKA])

mijote("boeuf-carottes", "Bœuf aux carottes", "carottes en gros tronçons, cuites avec la viande",
       "boeuf", boeuf(), [oignon(2)], [eau(400, "1 cube de bouillon de bœuf")],
       debut=[G("les carottes", "800 g de carottes, en tronçons de 5 cm", 800, "carotte"), concentre(), bouquet()],
       finir=[("Finir", "Ouvrir et goûter un morceau : s'il résiste, 10 min de plus sous pression. Retirer le bouquet "
                        "garni.", None)],
       vig=["Une recette Moulinex très proche (bœuf, carottes, 40 cl d'eau) est cuite 50 min et très bien notée."])

mijote("curry-boeuf-coco", "Curry de bœuf au lait de coco", "curry, curcuma, lait de coco à la fin",
       "boeuf", boeuf(800, "800 g de paleron de bœuf, en cubes de 4 cm"),
       [oignon(), ail_gingembre(),
        X("les épices", "2 c. à soupe de curry en poudre et 1 c. à café de curcuma", "curry et curcuma")],
       [eau(350, "1 cube de bouillon de bœuf")], debut=[tomates(200)], fin=[coco(), coriandre()],
       finir=[("Dorer", "Ouvrir et goûter un morceau (s'il résiste, 10 min de plus sous pression), puis verser le lait "
                        "de coco et laisser frémir couvercle ouvert.", 5)])

# ---------------------------------------------------------------- Volailles et lapin
V = "Volailles"
mijote("poulet-cidre", "Poulet au cidre et aux champignons", "cidre, lardons, champignons et crème à la fin",
       "cuisses", cuisses(), [echalotes(), lardons()],
       [L("le cidre", "25 cl de cidre brut", 250, "cidre brut", mousse=True)], debut=[X("le thym", "1 brin de thym", "thym")],
       fin=[champignons(), creme()],
       finir=[("Dorer", "Ouvrir, vérifier que le jus près de l'os est clair, ajouter les champignons et laisser réduire "
                        "couvercle ouvert, puis la crème. Goûter.", 6)],
       sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"), vig=[CHAMPI], cat=V)

mijote("poulet-biere", "Poulet à la bière", "bière blonde, lardons, champignons et crème",
       "cuisses", cuisses(), [oignon(2), lardons()],
       [L("la bière", "33 cl de bière blonde", 330, "bière blonde", mousse=True)],
       debut=[thym_laurier(), P("les carottes", "2 carottes (200 g), en rondelles", 2, "carotte", 200)],
       fin=[champignons(), creme(100)],
       finir=[("Dorer", "Ouvrir, vérifier le jus près de l'os, ajouter les champignons et laisser réduire couvercle "
                        "ouvert, puis la crème. Goûter.", 6)],
       farine=True, sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"), vig=[CHAMPI], cat=V)

mijote("tajine-poulet-citron", "Tajine de poulet au citron et aux olives", "cumin, curcuma, citron confit, olives",
       "cuisses", cuisses(), [oignon(2), ail(), X("les épices", "1 c. à café de cumin, 1 c. à café de curcuma et "
                                                  "1 c. à café de gingembre", "épices")],
       [eau(400, "1 cube de bouillon de volaille")],
       fin=[G("les olives", "100 g d'olives vertes", 100, "olives vertes", quand="fin"),
            P("le citron confit", "1 citron confit, en lamelles (ou le zeste d'un citron)", 1, "citron confit", 60,
              quand="fin")],
       finir=[("Dorer", "Ouvrir, vérifier le jus près de l'os, ajouter les olives et le citron, et laisser réduire "
                        "couvercle ouvert. Goûter avant de resaler.", 5)],
       sel=sel_demi("½ c. à café de sel (olives et citron confit sont salés) et du poivre"), cat=V)

mijote("coq-au-vin", "Coq au vin, version cuisses de poulet", "vin rouge, lardons, champignons à la fin",
       "cuisses", cuisses(), [lardons(150), oignon(), ail()],
       [L("le vin rouge", "25 cl de vin rouge", 250, "vin rouge", mousse=True), eau(100, None)],
       debut=[bouquet(), P("les carottes", "2 carottes (200 g), en rondelles", 2, "carotte", 200)],
       fin=[champignons()],
       finir=[("Dorer", "Ouvrir, vérifier le jus près de l'os, retirer le bouquet garni, ajouter les champignons et "
                        "laisser réduire couvercle ouvert jusqu'à ce que la sauce nappe.", 8)],
       farine=True, sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"),
       vig=["Un vrai coq demande bien plus longtemps : ce temps vaut pour des cuisses de poulet.", CHAMPI], cat=V)

mijote("poulet-chasseur", "Poulet chasseur", "vin blanc, tomates, estragon, champignons à la fin",
       "cuisses", cuisses(), [echalotes(), ail()], [vin_blanc(), eau(150)],
       debut=[tomates(200), X("l'estragon", "1 c. à café d'estragon séché", "estragon")],
       fin=[champignons()],
       finir=[("Dorer", "Ouvrir, vérifier le jus près de l'os, ajouter les champignons et laisser réduire couvercle "
                        "ouvert. Goûter.", 6)],
       vig=[CHAMPI], cat=V)

mijote("poulet-paprika", "Poulet au paprika", "paprika, poivron, crème à la fin",
       "morceaux", morceaux(), [oignon(), X("le paprika", "2 c. à soupe de paprika doux", "paprika")], [eau(250)],
       debut=[P("le poivron", "1 poivron rouge (150 g), en lanières", 1, "poivron", 150), tomates(200)],
       fin=[creme()],
       finir=[("Dorer", "Ouvrir, ajouter la crème et laisser épaissir en remuant. Goûter.", 3)],
       vig=[PAPRIKA], cat=V)

mijote("poulet-estragon", "Poulet à l'estragon", "vin blanc, estragon, crème liée à la maïzena",
       "morceaux", morceaux(), [echalotes()], [vin_blanc(), eau(150)],
       debut=[X("l'estragon", "2 brins d'estragon frais (ou 1 c. à café d'estragon séché)", "estragon")],
       fin=[creme(200), G("la maïzena", "1 c. à café de maïzena délayée dans la crème froide", 5, "maïzena",
                          quand="fin", unite="c. à café", qte=1)],
       finir=[("Dorer", "Ouvrir, verser la crème mélangée à la maïzena et laisser épaissir en remuant.", 4)], cat=V)

mijote("dinde-moutarde", "Sauté de dinde à la moutarde", "vin blanc, moutarde et crème",
       "dinde", dinde(), [oignon()], [vin_blanc(), eau(150)],
       fin=[G("la moutarde", "2 c. à soupe de moutarde", 30, "moutarde", quand="fin", unite="c. à soupe", qte=2),
            creme()],
       finir=[("Dorer", "Ouvrir, ajouter la moutarde et la crème, et laisser épaissir en remuant. Goûter.", 3)], cat=V)

mijote("dinde-legumes-soja", "Sauté de dinde aux légumes, soja et miel", "sauce soja, miel, courgette croquante",
       "dinde", dinde(), [oignon(), ail_gingembre()],
       [eau(250, None), L("la sauce soja", "3 c. à soupe de sauce soja", 45, "sauce soja")],
       debut=[P("les carottes", "2 carottes (200 g), en rondelles fines", 2, "carotte", 200),
              P("le poivron", "1 poivron (150 g), en lanières", 1, "poivron", 150),
              G("le miel", "1 c. à soupe de miel", 20, "miel", unite="c. à soupe", qte=1)],
       fin=[P("la courgette", "1 courgette (200 g), en demi-rondelles", 1, "courgette", 200, quand="fin"),
            G("la maïzena", "1 c. à café de maïzena délayée dans 2 c. à soupe d'eau", 5, "maïzena", quand="fin",
              unite="c. à café", qte=1)],
       finir=[("Dorer", "Ouvrir, ajouter la courgette et la maïzena délayée, et laisser épaissir en remuant : la "
                        "courgette doit rester croquante.", 4)],
       sel=False, sel_justifie="pas de sel : la sauce soja suffit ; goûter à la fin", vig=[SUCRE],
       src=[S["darty_erreur24"]], cat=V)

mijote("lapin-moutarde", "Lapin à la moutarde", "vin blanc, moutarde, crème à la fin",
       "lapin", lapin(), [echalotes(3)], [vin_blanc(150), eau(150)],
       debut=[G("la moutarde", "2 c. à soupe de moutarde", 30, "moutarde", unite="c. à soupe", qte=2),
              X("le thym", "2 brins de thym", "thym")],
       fin=[creme()],
       finir=[("Dorer", "Ouvrir, retirer le thym, ajouter la crème et laisser épaissir couvercle ouvert. Goûter.", 4)],
       farine=True, cat=V)

mijote("lapin-biere-pruneaux", "Lapin à la bière et aux pruneaux", "bière brune, pruneaux, cassonade",
       "lapin", lapin(), [oignon(2), lardons()], [L("la bière", "33 cl de bière brune", 330, "bière brune", mousse=True)],
       debut=[G("les pruneaux", "150 g de pruneaux dénoyautés", 150, "pruneaux"), thym_laurier(),
              G("la cassonade", "1 c. à soupe de cassonade brune", 15, "cassonade", unite="c. à soupe", qte=1)],
       finir=[("Finir", "Ouvrir et mélanger. Si la sauce est trop liquide, 5 min en mode dorer, couvercle ouvert. "
                        "Goûter.", None)],
       farine=True, sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"), vig=[SUCRE],
       src=[S["darty_erreur24"]], cat=V)

mijote("lapin-chasseur", "Lapin chasseur", "vin blanc, tomates, lardons, champignons à la fin",
       "lapin", lapin(), [echalotes(), ail(), lardons()], [vin_blanc(150), eau(150)],
       debut=[tomates(200), bouquet()], fin=[champignons()],
       finir=[("Dorer", "Ouvrir, retirer le bouquet garni, ajouter les champignons et laisser réduire couvercle ouvert. "
                        "Goûter.", 6)],
       sel=sel_demi("½ c. à café de sel (les lardons salent déjà) et du poivre"), vig=[CHAMPI], cat=V)

# ---------------------------------------------------------------- Pâtes et riz
def eau_pates(ml=750, cube=None):
    return L("l'eau", f"{ml // 10} cl d'eau" + (f" avec {cube}" if cube else ""), ml, "eau")


def pates(t="350 g de pâtes courtes (penne, fusilli), à 10 ou 11 min de cuisson sur le paquet"):
    return G("les pâtes", t, 350, "pâtes", absorbe=True)


onepot("pates-thon-tomate", "Pâtes au thon et à la tomate", "tomates, origan, thon ajouté à la fin",
       [oignon(), ail()], eau_pates(), pates(), debut=[X("l'origan", "1 c. à café d'origan séché", "origan")],
       dessus=[tomates()],
       fin=[G("le thon", "2 boîtes de thon au naturel (280 g égoutté), émietté", 280, "thon", quand="fin"),
            X("le basilic", "du basilic frais", "basilic", quand="fin")],
       finir=[("Finir", "Ouvrir, ajouter le thon et le basilic, mélanger et laisser reposer 2 min.", None)])

onepot("pates-poulet-champignons", "Pâtes au poulet et aux champignons", "poulet en dés, champignons, crème",
       [G("le poulet", "400 g de blancs de poulet, en dés de 2 cm", 400, "blanc de poulet"), oignon()],
       eau_pates(750, "½ cube de bouillon de volaille"), pates(),
       debut=[G("les champignons", "250 g de champignons de Paris, émincés", 250, "champignons de Paris")],
       fin=[creme(), G("le parmesan", "40 g de parmesan râpé", 40, "parmesan", quand="fin")],
       finir=[("Finir", "Ouvrir, ajouter la crème et le parmesan, mélanger et laisser reposer 2 min : la sauce "
                        "épaissit.", None)],
       sel=sel_demi("½ c. à café de sel (le bouillon est salé) et du poivre"),
       vig=["Coupé en dés de 2 cm, le poulet cuit en même temps que les pâtes."])

onepot("pates-chorizo-poivrons", "Pâtes au chorizo et aux poivrons", "chorizo, poivrons, tomates",
       [G("le chorizo", "150 g de chorizo, en rondelles", 150, "chorizo"), oignon(),
        P("les poivrons", "2 poivrons (300 g), en lanières", 2, "poivron", 300)],
       eau_pates(), pates(), dessus=[tomates()],
       fin=[G("le parmesan", "40 g de parmesan râpé", 40, "parmesan", quand="fin")],
       finir=[("Finir", "Ouvrir, mélanger, laisser reposer 2 min et servir avec le parmesan.", None)],
       sel=sel_demi("½ c. à café de sel (le chorizo sale déjà) et du poivre"))

onepot("pates-saumon-epinards", "Pâtes au saumon et aux épinards", "saumon cuit à la fin, épinards, crème",
       [echalotes()], eau_pates(750, "½ cube de bouillon de légumes"), pates(),
       fin=[G("le saumon", "2 pavés de saumon (300 g) sans peau, en dés de 2 cm", 300, "saumon", quand="fin"),
            G("les épinards", "100 g de pousses d'épinards", 100, "pousses d'épinards", quand="fin"),
            creme(), X("le citron", "le jus d'un demi-citron", "citron", quand="fin")],
       finir=[("Dorer", "Ouvrir, ajouter le saumon, les épinards et la crème, et cuire en remuant doucement jusqu'à ce "
                        "que le saumon soit opaque. Ajouter le citron.", 3)],
       sel=sel_demi("½ c. à café de sel (le bouillon est salé) et du poivre"),
       vig=["Le saumon cuit après la pression, à feu ouvert : il reste moelleux."])

risotto("risotto-chorizo-petits-pois", "Risotto au chorizo et aux petits pois", "chorizo doré, petits pois à la fin",
        garniture=[G("le chorizo", "100 g de chorizo, en petits dés", 100, "chorizo")],
        fin=[G("les petits pois", "150 g de petits pois surgelés", 150, "petits pois", quand="fin"),
             G("le parmesan", "40 g de parmesan râpé", 40, "parmesan", quand="fin")],
        finir=[("Dorer", "Ouvrir, ajouter les petits pois et remuer 2 min, puis passer en maintien au chaud et ajouter "
                         "le parmesan.", 2)])

risotto("risotto-butternut", "Risotto à la butternut", "dés de courge qui fondent dans le riz",
        debut=[G("la courge", "400 g de butternut épluchée, en dés de 1 cm", 400, "butternut")],
        fin=[G("le parmesan et le beurre", "50 g de parmesan râpé et 20 g de beurre", 70, "parmesan et beurre",
               quand="fin")],
        finir=[("Finir", "Ouvrir et mélanger vivement : une partie de la courge fond dans le riz. Passer en maintien au "
                         "chaud, ajouter le parmesan et le beurre.", None)],
        vig=["Les dés de 1 cm cuisent en même temps que le riz ; plus gros, ils resteraient fermes."])

risotto("risotto-saumon-aneth", "Risotto au saumon fumé et à l'aneth", "saumon fumé, crème et aneth à la fin",
        oignon="1 échalote (30 g), hachée finement",
        fin=[creme(100), G("le saumon fumé", "150 g de saumon fumé, en lanières", 150, "saumon fumé", quand="fin"),
             X("l'aneth", "1 c. à soupe d'aneth", "aneth", quand="fin")],
        finir=[("Finir", "Ouvrir, passer en maintien au chaud, ajouter la crème, le saumon fumé et l'aneth, et mélanger "
                         "délicatement.", None)],
        vig=["Le saumon fumé n'a pas besoin de cuire : il est ajouté à la toute fin."])

# ---------------------------------------------------------------- Soupes
def bouillon(ml, cubes=1):
    volume = "1 L" if ml == 1000 else f"{ml // 10} cl"
    return L("l'eau", f"{volume} d'eau avec {cubes} cube{'s' if cubes > 1 else ''} de bouillon de légumes", ml, "eau")


def pdt(n=1):
    return P("la pomme de terre" if n == 1 else "les pommes de terre",
             f"{n} pomme{'s' if n > 1 else ''} de terre ({150 * n} g), en morceaux", n, "pomme de terre", 150 * n)


soupe("potage-poireaux-pdt", "Potage poireaux et pommes de terre", "le grand classique belge",
      [P("les poireaux", "3 poireaux (450 g), en rondelles", 3, "poireau", 450)],
      [G("les pommes de terre", "500 g de pommes de terre, en morceaux", 500, "pomme de terre"), oignon()],
      bouillon(1000, 2), 10, fin=[creme(50, "5 cl de crème fraîche (facultatif)")],
      fin_txt="Ajouter la crème si vous en mettez. ")

soupe("veloute-carottes-cumin", "Velouté de carottes au cumin", "carottes, cumin, une touche d'orange",
      [oignon()], [G("les carottes", "700 g de carottes, en rondelles", 700, "carotte"), pdt(),
                   X("le cumin", "1 c. à café de cumin", "cumin")],
      bouillon(800), 10,
      fin=[L("le jus d'orange", "le jus d'une demi-orange (facultatif)", 50, "jus d'orange", quand="fin")],
      fin_txt="Ajouter le jus d'orange si vous en mettez. ")

soupe("veloute-brocoli", "Velouté de brocoli", "brocoli et fromage frais",
      [oignon()], [G("le brocoli", "600 g de brocoli, en bouquets", 600, "brocoli"), pdt()], bouillon(800), 8,
      fin=[G("le fromage frais", "2 c. à soupe de fromage frais", 40, "fromage frais", quand="fin", type="creme",
             unite="c. à soupe", qte=2)],
      fin_txt="Ajouter le fromage frais. ", genre="tendre")

soupe("veloute-chou-fleur", "Velouté de chou-fleur", "chou-fleur, crème et muscade",
      [oignon()], [G("le chou-fleur", "700 g de chou-fleur, en bouquets", 700, "chou-fleur"), pdt()],
      bouillon(800), 8, fin=[creme(100), X("la muscade", "une pincée de muscade", "muscade", quand="fin")],
      fin_txt="Ajouter la crème et la muscade. ", genre="tendre")

soupe("soupe-tomates", "Soupe de tomates", "tomates, carotte et basilic",
      [oignon(), ail()],
      [P("la carotte", "1 carotte (100 g), en rondelles", 1, "carotte", 100),
       G("les tomates", "800 g de tomates concassées (2 boîtes)", 800, "tomates concassées")],
      bouillon(500), 10,
      fin=[X("le basilic", "quelques feuilles de basilic", "basilic", quand="fin"),
           creme(50, "5 cl de crème fraîche (facultatif)")],
      fin_txt="Ajouter le basilic, et la crème si vous en mettez. ",
      vig=["Verser l'eau d'abord et les tomates par-dessus : la tomate qui accroche au fond peut déclencher "
           "l'erreur 24."], src=[S["darty_erreur24"]])

soupe("veloute-courgettes", "Velouté de courgettes au fromage frais", "courgettes et fromage frais",
      [oignon()], [G("les courgettes", "800 g de courgettes, en rondelles", 800, "courgette")], bouillon(600), 6,
      fin=[G("le fromage frais", "100 g de fromage frais", 100, "fromage frais", quand="fin", type="creme")],
      fin_txt="Ajouter le fromage frais. ", genre="tendre",
      vig=["Les courgettes rendent beaucoup d'eau : c'est pourquoi on met moins de bouillon."])

soupe("veloute-champignons", "Velouté de champignons", "champignons de Paris et crème",
      [echalotes()], [G("les champignons", "600 g de champignons de Paris, émincés", 600, "champignons de Paris"),
                      pdt()],
      bouillon(700), 6, fin=[creme()], fin_txt="Ajouter la crème. ", genre="tendre")

soupe("veloute-butternut", "Velouté de butternut", "butternut, carotte et crème",
      [oignon()], [G("la butternut", "1 kg de butternut épluchée, en cubes de 3 cm", 1000, "butternut"),
                   P("la carotte", "1 carotte (100 g), en rondelles", 1, "carotte", 100)],
      bouillon(800), 12, fin=[creme(100)], fin_txt="Ajouter la crème. ")

soupe("soupe-lentilles-corail", "Soupe de lentilles corail et carottes", "lentilles corail, carottes, cumin, citron",
      [oignon()], [G("les lentilles", "150 g de lentilles corail, rincées", 150, "lentilles corail", absorbe=True),
                   G("les carottes", "400 g de carottes, en rondelles", 400, "carotte"),
                   X("le cumin", "1 c. à café de cumin", "cumin")],
      bouillon(1000), 6, fin=[X("le citron", "le jus d'un demi-citron", "citron", quand="fin")],
      fin_txt="Ajouter le jus de citron. ", genre="corail")

# ---------------------------------------------------------------- Légumineuses
LS = "Légumineuses et soupes"
libre("dahl-lentilles-corail", "Dahl de lentilles corail", "lentilles corail, épices, lait de coco à la fin", LS,
      [HUILE(), oignon(), ail_gingembre(),
       X("les épices", "1 c. à soupe de curry, 1 c. à café de curcuma et 1 c. à café de cumin", "épices"),
       G("les lentilles", "250 g de lentilles corail, rincées", 250, "lentilles corail", absorbe=True),
       P("les carottes", "2 carottes (200 g), en petits dés", 2, "carotte", 200), tomates(200),
       L("le bouillon", "60 cl d'eau avec 1 cube de bouillon de légumes", 600, "eau"),
       SEL("½ c. à café de sel (le bouillon est salé)", 0.5),
       coco(200), X("le citron", "le jus d'un demi-citron vert et de la coriandre", "citron et coriandre", quand="fin")],
      [E("Dorer", "Faire revenir l'oignon dans l'huile, puis l'ail, le gingembre et les épices 1 min.", 4),
       E("Avant de fermer", "Ajouter les lentilles, les carottes, les tomates et le bouillon, saler, puis bien mélanger "
                            "en grattant le fond."),
       E("Sous pression", "Fermer et lancer la cuisson.", 6),
       E("Dorer", "Ouvrir, verser le lait de coco et laisser frémir en remuant. Ajouter le citron et la coriandre : "
                  "le dahl épaissit en refroidissant.", 3)],
      ["Une recette Moulinex cuit ce dahl 6 min sous pression avec le lait de coco dedans ; nous l'ajoutons après, "
       "pour qu'il n'accroche pas.", "Les lentilles corail se défont : c'est normal pour un dahl."],
      [S2["moulinex_dahl"], S2["dubocalalassiette_corail"], S["notice"]])

libre("curry-pois-chiches", "Curry de pois chiches et épinards", "pois chiches en boîte, lait de coco, épinards", LS,
      [HUILE(), oignon(), ail_gingembre(),
       X("le curry", "2 c. à soupe de curry en poudre", "curry"),
       G("les pois chiches", "2 boîtes de pois chiches (480 g égouttés), rincés", 480, "pois chiches"), tomates(),
       L("l'eau", "25 cl d'eau avec ½ cube de bouillon de légumes", 250, "eau"), SEL("½ c. à café de sel", 0.5),
       coco(200), G("les épinards", "150 g de pousses d'épinards", 150, "pousses d'épinards", quand="fin")],
      [E("Dorer", "Faire revenir l'oignon dans l'huile, puis l'ail, le gingembre et le curry 1 min.", 4),
       E("Avant de fermer", "Verser l'eau et gratter le fond, puis ajouter les pois chiches, les tomates et le sel. "
                            "Mélanger."),
       E("Sous pression", "Fermer et lancer la cuisson.", 8),
       E("Dorer", "Ouvrir, ajouter le lait de coco et les épinards, et laisser frémir jusqu'à ce que les épinards "
                  "tombent.", 3)],
      ["Une recette Cookeo publiée cuit un curry de pois chiches en boîte 8 min sous pression."],
      [S["croq_20min"], S["notice"]])

libre("salade-lentilles-vertes", "Salade tiède de lentilles vertes", "lentilles fermes, vinaigrette à la moutarde", LS,
      [G("les lentilles", "300 g de lentilles vertes, rincées", 300, "lentilles vertes", absorbe=True),
       L("l'eau", "1 L d'eau froide, sans sel", 1000, "eau"),
       P("l'oignon", "1 oignon piqué d'un clou de girofle", 1, "oignon", 150),
       P("la carotte", "1 carotte (100 g), en petits dés", 1, "carotte", 100), bouquet(),
       SEL("1 c. à café de sel, ajouté seulement à la fin", 1, quand="fin"),
       L("la vinaigrette", "3 c. à soupe d'huile, 1 c. à soupe de vinaigre et 1 c. à café de moutarde", 60,
         "vinaigrette", quand="fin"),
       X("l'échalote et le persil", "1 échalote hachée et du persil", "échalote et persil", quand="fin")],
      [E("Avant de fermer", "Mettre les lentilles, l'eau froide, l'oignon, la carotte et le bouquet garni dans la cuve, "
                            "sans sel."),
       E("Sous pression", "Fermer et lancer la cuisson.", 15),
       E("Finir", "Égoutter, retirer l'oignon et le bouquet garni. Mélanger les lentilles tièdes avec la vinaigrette, "
                  "l'échalote, le persil et le sel.")],
      ["Ne pas saler l'eau : le sel durcit la peau des lentilles.",
       "15 min gardent les lentilles fermes pour une salade ; un guide Cookeo donne 24 min pour des lentilles bien "
       "tendres."],
      [S2["dubocalalassiette_lentilles_trempage"], S["dubocalalassiette_lentilles"]])

# ---------------------------------------------------------------- Légumes d'accompagnement
PL = "Poissons et légumes"
EAU_PANIER = lambda: L("l'eau", "25 cl d'eau, dans la cuve", 250, "eau")

libre("carottes-vichy", "Carottes Vichy", "carottes glacées au beurre", PL,
      [G("les carottes", "800 g de carottes, en rondelles de 1 cm", 800, "carotte"),
       L("l'eau", "25 cl d'eau", 250, "eau"), G("le beurre", "30 g de beurre", 30, "beurre"),
       G("le sucre", "1 c. à café de sucre", 5, "sucre", unite="c. à café", qte=1), SEL("½ c. à café de sel", 0.5),
       X("le persil", "du persil haché", "persil", quand="fin")],
      [E("Avant de fermer", "Mettre les carottes, l'eau, le beurre, le sucre et le sel dans la cuve."),
       E("Sous pression", "Fermer et lancer la cuisson.", 6),
       E("Dorer", "Ouvrir et laisser le liquide s'évaporer couvercle ouvert, en remuant, jusqu'à ce que les carottes "
                  "soient brillantes. Parsemer de persil.", 6)],
      ["Les guides donnent de 3 à 8 min pour des carottes sous pression ; 6 min pour des rondelles de 1 cm."],
      [S2["umvie_cocotte"], S2["dubocalalassiette_equivalence"], S["dubocalalassiette_pdt_carottes"]])

libre("pommes-de-terre-vapeur", "Pommes de terre vapeur persillées", "pommes de terre en quartiers au panier", PL,
      [EAU_PANIER(), G("les pommes de terre", "1 kg de pommes de terre fermes, en quartiers", 1000, "pomme de terre"),
       SEL(), G("le beurre", "20 g de beurre et du persil haché", 20, "beurre et persil", quand="fin")],
      [E("Avant de fermer", "Verser l'eau dans la cuve. Mettre les pommes de terre dans le panier vapeur, les saler, "
                            "puis poser le panier dans la cuve."),
       E("Vapeur", "Fermer et lancer la cuisson.", 12),
       E("Finir", "Quand il ne sort plus de vapeur, ouvrir, vérifier la cuisson avec la pointe d'un couteau, puis "
                  "mélanger avec le beurre et le persil.")],
      ["Le livret SEB donne 12 min de vapeur pour des pommes de terre en quartiers ; en rondelles de 1,5 cm, 6 min "
       "suffisent."],
      [S2["selectra_seb"], S2["umvie_cocotte"], S["dubocalalassiette_pdt_carottes"]])

libre("puree-maison", "Purée de pommes de terre", "pommes de terre vapeur écrasées au lait et au beurre", PL,
      [EAU_PANIER(), G("les pommes de terre", "1 kg de pommes de terre farineuses (bintje), en morceaux de 3 cm", 1000,
                       "pomme de terre farineuse"),
       L("le lait", "20 cl de lait", 200, "lait", quand="fin", mousse=True),
       G("le beurre", "40 g de beurre", 40, "beurre", quand="fin"),
       SEL("1 c. à café de sel et une pincée de muscade", 1, quand="fin")],
      [E("Avant de fermer", "Verser l'eau dans la cuve, mettre les pommes de terre dans le panier vapeur et poser le "
                            "panier dans la cuve."),
       E("Vapeur", "Fermer et lancer la cuisson.", 10),
       E("Dorer", "Ouvrir, sortir le panier et vider la cuve. Y chauffer le lait et le beurre, ajouter les pommes de "
                  "terre, le sel et la muscade, et écraser au presse-purée.", 2)],
      ["Écraser au presse-purée plutôt qu'au mixeur, qui rend la purée collante.",
       "Les guides donnent 8 à 10 min sous pression pour des pommes de terre en morceaux."],
      [S["demotivateur_meilleures"], S2["umvie_cocotte"], S2["selectra_seb"]])

libre("brocoli-ail", "Brocoli à l'ail et à l'huile d'olive", "brocoli vapeur, ail doré, citron", PL,
      [EAU_PANIER(), G("le brocoli", "600 g de brocoli, en bouquets", 600, "brocoli"),
       HUILE("2 c. à soupe d'huile d'olive"), ail("2 gousses d'ail, émincées"), SEL("½ c. à café de sel", 0.5),
       X("le citron", "un filet de jus de citron", "citron", quand="fin")],
      [E("Avant de fermer", "Verser l'eau dans la cuve, mettre le brocoli dans le panier vapeur et poser le panier dans "
                            "la cuve."),
       E("Vapeur", "Fermer et lancer la cuisson.", 4),
       E("Dorer", "Ouvrir, sortir le panier et vider la cuve. Y chauffer l'huile avec l'ail 1 min, ajouter le brocoli, "
                  "le sel et le citron, et mélanger.", 2)],
      ["Les tableaux donnent 3 à 5 min pour le brocoli sous pression : au-delà, il se défait."],
      [S["dubocalalassiette_legumes"], S2["dubocalalassiette_equivalence"]])

# ---------------------------------------------------------------- Poissons
POISSON = "Les guides donnent 3 à 5 min pour un poisson au Cookeo ; si votre modèle propose une cuisson douce, la choisir."
libre("cabillaud-vapeur-citron", "Cabillaud vapeur, beurre citronné", "pavés de cabillaud au panier, beurre au citron", PL,
      [EAU_PANIER(), P("le cabillaud", "4 pavés de cabillaud (600 g environ)", 4, "pavé de cabillaud", 600),
       SEL(), G("le beurre", "40 g de beurre", 40, "beurre", quand="fin"),
       X("le citron et le persil", "le jus d'un citron et du persil haché", "citron et persil", quand="fin")],
      [E("Avant de fermer", "Verser l'eau dans la cuve. Poser les pavés salés et poivrés dans le panier vapeur, sans "
                            "boucher tous les trous, et placer le panier dans la cuve."),
       E("Vapeur", "Fermer et lancer la cuisson.", 4),
       E("Dorer", "Retirer le poisson et vider la cuve. Y faire fondre le beurre avec le citron et le persil, puis en "
                  "napper le poisson.", 1)],
      [POISSON, "Le poisson est cuit quand sa chair se sépare en lamelles nacrées."],
      [S2["umvie_cocotte"], S2["notice_cookeo_douce"], S["darty_saumon_panier"]])

libre("blanquette-saumon", "Blanquette de saumon", "saumon poché dans le bouillon, sauce crème liée", PL,
      [HUILE(), echalotes(), P("les carottes", "2 carottes (200 g), en rondelles fines", 2, "carotte", 200),
       P("le poireau", "1 blanc de poireau (150 g), en rondelles", 1, "poireau", 150),
       L("le bouillon", "40 cl d'eau avec 1 cube de bouillon de légumes", 400, "eau"),
       P("le saumon", "4 pavés de saumon (600 g environ) sans peau, en gros morceaux", 4, "pavé de saumon", 600),
       SEL("½ c. à café de sel (le bouillon est salé) et du poivre", 0.5),
       creme(150), G("la maïzena", "1 c. à soupe de maïzena délayée dans la crème froide", 10, "maïzena", quand="fin",
                     unite="c. à soupe", qte=1), X("le citron", "le jus d'un demi-citron", "citron", quand="fin")],
      [E("Dorer", "Faire revenir les échalotes, les carottes et le poireau dans l'huile.", 3),
       E("Avant de fermer", "Verser le bouillon, gratter le fond, puis poser les morceaux de saumon. Saler et poivrer."),
       E("Sous pression", "Fermer et lancer la cuisson.", 6),
       E("Dorer", "Ouvrir, retirer délicatement le saumon. Ajouter la crème mélangée à la maïzena et laisser épaissir "
                  "en remuant, puis le citron. Remettre le saumon et servir.", 3)],
      ["Une recette Cookeo publiée cuit cette blanquette 6 min sous pression, crème et maïzena ajoutées après."],
      [S["croq_20min"], S["umvie_saumon"], S["notice"]])

libre("cabillaud-provencale", "Cabillaud à la provençale", "pavés posés sur une sauce tomate, poivron et olives", PL,
      [HUILE("1 c. à soupe d'huile d'olive"), oignon(), ail(),
       P("le poivron", "1 poivron (150 g), en lanières", 1, "poivron", 150),
       L("l'eau", "25 cl d'eau", 250, "eau"), tomates(),
       X("les herbes", "1 c. à café d'herbes de Provence", "herbes de Provence"),
       P("le cabillaud", "4 pavés de cabillaud (600 g environ)", 4, "pavé de cabillaud", 600),
       SEL("½ c. à café de sel et du poivre", 0.5),
       G("les olives", "50 g d'olives noires et du basilic", 50, "olives et basilic", quand="fin")],
      [E("Dorer", "Faire revenir l'oignon, l'ail et le poivron dans l'huile.", 4),
       E("Avant de fermer", "Verser l'eau et gratter le fond, ajouter les tomates et les herbes, puis poser les pavés "
                            "salés et poivrés sur la sauce, sans mélanger."),
       E("Sous pression", "Fermer et lancer la cuisson.", 4),
       E("Finir", "Ouvrir, ajouter les olives et le basilic. Servir le poisson nappé de sauce.")],
      [POISSON, "Les tomates en boîte ne comptent pas comme liquide : les 25 cl d'eau évitent le message de manque "
                "de liquide."],
      [S2["umvie_cocotte"], S2["notice_cookeo_douce"]])

# ---------------------------------------------------------------- Desserts
D = "Desserts"
RAMEQUINS = "Couvrir chaque ramequin d'aluminium pour que la vapeur condensée ne tombe pas dedans."
libre("creme-caramel", "Crèmes caramel en ramequins", "6 ramequins cuits à la vapeur sous pression", D,
      [G("le caramel", "caramel liquide pour le fond de 6 ramequins", 60, "caramel liquide"),
       G("le lait", "50 cl de lait entier", 515, "lait entier", unite="cl", qte=50),
       P("les œufs", "3 œufs", 3, "œuf", 150), G("le sucre", "70 g de sucre", 70, "sucre"),
       X("la vanille", "1 sachet de sucre vanillé", "vanille"), EAU_PANIER()],
      [E("Préparer", "Napper le fond des ramequins de caramel. Fouetter les œufs avec le sucre et la vanille, ajouter "
                     "le lait, puis remplir les ramequins. " + RAMEQUINS),
       E("Avant de fermer", "Verser l'eau dans la cuve et poser les ramequins dans le panier vapeur."),
       E("Sous pression", "Fermer et lancer la cuisson.", 9),
       E("Finir", "Ouvrir quand il ne sort plus de vapeur : les crèmes doivent être prises mais trembler au centre. "
                  "Laisser refroidir, puis 2 h au réfrigérateur avant de démouler.")],
      ["Une recette Cookeo cuit ces crèmes 9 min et une recette d'autocuiseur 8 min.", RAMEQUINS],
      [S["croq_desserts"], S2["instantpot_caramel"]], portions=6, sel_justifie="dessert : pas de sel")

libre("flan-caramel", "Grand flan au caramel", "lait concentré sucré, cuit dans un moule de 18 cm", D,
      [G("le caramel", "caramel liquide pour le fond du moule", 60, "caramel liquide"),
       P("les œufs", "4 œufs", 4, "œuf", 200),
       G("le lait concentré", "1 boîte de lait concentré sucré (397 g)", 397, "lait concentré sucré"),
       G("le lait", "40 cl de lait", 410, "lait", unite="cl", qte=40),
       G("la maïzena", "30 g de maïzena", 30, "maïzena"),
       L("l'eau", "40 cl d'eau, dans la cuve", 400, "eau")],
      [E("Préparer", "Napper de caramel le fond d'un moule de 18 cm au plus, sans oreilles. Fouetter les œufs, le lait "
                     "concentré, le lait et la maïzena, verser dans le moule et le couvrir d'aluminium bien serré."),
       E("Avant de fermer", "Verser l'eau dans la cuve, poser le moule dans le panier vapeur et placer le panier."),
       E("Sous pression", "Fermer et lancer la cuisson.", 30),
       E("Finir", "Ouvrir quand il ne sort plus de vapeur : le centre doit être pris. Laisser refroidir 1 h, puis 3 h "
                  "au réfrigérateur avant de démouler.")],
      ["Recette proche d'un flan Moulinex cuit 30 min avec 40 cl d'eau dans la cuve.",
       "Le moule ne doit pas dépasser 18 cm ni avoir d'oreilles, pour entrer dans le panier."],
      [S2["moulinex_flan"], S2["dubocalalassiette_desserts"]], portions=8, sel_justifie="dessert : pas de sel")

libre("gateau-yaourt", "Gâteau au yaourt", "le gâteau des enfants, cuit à la vapeur", D,
      [G("le yaourt", "1 yaourt nature (125 g)", 125, "yaourt nature"),
       G("le sucre", "2 pots de sucre (environ 200 g)", 200, "sucre"),
       G("la farine", "3 pots de farine (environ 210 g)", 210, "farine"),
       G("l'huile", "½ pot d'huile (environ 6 cl)", 55, "huile", unite="cl", qte=6),
       P("les œufs", "3 œufs", 3, "œuf", 150),
       G("la levure", "1 sachet de levure chimique", 11, "levure chimique", unite="sachet", qte=1),
       EAU_PANIER()],
      [E("Préparer", "Mélanger le yaourt, le sucre et les œufs, puis la farine, la levure et l'huile. Verser dans un "
                     "moule beurré de 18 cm au plus, rempli à moitié, et le couvrir d'aluminium en laissant de la "
                     "place pour qu'il gonfle."),
       E("Avant de fermer", "Verser l'eau dans la cuve, poser le moule dans le panier vapeur et placer le panier."),
       E("Sous pression", "Fermer et lancer la cuisson.", 30),
       E("Finir", "Ouvrir quand il ne sort plus de vapeur : la lame d'un couteau doit ressortir sèche ; sinon, 5 min "
                  "de plus. Laisser tiédir avant de démouler.")],
      ["Une recette Cookeo cuit ce gâteau 30 min ; un gâteau marbré publié demande 45 min dans un moule à cake.",
       "Le gâteau ne dore pas à la vapeur : c'est normal."],
      [S["croq_desserts"], S["demotivateur_meilleures"], S2["dubocalalassiette_desserts"]], portions=6,
      sel_justifie="dessert : pas de sel")
# l'huile, le lait des crèmes et du flan vont dans la pâte ou les ramequins : notés en grammes, ils ne comptent pas
# comme liquide de cuisson dans la cuve

libre("moelleux-coulant", "Moelleux au chocolat coulant", "4 ramequins, cœur coulant", D,
      [G("le chocolat", "100 g de chocolat noir", 100, "chocolat noir"), G("le beurre", "100 g de beurre", 100, "beurre"),
       P("les œufs", "2 œufs", 2, "œuf", 100), G("le sucre", "70 g de sucre", 70, "sucre"),
       G("la farine", "50 g de farine", 50, "farine"), EAU_PANIER()],
      [E("Préparer", "Faire fondre le chocolat avec le beurre. Fouetter les œufs et le sucre, ajouter la farine puis le "
                     "chocolat. Verser dans 4 ramequins beurrés. " + RAMEQUINS),
       E("Avant de fermer", "Verser l'eau dans la cuve et poser les ramequins dans le panier vapeur."),
       E("Sous pression", "Fermer et lancer la cuisson (en basse pression si votre modèle la propose).", 8),
       E("Finir", "Ouvrir quand il ne sort plus de vapeur et servir tiède : le cœur reste coulant.")],
      ["Une recette Cookeo et une recette Moulinex en basse pression donnent toutes deux 8 min.", RAMEQUINS],
      [S["croq_desserts"], S2["moulinex_fondant_express"]], sel_justifie="dessert : pas de sel")

libre("riz-au-lait-chocolat", "Riz au lait au chocolat", "même méthode sans débordement, chocolat à la fin", D,
      [G("le riz", "180 g de riz rond", 180, "riz rond", absorbe=True), L("l'eau", "40 cl d'eau", 400, "eau"),
       SEL("1 pincée de sel", 1, "pincée"),
       L("le lait", "80 cl de lait entier", 800, "lait entier", quand="fin", mousse=True),
       G("le sucre", "60 g de sucre", 60, "sucre", quand="fin"),
       G("le chocolat", "100 g de chocolat noir, haché", 100, "chocolat noir", quand="fin")],
      [E("Avant de fermer", "Mettre le riz, l'eau et le sel dans la cuve et mélanger."),
       E("Sous pression", "Fermer et lancer la cuisson : le riz gonfle dans l'eau, sans lait.", 5),
       E("Dorer", "Ouvrir quand il ne sort plus de vapeur. Ajouter le lait et le sucre, et laisser frémir couvercle "
                  "ouvert (en rissolage doux si votre modèle le propose), en remuant et en grattant le fond toutes "
                  "les 2 min.", 12),
       E("Finir", "Passer en maintien au chaud, ajouter le chocolat et remuer jusqu'à ce qu'il fonde. Servir tiède ou "
                  "froid.")],
      ["Le lait ne passe jamais sous pression : c'est lui qui déborde dans les témoignages d'utilisateurs.",
       "Le chocolat est ajouté hors ébullition pour ne pas brûler au fond."],
      [S["croq_desserts"], S["darty_rizaulait_debord"], S["electroguide_rizaulait"], S["notice"]], portions=6)

libre("compote-pommes-poires", "Compote pommes-poires à la cannelle", "pommes et poires, cannelle", D,
      [L("l'eau", "25 cl d'eau", 250, "eau"), L("le citron", "le jus d'un demi-citron", 20, "jus de citron"),
       G("le sucre", "30 g de sucre (facultatif) et 1 c. à café de cannelle", 30, "sucre et cannelle"),
       G("les pommes", "1 kg de pommes, pelées, en quartiers", 1000, "pommes", mousse=True),
       G("les poires", "500 g de poires pas trop mûres, pelées, en quartiers", 500, "poires", mousse=True)],
      [E("Avant de fermer", "Verser l'eau, le jus de citron, le sucre et la cannelle au fond de la cuve, puis ajouter "
                            "les fruits. Ne pas dépasser cette quantité."),
       E("Sous pression", "Fermer et lancer la cuisson.", 6),
       E("Finir", "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir, puis écraser au presse-purée. Si c'est trop "
                  "liquide, 5 min en mode dorer en remuant.")],
      ["Une recette Cookeo publiée cuit une compote pommes-poires 6 min sous pression.",
       "Les fruits moussent : des utilisateurs ont vu du jus sortir par la valve avec une compote trop abondante."],
      [S["croq_desserts"], S["moulinex_compote_rhubarbe"], S["darty_sortie_vapeur"]], portions=6,
      sel_justifie="dessert aux fruits : pas de sel")
