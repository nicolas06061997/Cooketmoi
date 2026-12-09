/* Cooketmoi : liste de courses calculée par le programme (jamais par une IA).
   Additionne les ingrédients des recettes choisies, pour le nombre de personnes choisi, et les range par rayon. */
(function (racine) {
  "use strict";

  function sa(s) { return String(s || "").replace(/œ/g, "oe").replace(/Œ/g, "Oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

  var RAYONS = [
    ["Épicerie", /\b(pates?|spaghettis?|penne|tagliatelles?|fusillis?|macaronis?|coquillettes?|farfalles?|linguines?|riz|farine|sucre|maizena|fecule|semoule|lentilles?|pois chiches?|pois casses?|haricots (blancs|rouges|secs|noirs)|flageolets?|quinoa|boulgour|bouillon|fond de|concentre|concassees?|pelees?|coulis|passata|pulpe|sauce tomate|lait de coco|creme de coco|huile|chocolat|cacao|levure|chapelure|pruneaux|raisins secs|amandes|noix|noisettes|abricots secs|conserve|boite|thon en boite|thon au naturel|biscuits?|caramel|cassonade|sirop|pain|pain de mie|vinaigrette|mais)\b/],
    ["Épices et condiments", /\b(sel|poivre|paprika|cumin|curry|curcuma|thym|laurier|romarin|origan|herbes de provence|muscade|cannelle|gingembre moulu|piment d'espelette|clous? de girofle|bouquet garni|ras el hanout|garam masala|coriandre moulue|cardamome|safran|quatre epices|epices?|vanille|moutarde|vinaigre|sauce soja|ketchup|harissa|cornichons?|capres?|olives?|miel|estragon)\b/],
    ["Boissons", /\b(vin|biere|cidre|jus|porto|rhum|cognac|calvados|madere|alcool)\b/],
    ["Crèmerie", /\b(lait|creme|beurre|fromage|parmesan|gruyere|emmental|comte|mozzarella|feta|oeufs?|jaunes? d'oeufs?|yaourts?|mascarpone|ricotta|chevre|boursin|cheddar|pecorino)\b/],
    ["Poissonnerie", /\b(saumon|cabillaud|thon|crevettes?|moules?|poissons?|colin|merlu|lieu|truite|dorade|lotte|haddock|sole|calamars?|noix de saint-jacques)\b/],
    ["Boucherie et volaille", /\b(boeuf|veau|porc|agneau|lapin|poulet|dinde|canard|lardons?|saucisses?|chorizo|jambon|bacon|viande|paleron|joue|echine|merguez|boulettes?|hache|poitrine|magret|travers|volaille|cuisses?|escalopes?|petit sale|andouille|pancetta|os a moelle|carbonnades?)\b/],
    ["Fruits et légumes", /\b(oignons?|echalotes?|ail|carottes?|pommes? de terre|tomates?|poivrons?|courgettes?|aubergines?|poireaux?|celeri|champignons?|citrons?|pommes?|poires?|bananes?|navets?|panais|potiron|potimarron|butternut|courges?|brocolis?|choux?|chou-fleur|epinards?|salade|persil|coriandre|ciboulette|basilic|aneth|menthe|gingembre|patates? douces?|fenouil|endives?|oranges?|citron vert|avocats?|concombres?|radis|petits pois|feves|cebettes?|piments?|pruneaux frais|raisins?|fruits?|haricots verts|aromates)\b/],
    ["Surgelés", /\bsurgel/]
  ];
  var ORDRE = ["Fruits et légumes", "Boucherie et volaille", "Poissonnerie", "Crèmerie", "Épicerie", "Épices et condiments", "Boissons", "Surgelés", "Autres"];

  function rayon(nom) {
    var n = sa(nom);
    for (var i = 0; i < RAYONS.length; i++) if (RAYONS[i][1].test(n)) return RAYONS[i][0];
    return "Autres";
  }

  // Clé de regroupement : nom sans parenthèses ni accents, au singulier.
  function cleNom(nom) {
    return sa(nom).replace(/\(.*?\)/g, " ").replace(/,.*$/, "").replace(/\b(frais|fraiche|fraiches|bio|gros|grosse|moyens?|moyennes?|petits?|petites?)\b/g, " ")
      .replace(/[^a-z' -]/g, " ").split(/\s+/).filter(Boolean).map(function (m) { return m.length > 3 ? m.replace(/[sx]$/, "") : m; }).join(" ");
  }

  function groupeUnite(u) {
    if (u === "g" || u === "kg") return "g";
    if (u === "cl" || u === "ml" || u === "l" || u === "dl") return "ml";
    return u || "pièce";
  }

  function versBase(i) {
    var u = groupeUnite(i.unite);
    if (u === "g") return i.unite === "kg" ? i.qte * 1000 : i.qte;
    if (u === "ml") return i.qte * ({ ml: 1, cl: 10, dl: 100, l: 1000 }[i.unite] || 1);
    return i.qte;
  }

  function fmt(n) { return String(n).replace(".", ","); }
  function demi(v) { var r = Math.ceil(v * 2 - 1e-9) / 2; var e = Math.floor(r); return r - e ? (e ? e + " ½" : "½") : String(e); }

  function afficherQte(v, u, mot) {
    if (u === "g") return v >= 1000 ? fmt(Math.round(v / 100) / 10) + " kg" : (v < 50 ? Math.max(5, Math.ceil(v / 5) * 5) : Math.ceil(v / 10) * 10) + " g";
    if (u === "ml") return v >= 1000 ? fmt(Math.round(v / 100) / 10) + " L" : Math.max(1, Math.round(v / 10)) + " cl";
    if (u === "pièce") return demi(v) + (mot ? " " + (v > 1 ? mot.replace(/([^sx])$/, "$1s") : mot.replace(/s$/, "")) : "");
    return demi(v) + " " + u;
  }

  var MOTS = /^\s*[\d½¼¾.,\s]+\s*(gousses?|tranches?|brins?|feuilles?|branches?|bottes?|cubes?|morceaux?|bouquets?)\b/i;

  /* choix : [{ recette, portions }]. Renvoie [{ rayon, articles: [{ cle, nom, qte, recettes[] }] }]. */
  function calculer(choix) {
    var parCle = {};
    choix.forEach(function (c) {
      var r = c.recette, f = c.portions / r.portions;
      r.ingredients.forEach(function (i) {
        var n = sa(i.nom);
        if (i.type === "liquide" && /^eau\b/.test(n)) return; // l'eau du robinet ne s'achète pas
        var cle = cleNom(i.nom);
        if (!cle) return;
        var a = parCle[cle];
        if (!a) a = parCle[cle] = { cle: cle, nom: i.nom.replace(/\s*\(.*?\)/g, "").replace(/,.*$/, "").trim(), quantites: {}, mots: {}, recettes: [] };
        if (a.recettes.indexOf(r.nom) < 0) a.recettes.push(r.nom);
        if (i.qte === null || i.qte === undefined || i.type === "epice" && !i.g || i.type === "assaisonnement") return;
        var u = groupeUnite(i.unite);
        var Ctl = racine.Controles || (typeof require === "function" ? require("./controles.js") : null);
        a.quantites[u] = (a.quantites[u] || 0) + versBase(i) * (Ctl ? Ctl.facteur(i, f) : f);
        var m = String(i.t || "").match(MOTS);
        if (u === "pièce" && m) a.mots[u] = m[1].toLowerCase();
      });
    });
    var rayons = {};
    Object.keys(parCle).forEach(function (k) {
      var a = parCle[k];
      var q = Object.keys(a.quantites).sort().map(function (u) { return afficherQte(a.quantites[u], u, a.mots[u]); }).join(" + ");
      var ry = rayon(a.nom);
      (rayons[ry] = rayons[ry] || []).push({ cle: a.cle, nom: a.nom.charAt(0).toUpperCase() + a.nom.slice(1), qte: q, recettes: a.recettes });
    });
    return ORDRE.filter(function (r) { return rayons[r]; }).map(function (r) {
      return { rayon: r, articles: rayons[r].sort(function (x, y) { return x.nom.localeCompare(y.nom, "fr"); }) };
    });
  }

  function texte(rayons, extras) {
    var l = ["🛒 Liste de courses (Cooketmoi)"];
    rayons.forEach(function (r) {
      l.push("", r.rayon.toUpperCase());
      r.articles.forEach(function (a) { l.push("☐ " + a.nom + (a.qte ? " : " + a.qte : "")); });
    });
    if (extras && extras.length) { l.push("", "EN PLUS"); extras.forEach(function (e) { l.push("☐ " + e); }); }
    return l.join("\n");
  }

  var api = { calculer: calculer, rayon: rayon, cleNom: cleNom, texte: texte };
  if (typeof module === "object" && module.exports) module.exports = api; else racine.Courses = api;
})(this);
