/* Cooketmoi : modèles, calcul des portions et contrôles de sécurité.
   Tout est calculé ici par le programme, jamais par une IA.
   Les règles reprennent recettes/moteur.py (voir CLAUDE.md, « Faits Cookeo »). */
(function (racine) {
  "use strict";

  // Capacités utiles d'après les notices officielles (voir CLAUDE.md).
  var MODELES = [
    { id: "cookeo6", groupe: "Cuve 6 L", nom: "Cookeo ou Cookeo+", info: "Avec molette", cuve: "6 L", utile: 4.0 },
    { id: "wifi", groupe: "Cuve 6 L", nom: "Cookeo connecté (Wi-Fi)", info: "Wi-Fi 8, 9 ou 10 en 1", cuve: "6 L", utile: 4.0 },
    { id: "touch", groupe: "Cuve 6 L", nom: "Cookeo Touch ou Touch Pro", info: "Écran tactile", cuve: "6 L", utile: 4.0 },
    { id: "cook4me", groupe: "Cuve 6 L", nom: "Tefal Cook4me", info: "Cook4me, Cook4me+ ou Touch", cuve: "6 L", utile: 4.0 },
    { id: "mini", groupe: "Petite cuve 3 L", nom: "Cookeo+ Mini", info: "Avec molette", cuve: "3 L", utile: 2.0, mini: true },
    { id: "touchmini", groupe: "Petite cuve 3 L", nom: "Cookeo Touch Mini", info: "Écran tactile", cuve: "3 L", utile: 2.0, mini: true },
    { id: "infinity", groupe: "Airfryer intégré", nom: "Cookeo Infinity", info: "Couvercle airfryer", cuve: "6,5 L", utile: 4.3 }
  ];

  var LIQUIDE_MIN_ML = 200;    // en dessous : erreur (forum SAV Darty, FAQ Moulinex Cookeo+)
  var LIQUIDE_MARGE_ML = 250;  // notice du Cookeo Infinity : 25 cl minimum ; on l'exige partout
  var RATIO_ERREUR = 1.5;      // ml de liquide par g de riz ou de pâtes
  var RATIO_ALERTE = 2.0;
  var SEUIL_ALERTE = 0.9;      // alerte au-delà de 90 % d'une limite

  function modele(id) {
    for (var i = 0; i < MODELES.length; i++) if (MODELES[i].id === id) return MODELES[i];
    return null;
  }

  function portionsParDefaut(recette, m) {
    return m && m.mini ? Math.max(1, Math.round(recette.portions / 2)) : recette.portions;
  }

  function aMode(recette, prefixe) {
    return recette.etapes.some(function (e) { return e.mode.toLowerCase().indexOf(prefixe) === 0; });
  }

  function volume(ingredients, quand, f) {
    var ml = 0;
    ingredients.forEach(function (i) {
      if (quand.indexOf(i.quand) < 0) return;
      if (i.ml) ml += i.ml * f; else if (i.g) ml += i.g * f;
    });
    return ml / 1000;
  }

  function liquideDebut(ingredients, f) {
    var ml = 0;
    ingredients.forEach(function (i) {
      if (i.type === "liquide" && i.quand === "debut" && i.ml) ml += i.ml * f;
    });
    return ml;
  }

  function fmt(n, dec) {
    return n.toFixed(dec).replace(".", ",");
  }

  /* Contrôle une recette pour un modèle et un nombre de personnes.
     Renvoie { ok, erreurs[], alertes[], lignes[], eauAjoutee } ; chaque ligne : { ok, niveau, texte }. */
  function controler(recette, m, portions) {
    var f = portions / recette.portions;
    var ing = recette.ingredients;
    var cap = m.utile;
    var lignes = [];
    var eauAjoutee = 0;
    var sousPression = aMode(recette, "sous pression") || aMode(recette, "vapeur");

    function ajouter(niveau, texte) { lignes.push({ niveau: niveau, ok: niveau === "ok", texte: texte }); }

    if (sousPression) {
      var liq = liquideDebut(ing, f);
      // Jamais sous 25 cl : le programme ajoute l'eau manquante et le montre (règle du mode Mini).
      if (liq < LIQUIDE_MARGE_ML) {
        eauAjoutee = Math.ceil((LIQUIDE_MARGE_ML - liq) / 10) * 10;
        liq += eauAjoutee;
      }
      if (liq < LIQUIDE_MIN_ML) ajouter("erreur", "Liquide : " + fmt(liq / 10, 0) + " cl, il en faut au moins 20");
      else if (liq < LIQUIDE_MARGE_ML) ajouter("alerte", "Liquide : " + fmt(liq / 10, 0) + " cl, prévois 25 cl");
      else ajouter("ok", "Liquide : " + fmt(liq / 10, 0) + " cl (minimum 25 cl)");

      var amidon = 0;
      ing.forEach(function (i) { if (i.absorbe && i.quand === "debut" && i.g) amidon += i.g * f; });
      if (amidon) {
        var ratio = liq / amidon;
        if (ratio < RATIO_ERREUR) ajouter("erreur", "Riz ou pâtes : pas assez de liquide (rapport " + fmt(ratio, 1) + ")");
        else if (ratio < RATIO_ALERTE) ajouter("alerte", "Riz ou pâtes : liquide un peu juste (rapport " + fmt(ratio, 1) + ")");
        else ajouter("ok", "Riz ou pâtes : au moins 2 fois leur poids en liquide");
      }

      var gonfle = ing.some(function (i) { return i.gonfle && (i.quand === "debut" || i.quand === "milieu"); });
      if (gonfle) {
        var vp = volume(ing, ["debut", "milieu"], f) + eauAjoutee / 1000;
        var moitie = cap / 2;
        var t = "Aliments qui gonflent : " + fmt(vp, 1) + " L, moitié de la cuve = " + fmt(moitie, 2).replace(/,?0+$/, "") + " L";
        if (vp > moitie) ajouter("erreur", t);
        else if (vp > SEUIL_ALERTE * moitie) ajouter("alerte", t);
        else ajouter("ok", t);
      }
    }

    var vt = volume(ing, ["debut", "milieu", "fin"], f) + eauAjoutee / 1000;
    var tv = "Remplissage : " + fmt(vt, 1) + " L sur " + fmt(cap, 1).replace(",0", "") + " L utiles";
    if (vt > cap) ajouter("erreur", tv);
    else if (vt > SEUIL_ALERTE * cap) ajouter("alerte", tv + " (presque plein)");
    else ajouter("ok", tv);

    ing.forEach(function (i) {
      if (i.type === "creme" && i.quand === "debut") ajouter("alerte", "Crème avant la pression : risque de débordement");
    });

    var erreurs = lignes.filter(function (l) { return l.niveau === "erreur"; });
    var alertes = lignes.filter(function (l) { return l.niveau === "alerte"; });
    return { ok: erreurs.length === 0, erreurs: erreurs, alertes: alertes, lignes: lignes, eauAjoutee: eauAjoutee, volume: vt };
  }

  // ---------- Recalcul des quantités dans le texte d'un ingrédient ----------

  var FRACTIONS = { "½": 0.5, "¼": 0.25, "¾": 0.75 };

  function arrondir(v, unite) {
    if (unite === "kg") return Math.round(v * 10) / 10;
    if (unite === "g") return v < 50 ? Math.max(5, Math.round(v / 5) * 5) : Math.round(v / 10) * 10;
    if (/^(cl|ml)$/.test(unite)) return Math.max(1, Math.round(v));
    if (unite === "l") return Math.round(v * 10) / 10;
    return Math.max(0.5, Math.round(v * 2) / 2); // pièces, cuillères, boîtes : par demi
  }

  function ecrire(v) {
    var entier = Math.floor(v), reste = v - entier;
    if (Math.abs(reste - 0.5) < 1e-9) return entier ? entier + " ½" : "½";
    if (reste === 0) return String(entier);
    return fmt(v, 1);
  }

  // Nombre suivi d'un mot : on ne touche pas aux durées, températures, tailles ou pourcentages.
  var NOMBRE = /(\d+(?:[.,]\d+)?|[½¼¾])(\s*)([a-zA-Zàâçéèêëîïôûùœ.°%]*)/g;
  var NE_PAS_TOUCHER = /^(min|minutes?|h|heures?|cm|mm|°|°c|%|s)$/i;

  var UNITES = /^(g|kg|cl|ml|l|c)$/i;
  // « 10 ou 11 min », « 5 à 8 min » : le premier nombre est aussi une durée.
  var SUITE_DUREE = /^\s*(ou|à|-)\s*\d+(?:[.,]\d+)?\s*(min|h|°|cm|mm)/i;

  function accorder(mot, avant, apres) {
    if (!mot || mot.length < 3 || UNITES.test(mot.replace(/\.$/, ""))) return mot;
    if (avant < 2 && apres >= 2 && !/[sx]$/i.test(mot)) return mot + "s";
    if (avant >= 2 && apres < 2 && /s$/i.test(mot)) return mot.slice(0, -1);
    return mot;
  }

  function recalculerTexte(texte, f) {
    if (Math.abs(f - 1) < 1e-9) return texte;
    return texte.replace(NOMBRE, function (tout, nombre, espace, mot, pos) {
      if (NE_PAS_TOUCHER.test(mot)) return tout;
      if (!mot && SUITE_DUREE.test(texte.slice(pos + tout.length))) return tout;
      if (/^(ou|à)$/i.test(mot) && SUITE_DUREE.test(texte.slice(pos + nombre.length))) return tout;
      var v = FRACTIONS[nombre] !== undefined ? FRACTIONS[nombre] : parseFloat(nombre.replace(",", "."));
      var unite = mot.toLowerCase().replace(/\.$/, "");
      var n = arrondir(v * f, unite);
      if (unite === "g" && n >= 1000) return fmt(Math.round(n / 100) / 10, 1).replace(",0", "") + espace + "kg";
      return ecrire(n) + espace + accorder(mot, v, n);
    });
  }

  var api = {
    MODELES: MODELES, modele: modele, portionsParDefaut: portionsParDefaut,
    controler: controler, recalculerTexte: recalculerTexte
  };
  if (typeof module === "object" && module.exports) module.exports = api; else racine.Controles = api;
})(this);
