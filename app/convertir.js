/* Cooketmoi : convertisseur « recette normale → recette Cookeo ».
   Règle n°1 : zéro erreur silencieuse. Tout ce qui n'est pas compris avec certitude devient un « doute »
   qui bloque la recette jusqu'à ce que la famille le corrige. Rien n'est deviné.
   - Lecture : chaque ligne d'ingrédient est lue (quantité, unité, nom).
   - Double lecture : chaque nombre de la ligne doit être expliqué par la lecture ; sinon, doute.
   - Temps : uniquement ceux du référentiel sourcé (references.js, au moins 2 sources par temps).
   - Liquide, remplissage, crème après la pression : contrôlés ensuite par controles.js.
   Aucune IA ici : tout tourne sur le téléphone, même sans internet. */
(function (racine) {
  "use strict";

  var REF = typeof module === "object" && module.exports ? require("./references.js") : racine.References;

  function sa(s) { return String(s || "").replace(/œ/g, "oe").replace(/Œ/g, "Oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function arr10(v) { return Math.round(v / 10) * 10; }

  // ---------- Vocabulaire ----------

  var MOTS_NOMBRES = { demi: 0.5, "un demi": 0.5, "une demie": 0.5, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, dix: 10, douze: 12 };
  var FRACTIONS = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };

  // [expression (sur texte sans accents), unité normalisée]
  var UNITES = [
    [/^(kilos?|kgs?)\b\.?/, "kg"], [/^(grammes?|grs?|g)\b\.?/, "g"],
    [/^(millilitres?|ml)\b\.?/, "ml"], [/^(centilitres?|cl)\b\.?/, "cl"], [/^(decilitres?|dl)\b\.?/, "dl"],
    [/^(litres?|l)\b\.?/, "l"],
    [/^(c(uill?e?r?e?s?|uil|\.)?\s*\.?\s*a\s*\.?\s*s(oupe)?\b\.?|cas\b|cs\b|tbsp\b|cuilleres? a soupe)/, "c. à soupe"],
    [/^(c(uill?e?r?e?s?|uil|\.)?\s*\.?\s*a\s*\.?\s*(c(afe)?|the)\b\.?|cac\b|cc\b|tsp\b|cuilleres? a (cafe|the))/, "c. à café"],
    [/^pincees?\b/, "pincée"], [/^(boites?|conserves?)\b/, "boîte"], [/^sachets?\b/, "sachet"],
    [/^briques?\b/, "brique"], [/^pots?\b/, "pot"], [/^verres?\b/, "verre"], [/^tasses?\b/, "tasse"],
    [/^bols?\b/, "bol"], [/^bottes?\b/, "botte"], [/^bouquets?\b/, "bouquet"], [/^branches?\b/, "branche"],
    [/^brins?\b/, "brin"], [/^feuilles?\b/, "feuille"], [/^tranches?\b/, "tranche"], [/^gousses?\b/, "gousse"],
    [/^morceaux?\b/, "morceau"], [/^noix\b(?= de beurre)/, "noix"], [/^filets?\b(?= d)/, "filet"],
    [/^poignees?\b/, "poignée"], [/^cubes?\b(?= de bouillon| bouillon)/, "cube"], [/^tablettes?\b/, "tablette"]
  ];

  var ML_PAR = { ml: 1, cl: 10, dl: 100, l: 1000, "c. à soupe": 15, "c. à café": 5 };
  var G_PAR = { g: 1, kg: 1000, "c. à soupe": 10, "c. à café": 5, pincee: 0, noix: 10, filet: 10, cube: 10 };
  var AMBIGUES = { verre: "Un verre, c'est combien ? Écris la quantité en cl.", tasse: "Une tasse, c'est combien ? Écris la quantité en cl ou en g.",
    bol: "Un bol, c'est combien ? Écris la quantité en cl ou en g.", poignee: "Une poignée, c'est combien ? Écris le poids en g.",
    morceau: "Un morceau, c'est combien ? Écris le poids en g.", botte: "Une botte, c'est combien ? Écris le poids en g.",
    boite: "Une boîte de combien ? Écris le poids, par exemple « 1 boîte (400 g) ».", brique: "Une brique de combien ? Écris la quantité en cl.",
    pot: "Un pot de combien ? Écris le poids en g.", tablette: "Une tablette de combien ? Écris le poids en g.",
    tranche: "Combien pèsent ces tranches ? Écris le poids en g." };

  // Poids moyens d'un aliment entier. Servent seulement au contrôle du remplissage, et sont toujours affichés.
  var PIECES = [
    [/echalote/, 30], [/oignon/, 150], [/gousses? d'?ail|\bail\b/, 5], [/carotte/, 125], [/pommes? de terre|patate(?! douce)/, 150],
    [/patate douce/, 300], [/tomate/, 120], [/poivron/, 150], [/courgette/, 250], [/aubergine/, 300], [/poireau/, 200],
    [/navet/, 150], [/panais/, 150], [/branches? de celeri|celeri branche/, 40], [/champignon/, 20], [/citron/, 100],
    [/pomme/, 150], [/poire/, 150], [/banane/, 120], [/jaunes? d'?oeuf/, 20], [/\boeufs?\b/, 60], [/saucisse/, 100],
    [/cuisses? de poulet|cuisse/, 250], [/(blancs?|filets?|escalopes?) de (poulet|dinde)/, 150], [/piment/, 10],
    [/cubes? de bouillon|bouillon cube/, 10], [/sucre vanille/, 8], [/levure/, 11], [/steaks? hache/, 100], [/tranches? de pain d'epices|pain d'epices/, 30]
  ];

  var EPICES = /\b(sel|poivre|paprika|cumin|curry|curcuma|thym|laurier|romarin|origan|herbes? de provence|muscade|cannelle|gingembre moulu|piment d'espelette|clous? de girofle|bouquet garni|ras el hanout|garam masala|coriandre moulue|cardamome|safran|quatre epices|[45] epices|cinq epices|sauge|sarriette|estragon|marjolaine|fines herbes|persil|coriandre|ciboulette|basilic|aneth|menthe|cerfeuil|vanille|piment)\b/;
  var HERBES_FRAICHES = /\b(persil|coriandre(?! moulue)|ciboulette|basilic|aneth|menthe|cerfeuil)\b/;
  var SANS_QTE_OK = /selon (le )?gout|a votre gout|au gout|facultatif|pour servir|pour la deco/;
  var GRAS_SANS_QTE = /^(un peu d'|un filet d'|une noix de )?(huile|beurre|matiere grasse)\b/;
  var LIQUIDES = /\b(eau|bouillon|fond (de|blanc|brun)|vin|biere|cidre|jus|lait|creme|alcool|porto|madere|cognac|rhum|calvados|sauce soja|sauce worcestershire|vinaigre)\b/;
  var CREME = /\b(creme|lait|mascarpone|fromage frais|yaourt|jaunes? d'?oeufs?|ricotta|boursin|fromage a tartiner)\b/;
  var FROMAGE_FIN = /\b(parmesan|gruyere|emmental|comte|mozzarella|fromage rape|pecorino|cheddar|grana)\b/;
  var LIAISON = /\b(maizena|fecule|amidon)\b/;
  var MOUSSE = /\b(vin|biere|cidre|lait|creme)\b/;
  var TOMATES_DESSUS = /tomates? (concassees|pelees|en des|en conserve|cerises)|coulis|passata|pulpe de tomate|sauce tomate|tomates? (fraiches|mures)?$/;
  var PATES = /\b(pates|spaghettis?|penne|pennes|tagliatelles?|fusillis?|macaronis?|coquillettes?|farfalles?|linguines?|rigatonis?|torsades?|papillons?|conchiglies?|orecchiettes?|ditalinis?)\b/;
  var RIZ = /\briz\b/;
  var GONFLE = /\briz\b|lentille|pois chiche|pois cass|haricots? (blancs?|rouges?|secs?|noirs?)|flageolet|feves? seches?|quinoa|boulgour|semoule|orge|epeautre|sarrasin|legumes? deshydrat/;
  var AROMATES = /\b(oignons?|echalotes?|ail|lardons?|chorizo|bacon|poitrine fumee|gingembre frais)\b/;
  var HUILE = /\b(huile|beurre|matiere grasse)\b/;

  // Ce qui ne désigne pas la viande principale (« bouillon de bœuf », « fond de veau »…).
  var PAS_VIANDE = /(bouillon|fond|cube|jus|graisse) (de |d')?(boeuf|veau|volaille|poulet|porc|agneau)/g;

  var FAMILLES = [
    { cle: "soupe", titre: /\b(soupe|veloute|potage|creme de (legumes|potiron|courge|carottes|champignons|poireaux))\b/ },
    { cle: "risotto", titre: /\brisotto\b/, ing: /\briz (arborio|carnaroli|vialone|a risotto)|arborio|carnaroli/ },
    { cle: "pates", ing: PATES },
    { cle: "boeuf", ing: /\b(boeuf|paleron|joue|macreuse|gite|basses? cotes|plat de cotes|bourguignon|carbonnades?)\b/, sauf: /hache|steak|entrecote|bavette|filet|rumsteak|roti|tournedos|faux.filet|onglet/ },
    { cle: "porc", ing: /\b(porc|echine|epaule de porc|saute de porc)\b/, sauf: /filet mignon|cote(lette)?s? de porc|roti|travers|jarret|hache/ },
    { cle: "agneau", ing: /\bagneau\b/, sauf: /souris|gigot|carre|cotelette|hache/ },
    { cle: "veau", ing: /\bveau\b/, sauf: /escalope|cote|roti|hache|osso/ },
    { cle: "lapin", ing: /\blapin\b/, sauf: /rable|entier/ },
    { cle: "cuisses", ing: /\b(cuisses?|pilons?|hauts? de cuisses?) de (poulet|volaille)|poulet en morceaux avec os|(^|\| )poulet( \||$)/ },
    { cle: "morceaux", ing: /\b(blancs?|filets?|escalopes?|aiguillettes?) de (poulet|volaille)|poulet (en (des|morceaux|cubes))|(^|\| )poulet( \||$)/, sauf: /entier/ },
    { cle: "dinde", ing: /\b(blancs?|filets?|escalopes?|sautes?) de dinde|dinde en (des|morceaux|cubes)/ }
  ];

  // ---------- Lecture d'une ligne d'ingrédient ----------

  var RE_QTE = /^(\d+\s+\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?\s*\/\s*\d+|\d+(?:[.,]\d+)?\s*[½¼¾]|\d+(?:[.,]\d+)?|[½¼¾⅓⅔])/;
  var RE_PLAGE = /^(\d+(?:[.,]\d+)?)\s*(?:a|à|-|–|ou)\s*(\d+(?:[.,]\d+)?)\b/;

  function valeur(txt) {
    txt = txt.replace(/\s+/g, " ").trim();
    var m;
    if ((m = txt.match(/^(\d+) (\d+) ?\/ ?(\d+)$/))) return +m[1] + m[2] / m[3];
    if ((m = txt.match(/^(\d+(?:[.,]\d+)?) ?\/ ?(\d+)$/))) return parseFloat(m[1].replace(",", ".")) / +m[2];
    if ((m = txt.match(/^(\d+(?:[.,]\d+)?) ?([½¼¾])$/))) return parseFloat(m[1].replace(",", ".")) + FRACTIONS[m[2]];
    if (FRACTIONS[txt] !== undefined) return FRACTIONS[txt];
    return parseFloat(txt.replace(",", "."));
  }

  function nettoyer(ligne) {
    return String(ligne).replace(/[••▢☐□◦·*●▪︎✓✔]/g, " ").replace(/^\s*[-–—]\s*/, "").replace(/^\s*[«»eoc°+>]\s+(?=[\d½¼¾])/, "").replace(/\s+/g, " ").trim();
  }

  // Lit une ligne. poidsSaisi : poids (g) ou volume (ml) donné par la famille pour lever un doute.
  function lireLigne(brut, poidsSaisi) {
    var texte = nettoyer(brut).normalize("NFC");
    // « Spaghetti : 400 g » ou « Tomates concassées 400 g » : on remet la quantité devant.
    var inv = texte.match(/^([^\d½¼¾:]{2,}?)\s*(?::|–|-)?\s+(\d+(?:[.,]\d+)?\s*(?:kg|g|grammes?|cl|ml|dl|l|litres?|c\.?\s*à\s*(?:soupe|café)|cuill[eè]res? à (?:soupe|café))\.?)\s*$/i);
    if (inv) texte = inv[2] + " de " + inv[1].replace(/\s*:$/, "").trim();
    var r = { brut: texte, qte: null, unite: "pièce", nom: "", g: null, ml: null, type: "solide", quand: "debut",
      absorbe: false, gonfle: false, mousse: false, doutes: [], estime: null, demandePoids: false };
    var s = sa(texte);
    var mj = s.match(/^(le )?jus (d'|de )(un demi|une demie|un|une|½|1\/2|\d+(?:[.,]\d+)?) (citrons?|citrons? verts?|oranges?)\b/);
    if (mj) {
      r.qte = { "un demi": 0.5, "une demie": 0.5, un: 1, une: 1, "½": 0.5, "1/2": 0.5 }[mj[3]] || parseFloat(mj[3].replace(",", "."));
      r.nom = "jus de " + mj[4]; r.type = "epice"; r.unite = "pièce"; r.brut = texte; return r;
    }
    var reste = s, consommes = [];
    if (/:\s*$/.test(texte) && !/\d/.test(texte) || /^pour (la|le|les|l')\s?[a-z ]+:?$/.test(s)) { r.titrePartie = true; r.nom = texte; return r; }

    // Caractères que la lecture d'une photo confond souvent avec des chiffres (O/0, l/1, S/5).
    if (/\d[oO]|[oO]\d(?![a-z])|\d[lI|](?![a-z])|\b[lI|]\d/.test(texte.replace(/\d+\s*(l|ml|cl|dl)\b/gi, ""))) {
      r.doutes.push("Un chiffre semble mal lu (lettre O ou l au milieu d'un nombre) : corrige la ligne.");
    }

    var mp = reste.match(RE_PLAGE);
    if (mp && !/^\d+(?:[.,]\d+)?\s*(?:a|à)\s*(soupe|cafe|the)/.test(reste)) {
      r.doutes.push("Deux quantités (" + mp[1] + " ou " + mp[2] + ") : garde celle que tu veux utiliser.");
      reste = reste.slice(mp[0].length).trim();
      consommes.push(mp[1], mp[2]);
    } else {
      var mq = reste.match(RE_QTE);
      if (mq) {
        r.qte = valeur(mq[1]);
        consommes.push.apply(consommes, mq[1].match(/\d+(?:[.,]\d+)?/g) || []);
        reste = reste.slice(mq[0].length).trim();
      } else {
        var mot = reste.match(/^(un demi|une demie|demi|un|une|deux|trois|quatre|cinq|six|sept|huit|dix|douze)\b/);
        if (mot) { r.qte = MOTS_NOMBRES[mot[1]]; reste = reste.slice(mot[0].length).trim(); }
      }
    }

    var apresQte = reste;
    // Unité
    for (var i = 0; i < UNITES.length; i++) {
      var mu = reste.match(UNITES[i][0]);
      if (mu) { r.unite = UNITES[i][1]; reste = reste.slice(mu[0].length).trim(); break; }
    }
    reste = reste.replace(/^(rases?|bombees?|pleines?|bien pleines?)\s+/, "");
    var avantNom = reste;
    reste = reste.replace(/^(de |d'|d’|du |des )/, "").trim();
    r.nom = texte.slice(texte.length - reste.length).replace(/\s*\((\d+(?:[.,]\d+)?\s*(g|kg|cl|ml|l))\)\s*/i, " ").trim();
    if (/^garnis?$/.test(sa(r.nom)) && r.unite === "bouquet") r.nom = "bouquet garni";
    var nom = sa(reste);

    // Poids donné entre parenthèses ou « boîte de 400 g » : il fait foi.
    var poidsTexte = null, volTexte = null;
    var mpd = s.match(/(\d+(?:[.,]\d+)?)\s*(kg|g|grammes?)\b(?![a-z])/g);
    if (mpd && r.unite !== "g" && r.unite !== "kg") {
      var x = mpd[mpd.length - 1].match(/(\d+(?:[.,]\d+)?)\s*(kg|g)/);
      poidsTexte = valeur(x[1]) * (x[2] === "kg" ? 1000 : 1);
      consommes.push(x[1]);
    }
    var mvl = s.match(/(\d+(?:[.,]\d+)?)\s*(cl|ml|dl|l)\b/g);
    if (mvl && !ML_PAR[r.unite]) {
      var y = mvl[mvl.length - 1].match(/(\d+(?:[.,]\d+)?)\s*(cl|ml|dl|l)/);
      volTexte = valeur(y[1]) * ML_PAR[y[2]];
      consommes.push(y[1]);
    }

    // Double lecture : chaque nombre de la ligne doit avoir été compris.
    var pourTous = s.replace(/\b[45] epices\b/g, "epices")
      .replace(/\d+\s+(clous? de girofle|feuilles? de laurier|brins? de (thym|romarin)|baies? de genievre|graines? de)/g, "$1");
    if (/^(g|kg|ml|cl|dl|l)$/.test(r.unite)) pourTous = pourTous.replace(/\([^)]*\)/g, " ");
    var tous = (pourTous.replace(/\d+(?:[.,]\d+)?\s*(cm|mm|min|minutes?|h|heures?|°c?|%|degres)\b/g, "").replace(/\d+\s*(a|à|-)\s*\d+\s*(cm|mm|min)/g, "")
      .match(/\d+(?:[.,]\d+)?/g)) || [];
    tous.forEach(function (n) {
      var k = consommes.indexOf(n);
      if (k >= 0) consommes.splice(k, 1);
      else r.doutes.push("Le nombre « " + n + " » n'a pas été compris : réécris la ligne plus simplement (ex. « 400 g de tomates »).");
    });

    // Nature de l'ingrédient
    var estEpice = EPICES.test(apresQte.split(/ (pique|piquee|avec|et|ou|garni de) /)[0]) && !/\b(poivron|piment(s)? (vert|rouge|doux)s?)\b/.test(nom) && r.unite !== "g" || /^(sel|poivre|sel et poivre|sel, poivre)\b/.test(nom);
    if (/^sel\b/.test(nom)) r.type = "assaisonnement";
    else if (/\b(cubes?|tablettes?) de bouillon|bouillon (en )?cubes?|fond de (veau|volaille) (en poudre|deshydrate)/.test(nom) || r.unite === "cube") r.type = "solide";
    else if (estEpice) r.type = "epice";
    else if (CREME.test(nom) && !/lait de coco/.test(nom) || /lait de coco|creme de coco/.test(nom)) r.type = "creme";
    else if (LIQUIDES.test(nom) || (ML_PAR[r.unite] && r.unite.indexOf("c.") < 0 && /\b(eau|bouillon|vin|biere|cidre|jus|lait)\b/.test(nom))) r.type = "liquide";
    r.mousse = MOUSSE.test(nom);
    r.absorbe = (PATES.test(nom) || RIZ.test(nom)) && !/vinaigre|galette|feuille|farine|lait/.test(nom);
    r.gonfle = GONFLE.test(nom) && r.type === "solide" && !/vinaigre|galette|farine|lait|feuille|nouilles/.test(nom);

    // Quantité manquante
    if (r.qte === null && !r.doutes.length) {
      if (r.type === "epice" || r.type === "assaisonnement" || SANS_QTE_OK.test(s) || GRAS_SANS_QTE.test(s)) { r.qte = null; return finir(r); }
      if (/^(de l'|un peu d')?eau\b/.test(s) && poidsSaisi) { r.type = "liquide"; r.qte = poidsSaisi / 10; r.unite = "cl"; r.ml = poidsSaisi; r.nom = "eau"; r.saisi = poidsSaisi / 10 + " cl"; return finir(r); }
      if (/^(de l'|un peu d')?eau\b/.test(s)) { r.eauSansQte = true; r.doutes.push("Combien d'eau ? Écris la quantité en cl."); r.demandePoids = true; return finir(r); }
      if (poidsTexte) r.qte = 1;
      else { r.doutes.push("Pas de quantité : ajoute-la (ex. « 200 g de … »)."); return finir(r); }
    }
    if (r.qte === null) return finir(r);

    // Conversion en grammes ou en millilitres, pour les contrôles.
    var u = sa(r.unite).replace(/[^a-z. ]/g, "");
    if (poidsSaisi) {
      if (r.type === "liquide" || r.eauSansQte || r.type === "creme" && ML_PAR[r.unite]) r.ml = poidsSaisi; else r.g = poidsSaisi;
      r.saisi = r.ml ? r.ml / 10 + " cl" : r.g + " g";
    } else if (r.unite === "g" || r.unite === "kg") {
      r.g = r.qte * G_PAR[r.unite];
    } else if (ML_PAR[r.unite] !== undefined) {
      var ml = r.qte * ML_PAR[r.unite];
      if (r.type === "liquide" || r.type === "creme") r.ml = ml;
      else if (r.absorbe && r.unite.indexOf("c.") < 0) { r.doutes.push("Riz ou pâtes en volume : écris le poids en grammes (indiqué sur le paquet)."); r.demandePoids = true; }
      else if (r.unite.indexOf("c.") === 0) r.g = r.qte * G_PAR[r.unite];
      else r.ml = ml;
    } else if (poidsTexte) {
      if (r.qte > 1 && /^(boîte|pot|sachet)$/.test(r.unite)) r.estime = r.qte + " × " + poidsTexte + " g = " + r.qte * poidsTexte + " g";
      r.g = r.unite === "pièce" || r.unite === "boîte" || r.unite === "sachet" || r.unite === "pot" || r.unite === "tranche" ? poidsTexte * (r.unite === "boîte" || r.unite === "pot" || r.unite === "sachet" ? r.qte : 1) : poidsTexte;
    } else if (volTexte) {
      if (r.type === "liquide" || r.type === "creme") r.ml = volTexte * r.qte; else r.g = volTexte * r.qte;
    } else if (G_PAR[u] !== undefined) {
      r.g = r.qte * G_PAR[u];
      if (u === "pincee") { r.type = r.type === "assaisonnement" ? r.type : "epice"; r.g = null; }
    } else if (u === "tranche" && /pain d'epices|jambon|lard|bacon/.test(nom)) {
      r.g = r.qte * (/jambon/.test(nom) ? 40 : 30); r.estime = "≈ " + Math.round(r.g) + " g (poids moyen)";
    } else if (u === "botte" && EPICES.test(apresQte)) {
      r.type = "epice"; r.g = null;
    } else if (AMBIGUES[u]) {
      r.doutes.push(AMBIGUES[u]); r.demandePoids = true;
    } else if (r.type === "epice" || r.type === "assaisonnement" || /^(feuille|brin|branche|bouquet)$/.test(u) && EPICES.test(apresQte)) {
      r.g = null;
    } else {
      var p = null;
      for (var j = 0; j < PIECES.length; j++) if (PIECES[j][0].test(nom + (u === "gousse" ? " gousse d'ail" : ""))) { p = PIECES[j][1]; break; }
      if (u === "gousse" && /\bail\b/.test(nom)) p = 5;
      if (p !== null) { r.g = r.qte * p; r.estime = "≈ " + Math.round(r.g) + " g (poids moyen)"; }
      else { r.doutes.push("Combien pèse « " + reste + " » ? Écris le poids en g pour que Cooketmoi contrôle le remplissage."); r.demandePoids = true; }
    }
    return finir(r);
  }

  function finir(r) {
    var n = sa(r.nom);
    if (r.type === "creme" || FROMAGE_FIN.test(n) || LIAISON.test(n) || (r.type === "epice" && HERBES_FRAICHES.test(n) && /frais|fraiche|cisel|hache/.test(n))) r.quand = "fin";
    if (/lait/.test(n) && !/coco/.test(n)) { r.quand = "fin"; }
    if (r.g !== null) r.g = Math.round(r.g);
    if (r.ml !== null) r.ml = Math.round(r.ml);
    if (!r.nom) r.doutes.push("Ingrédient sans nom : complète la ligne.");
    return r;
  }

  // ---------- Lecture du texte complet ----------

  var TITRE_ING = /^(liste des )?ingr[ée]dients?\b/i;
  var TITRE_ETAPES = /^(pr[ée]paration|[ée]tapes?|instructions?|d[ée]roul[ée]|progression|recette|m[ée]thode|r[ée]alisation|cuisson)\b\s*:?\s*$/i;
  var RE_PORTIONS = /(?:pour|portions?|parts?|personnes?)\s*:?\s*(\d+)|(\d+)\s*(?:personnes?|pers\.?|portions?|parts?|couverts?)\b/i;

  // Nombre de personnes : seulement sur une ligne qui l'annonce (« Pour 4 personnes », « 6 parts »),
  // jamais dans une étape comme « laisser cuire pour 20 minutes ».
  function portionsDe(lignes) {
    for (var i = 0; i < lignes.length; i++) {
      var s = sa(lignes[i]), m;
      if ((m = s.match(/(\d+)\s*(?:a|à|-)?\s*(?:\d+\s*)?(personnes?|pers\b\.?|portions?|parts?|couverts?)\b/))) return +m[1];
      if ((m = s.match(/^(?:ingredients\s*)?(?:pour|portions?|parts?|nombre de (?:personnes|parts))\s*:?\s*(\d+)\s*$/))) return +m[1];
    }
    return null;
  }

  function ressembleIngredient(l) {
    var s = sa(l);
    if (/^\d+\s*[.)]\s+[a-z]/.test(s) || /^etape/.test(s)) return false;
    if (l.length > 90) return false;
    if (RE_QTE.test(s) || /^(un|une|deux|trois|quatre|cinq|six)\s/.test(s)) return true;
    return /^(sel|poivre|sel et poivre|sel, poivre|huile|persil|thym|laurier|bouquet garni)\b/.test(s) || l.length < 40 && !/[.!?]$/.test(l) && !/\b(faire|faites|ajouter|ajoutez|verser|versez|cuire|laisser|mettre|mettez|servir|couper|coupez|eplucher|melanger)\b/.test(s);
  }

  var QTE_SEULE = /^(\d+(?:[.,]\d+)?|[½¼¾]|\d+\/\d+|\d+ [½¼¾])\s*(g|gr|grammes?|kg|mg|cl|ml|dl|l|litres?|c\.? ?a\.? ?(s|c|soupe|cafe)|cuilleres? a (soupe|cafe)|cas|cac|pincees?|boites?|sachets?|pots?|briques?|verres?|tranches?|gousses?|brins?|bottes?|feuilles?|cubes?|tasses?)?\.?$/;

  function lireTexte(texte) {
    var brutes = String(texte || "").split(/\r?\n/).map(nettoyer).filter(function (l) { return l && !/^etape\s*\d+\s*:?$/i.test(sa(l)); });
    // Sites et applis qui mettent la quantité sur une ligne et l'ingrédient sur la suivante (« 400 g » puis « spaghetti ») :
    // on recolle les deux lignes, exactement comme elles sont écrites.
    var lignes = [];
    for (var k = 0; k < brutes.length; k++) {
      var suiv = brutes[k + 1];
      if (suiv && QTE_SEULE.test(sa(brutes[k])) && !/^[\d½¼¾]/.test(suiv) && !TITRE_ING.test(suiv) && !TITRE_ETAPES.test(suiv) && suiv.length < 70 && !/[.!?]$/.test(suiv)) {
        lignes.push(brutes[k] + " " + suiv); k++;
      } else lignes.push(brutes[k]);
    }
    var res = { titre: "", portions: null, ingredients: [], etapes: [], doutes: [] };
    var mode = null, i = 0;
    res.portions = portionsDe(lignes);
    if (lignes.length && !TITRE_ING.test(lignes[0]) && !RE_QTE.test(sa(lignes[0])) && lignes[0].length < 80) { res.titre = lignes[0].replace(/[:.]$/, ""); i = 1; }
    for (; i < lignes.length; i++) {
      var l = lignes[i];
      if (TITRE_ING.test(l)) { mode = "ing"; var apres = l.replace(TITRE_ING, "").replace(/^[^:]*:/, "").trim(); if (apres && RE_QTE.test(sa(apres))) res.ingredients.push(apres); continue; }
      if (TITRE_ETAPES.test(l)) { mode = "etapes"; continue; }
      if (/^(pour|portions?|parts?)\s*:?\s*\d+|^\d+\s*(personnes?|portions?|parts?)\s*$|^(temps|preparation|cuisson|difficulte|cout)\s*:/i.test(sa(l))) continue;
      if (mode === "ing" && /:\s*$/.test(l) && !/\d/.test(l)) continue; // « Pour la sauce : »
      if (mode === "ing" && ressembleIngredient(l)) res.ingredients.push(l);
      else if (mode === "ing" && !ressembleIngredient(l)) { mode = "etapes"; res.etapes.push(l.replace(/^\d+\s*[.)]\s*/, "")); }
      else if (mode === "etapes") res.etapes.push(l.replace(/^(etape\s*)?\d+\s*[.)/:-]\s*/i, ""));
      else if (ressembleIngredient(l)) res.ingredients.push(l);
      else res.etapes.push(l.replace(/^\d+\s*[.)]\s*/, ""));
    }
    return res;
  }

  // ---------- Famille de plat (temps sourcé) ----------

  function familles(titre, ingredients) {
    var t = sa(titre);
    var noms = ingredients.map(function (l) { return sa(l.nom || l.brut || l); }).join(" | ").replace(PAS_VIANDE, "");
    var trouvees = [];
    FAMILLES.forEach(function (f) {
      var ok = (f.titre && f.titre.test(t)) || (f.ing && (f.ing.test(noms) || (f.cle !== "pates" && f.ing.test(t))));
      if (ok && f.sauf) {
        var lignesViande = noms.split(" | ").filter(function (n) { return f.ing.test(n); });
        if (lignesViande.length && lignesViande.every(function (n) { return f.sauf.test(n); })) ok = false;
        if (!lignesViande.length && f.sauf.test(t)) ok = false;
      }
      if (ok) trouvees.push(f.cle);
    });
    return trouvees.map(function (c) { var d = REF.familles[c]; return { cle: c, min: d.min, label: d.label, plage: d.plage, genre: d.genre }; });
  }

  // ---------- Construction de la recette Cookeo ----------

  function idDe(texte) {
    var h = 5381, s = sa(texte).replace(/\s+/g, " ").trim();
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return "perso-" + h.toString(36);
  }

  function liste(noms) {
    noms = noms.filter(Boolean);
    if (!noms.length) return "";
    return noms.length === 1 ? noms[0] : noms.slice(0, -1).join(", ") + " et " + noms[noms.length - 1];
  }

  // Mots féminins courants en cuisine ; les autres prennent « le ».
  var FEMININS = /^(creme|echalote|carotte|tomate|pomme|courgette|aubergine|viande|farine|huile|eau|sauce|moutarde|gousse|cuisse|epaule|joue|poitrine|saucisse|lentille|pate|biere|puree|pulpe|passata|maizena|fecule|levure|cannelle|muscade|noix|ciboulette|coriandre|menthe|sauge|mozzarella|feta|ricotta|echine|poire|banane|orange|courge|citrouille|patate|betterave|salade|compote|chapelure|semoule|polenta|vanille|crevette|dinde|volaille|merguez|chipolata|pancetta|olive|endive|asperge|graine|harissa|chair|escalope|cote|noisette|amande|branche|feuille|tranche|boite|brique|pincee|bouillie|soupe|sole|truite|dorade|lotte|morue|cebette|ciboule|blette|figue|prune|datte|cerise|fraise|framboise|mangue|papaye|ananas_|levure|gelatine|grenade|marjolaine|sarriette|badiane|cardamome|origan_|fleur|polenta|tapenade|vinaigrette|cassonade|cannelle|biere|mayonnaise|rhubarbe|pomme de terre|patate douce)s?$/;

  function articleDe(nom) {
    var n = nom.replace(/\s*\(.*?\)/g, "").replace(/,.*$/, "").trim();
    var premier = sa(n.split(/[ ']/)[0]);
    var pluriel = /[sx]$/.test(premier) && !/^(riz|noix|jus|ananas|cassis|mais|pois|radis|anis|paris|gras|bras)$/.test(premier);
    if (pluriel) return "les " + n;
    if (/^[aeiouyhéèêâîôœ]/i.test(n) && !/^(haricot|hachis|homard|hareng|houmous)/i.test(n)) return "l'" + n;
    return (FEMININS.test(premier) ? "la " : "le ") + n;
  }

  function ing(l, quand) {
    return { qte: l.qte, unite: l.unite, nom: l.nom, t: l.saisi && l.brut.indexOf(l.saisi) < 0 ? l.brut + " (" + l.saisi + ")" : l.brut, g: l.g, ml: l.ml, quand: quand || l.quand, type: l.type,
      mousse: l.mousse, absorbe: l.absorbe, gonfle: l.gonfle, estime: l.estime };
  }

  /* lecture : { titre, portions, ingredients: [lignes lues], etapes: [texte], texte }
     cle : famille choisie et confirmée par la famille. Renvoie { recette, changements[] }. */
  function construire(lecture, cle) {
    var F = REF.familles[cle];
    var genre = F.genre, t = F.min;
    var L = lecture.ingredients.filter(function (l) { return !l.ignore; });
    var changements = [];
    var dessus = [];

    var liste_ing = L.map(function (l) {
      var q = l.quand;
      if (genre === "pates" && TOMATES_DESSUS.test(sa(l.nom)) && l.type === "solide") { dessus.push(l); }
      if (genre === "risotto" && /\bbeurre\b/.test(sa(l.nom)) && L.some(function (x) { return HUILE.test(sa(x.nom)) && x !== l; })) q = "fin";
      return ing(l, q);
    });

    var liquidesDebut = function () { return liste_ing.filter(function (i) { return i.type === "liquide" && i.quand === "debut"; }); };
    var sommeMl = function (arr) { return arr.reduce(function (s, i) { return s + (i.ml || 0); }, 0); };
    var poidsAbsorbe = liste_ing.filter(function (i) { return i.absorbe && i.quand === "debut"; }).reduce(function (s, i) { return s + (i.g || 0); }, 0);

    // Liquide : au Cookeo rien ne s'évapore, et les pâtes ou le riz cuisent dans le liquide mesuré.
    if ((genre === "pates" || genre === "risotto") && poidsAbsorbe) {
      var ratio = genre === "pates" ? 2.15 : 3;
      var eaux = liste_ing.filter(function (i) { return i.type === "liquide" && i.quand === "debut" && /\b(eau|bouillon)\b/.test(sa(i.nom)); });
      var autres = sommeMl(liquidesDebut()) - sommeMl(eaux);
      var besoin = Math.max(arr10(poidsAbsorbe * ratio - autres), 0);
      var bouillon = eaux.some(function (i) { return /bouillon/.test(sa(i.nom)); });
      var avant = sommeMl(eaux);
      if (Math.abs(avant - besoin) >= 20) {
        liste_ing = liste_ing.filter(function (i) { return eaux.indexOf(i) < 0; });
        var nomL = bouillon ? "bouillon" : "eau";
        var txt = besoin / 10 + " cl " + (bouillon ? "de bouillon chaud" : "d'eau") + " (calculé par Cooketmoi)";
        liste_ing.push({ qte: besoin / 10, unite: "cl", nom: nomL, t: txt, g: null, ml: besoin, quand: "debut", type: "liquide", mousse: false, absorbe: false, gonfle: false, calcule: true });
        changements.push((avant ? (avant >= 1000 ? fmtL(avant) : avant / 10 + " cl") + " de liquide remplacés par " : "Ajouté : ") + besoin / 10 + " cl " + (bouillon ? "de bouillon" : "d'eau") +
          (genre === "pates" ? " : au Cookeo, les pâtes cuisent dans leur sauce, avec environ 2 fois leur poids de liquide, comme dans les recettes Cookeo de la bibliothèque."
                             : " : sous pression, le riz à risotto cuit avec 3 fois son poids de liquide (vin compris), comme dans les risottos de la bibliothèque."));
      }
    }
    if (!(genre === "pates" || genre === "risotto")) {
      var liq = sommeMl(liquidesDebut());
      if (liq < 250) {
        var add = Math.ceil((250 - liq) / 10) * 10;
        liste_ing.push({ qte: add / 10, unite: "cl", nom: "eau", t: add / 10 + " cl d'eau (ajoutée par Cooketmoi)", g: null, ml: add, quand: "debut", type: "liquide", mousse: false, absorbe: false, gonfle: false, calcule: true });
        changements.push("Ajouté : " + add / 10 + " cl d'eau, pour avoir au moins 25 cl de liquide sous pression (notice officielle).");
      }
    }
    if (genre !== "soupe" && !liste_ing.some(function (i) { return HUILE.test(sa(i.nom)) && i.quand === "debut"; })) {
      liste_ing.unshift({ qte: 1, unite: "c. à soupe", nom: "huile", t: "1 c. à soupe d'huile (ajoutée par Cooketmoi)", g: 10, ml: null, quand: "debut", type: "solide", mousse: false, absorbe: false, gonfle: false, calcule: true });
      changements.push("Ajouté : 1 c. à soupe d'huile pour le mode Dorer, sinon le plat accroche.");
    }
    liste_ing.forEach(function (i) {
      var l = L.filter(function (x) { return x.brut === i.t; })[0];
      if (l && l.quand === "debut" && i.quand === "fin") changements.push("Ajouté(s) à la fin, après la pression : " + articleDe(i.nom) + ".");
      if (l && l.type === "creme" && l.quand === "fin") changements.push("Après la pression seulement : " + articleDe(i.nom) + (/oeuf/.test(sa(i.nom)) ? ". Sous pression, les jaunes d'œufs cuiraient en grumeaux." : ". Sous pression, les produits laitiers accrochent et peuvent déborder (notice)."));
    });

    // Rôles, pour écrire les étapes.
    var nomsDe = function (arr) { return arr.map(function (i) { return articleDe(i.nom); }); };
    var debut = liste_ing.filter(function (i) { return i.quand === "debut"; });
    var fin = liste_ing.filter(function (i) { return i.quand === "fin"; });
    var reF = (FAMILLES.filter(function (f) { return f.cle === cle; })[0] || {}).ing;
    var viande = debut.filter(function (i) { return genre === "mijote" && reF && reF.test(sa(i.nom).replace(PAS_VIANDE, "")); });
    var arom = debut.filter(function (i) { return AROMATES.test(sa(i.nom)) && viande.indexOf(i) < 0; });
    var hache = debut.filter(function (i) { return genre === "pates" && /hache|saucisse|chair/.test(sa(i.nom)) && i.type === "solide"; });
    var riz = debut.filter(function (i) { return i.absorbe; });
    var liquides = debut.filter(function (i) { return i.type === "liquide"; });
    var vin = liquides.filter(function (i) { return /\b(vin|biere|cidre|porto|alcool)\b/.test(sa(i.nom)); });
    var epices = debut.filter(function (i) { return i.type === "epice" || i.type === "assaisonnement"; });
    var reste = debut.filter(function (i) {
      return viande.indexOf(i) < 0 && arom.indexOf(i) < 0 && hache.indexOf(i) < 0 && riz.indexOf(i) < 0 && liquides.indexOf(i) < 0 &&
        epices.indexOf(i) < 0 && !HUILE.test(sa(i.nom)) && dessus.map(function (d) { return d.brut; }).indexOf(i.t) < 0 && !/farine/.test(sa(i.nom));
    });
    var farine = debut.filter(function (i) { return /farine/.test(sa(i.nom)); });
    var E = function (mode, texte, d) { return { mode: mode, texte: texte, duree_min: d || 0 }; };
    var et = [];
    var autresTxt = liste(nomsDe(reste));
    var gras = debut.filter(function (i) { return HUILE.test(sa(i.nom)); })[0];
    var dansGras = gras ? " dans " + articleDe(gras.nom.replace(/ (d'olive|de tournesol|de colza|neutre|vegetale|végétale)$/i, "")) : "";
    var aSel = epices.some(function (i) { return /\bsel\b/.test(sa(i.nom)); }), aPoivre = epices.some(function (i) { return /poivre/.test(sa(i.nom)); });
    var autresEp = epices.filter(function (i) { return !/^(sel|poivre)\b/.test(sa(i.nom)); });
    var gestes = (autresEp.length ? ["ajouter " + liste(nomsDe(autresEp))] : []).concat(aSel ? ["saler"] : []).concat(aPoivre ? ["poivrer"] : []);
    var epTxt = gestes.length ? " " + cap(liste(gestes)) + "." : "";
    var nomsRiz = riz.some(function (i) { return PATES.test(sa(i.nom)); }) ? "les pâtes" : liste(nomsDe(riz));

    if (genre === "mijote") {
      et.push(E("Dorer", (farine.length ? "Rouler la viande dans la farine. " : "") + "Faire dorer " + liste(nomsDe(viande)) + dansGras + " en deux fois, 4 à 5 min par fournée, sans tasser. Retirer.", 10));
      if (arom.length) et.push(E("Dorer", "Faire revenir " + liste(nomsDe(arom)) + ".", 3));
      et.push(E("Avant de fermer", "Verser " + liste(nomsDe(liquides)) + " et gratter le fond pour décoller les sucs. Remettre la viande" + (autresTxt ? " et ajouter " + autresTxt : "") + "." + epTxt + " Bien mélanger."));
    } else if (genre === "pates") {
      if (arom.length || hache.length) et.push(E("Dorer", "Faire revenir " + liste(nomsDe(arom.concat(hache))) + dansGras + (hache.length ? ", en émiettant la viande" : "") + ".", 5));
      et.push(E("Avant de fermer", "Verser " + liste(nomsDe(liquides)) + " et gratter soigneusement le fond." + (autresTxt ? " Ajouter " + autresTxt + "." : "") + epTxt +
        " Ajouter " + nomsRiz + " en les enfonçant dans le liquide." + (dessus.length ? " Verser " + liste(dessus.map(function (d) { return articleDe(d.nom); })) + " par-dessus, sans mélanger." : "")));
      changements.push("Les pâtes cuisent directement dans la sauce (une seule cuve).");
      if (dessus.length) changements.push("Les tomates sont posées sur le dessus, sans mélanger, pour qu'elles n'accrochent pas au fond (erreur 24).");
    } else if (genre === "risotto") {
      if (arom.length) et.push(E("Dorer", "Faire revenir " + liste(nomsDe(arom)) + dansGras + ".", 4));
      et.push(E("Dorer", "Ajouter " + nomsRiz + " et remuer 2 min, jusqu'à ce que les grains deviennent translucides sur les bords." + (vin.length ? " Verser " + liste(nomsDe(vin)) + " et gratter le fond." : ""), 3));
      var autresLiq = liquides.filter(function (i) { return vin.indexOf(i) < 0; });
      et.push(E("Avant de fermer", "Verser " + (liste(nomsDe(autresLiq)) || "le liquide") + (autresTxt ? ", ajouter " + autresTxt : "") + "." + epTxt + " Bien mélanger en décollant tout ce qui accroche au fond."));
    } else {
      if (arom.length) et.push(E("Dorer", "Faire fondre " + liste(nomsDe(arom)) + (dansGras || " dans un peu de matière grasse") + ".", 4));
      et.push(E("Avant de fermer", "Ajouter " + liste(nomsDe(reste).concat(nomsDe(liquides))) + "." + epTxt + " Vérifier que la cuve n'est pas remplie au-delà du repère maximum."));
    }
    et.push(E("Sous pression", "Fermer et lancer la cuisson." + (genre === "pates" ? " Temps prévu pour des pâtes à 10 ou 11 min sur le paquet." : ""), t));
    var liaison = fin.filter(function (i) { return LIAISON.test(sa(i.nom)); });
    var finAutres = fin.filter(function (i) { return liaison.indexOf(i) < 0; });
    var txtFin = "Attendre qu'il ne sorte plus de vapeur avant d'ouvrir.";
    if (liaison.length) txtFin += " Délayer " + liste(nomsDe(liaison)) + " dans 2 c. à soupe d'eau froide, verser et laisser épaissir 2 min en mode Dorer, en remuant.";
    var jaunes = finAutres.some(function (i) { return /jaunes? d'?oeufs?|\boeufs?\b/.test(sa(i.nom)); });
    if (finAutres.length && jaunes) txtFin += " Mélanger dans un bol " + liste(nomsDe(finAutres)) + ". Mettre le Cookeo en maintien au chaud (jamais en mode Dorer : les jaunes cuiraient en grumeaux), verser et mélanger aussitôt.";
    else if (finAutres.length) txtFin += " Ajouter " + liste(nomsDe(finAutres)) + " et mélanger" + (finAutres.some(function (i) { return i.type === "creme"; }) ? " (1 à 2 min en mode Dorer pour réchauffer, sans faire bouillir)" : "") + ".";
    if (genre === "soupe") txtFin += " Mixer sans racler le fond ni les parois de la cuve, ou dans un blender rempli à moitié au plus.";
    txtFin += " Goûter et rectifier l'assaisonnement.";
    et.push(E("Finir", txtFin));

    var vig = ["Temps retenu pour " + F.label + " : " + t + " min ; les recettes Cookeo consultées vont de " + F.plage + ". " + F.test,
      "Recette convertie par Cooketmoi à partir de ta recette : compare avec l'originale (en bas de la page) avant de cuisiner. Elle reste « à tester » tant que vous ne l'avez pas réussie."];
    liste_ing.forEach(function (i) {
      if (i.quand === "debut" && i.mousse && i.type === "liquide") vig.push(cap(articleDe(i.nom)) + " peut mousser : ne pas dépasser la quantité indiquée.");
    });
    if (genre === "mijote" && sommeMl(liquidesDebut()) > 900) vig.push("Beaucoup de liquide : sous pression rien ne s'évapore, la sauce sera plus liquide qu'au four. Tu peux la faire réduire quelques minutes en mode Dorer à la fin.");
    if (liste_ing.some(function (i) { return i.estime; })) vig.push("Certains poids sont des poids moyens (marqués ≈) : ils servent seulement à contrôler le remplissage de la cuve.");

    var sources = F.sources.slice();
    (REF.extra[genre] || []).forEach(function (s) { sources.push(s); });
    if (liste_ing.some(function (i) { return i.mousse || i.type === "creme"; })) REF.extra.notice.forEach(function (s) { sources.push(s); });

    var recette = {
      id: idDe(lecture.texte || lecture.titre + liste_ing.map(function (i) { return i.t; }).join("|")),
      nom: lecture.titre, categorie: "Mes recettes", serie: 0, resume: null, portions: lecture.portions,
      modele_reference: "Cookeo 6 L", preparation_min: 20, pression_min: t, vapeur_min: 0, statut: "a_tester",
      ingredients: liste_ing, etapes: et, vigilance: vig, controles: [], sources: sources,
      perso: true, famille: cle, changements: dedoublonner(changements),
      origine: { ingredients: L.map(function (l) { return l.brut; }), etapes: lecture.etapes.slice(), date: new Date().toISOString().slice(0, 10) }
    };
    return recette;
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function fmtL(ml) { return String(Math.round(ml / 100) / 10).replace(".", ",") + " L"; }
  function dedoublonner(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  /* ---------- Mise en page en grille (photo ou capture) ----------
     Beaucoup de sites et d'applis rangent les ingrédients en grille : la quantité au-dessus, le nom en dessous,
     3 ou 4 ingrédients côte à côte. La lecture ligne par ligne mélange alors les colonnes (« 500 g 400 g 1 »).
     On reconstitue chaque case avec la position des mots sur l'image, puis on recolle quantité et nom.
     Même chose pour les listes « nom ........ quantité » alignées à droite.
     Entrée : [{ mots: [{ t, c, x0, x1, y0, y1 }] }] dans l'ordre de lecture. Sortie : [{ texte, mots }]. */
  function cases(l) {
    var ms = l.mots.slice().sort(function (a, b) { return a.x0 - b.x0; });
    var h = Math.max(1, Math.max.apply(null, ms.map(function (m) { return m.y1 - m.y0; })));
    var res = [], cur = null;
    ms.forEach(function (m) {
      if (cur && m.x0 - cur.x1 <= 1.5 * h) { cur.mots.push(m); cur.x1 = m.x1; cur.y0 = Math.min(cur.y0, m.y0); cur.y1 = Math.max(cur.y1, m.y1); }
      else { cur = { mots: [m], x0: m.x0, x1: m.x1, y0: m.y0, y1: m.y1 }; res.push(cur); }
    });
    res.forEach(function (c) { c.texte = c.mots.map(function (m) { return m.t; }).join(" "); c.xc = (c.x0 + c.x1) / 2; });
    return { cases: res, h: h, y0: Math.min.apply(null, ms.map(function (m) { return m.y0; })), y1: Math.max.apply(null, ms.map(function (m) { return m.y1; })) };
  }
  function estQte(t) { return QTE_SEULE.test(sa(nettoyer(t))) || /^(\d+(?:[.,]\d+)?|[½¼¾])\s*(g|kg|cl|ml|l|c\.)/.test(sa(t)); }

  function grille(lignes) {
    var L = lignes.filter(function (l) { return l.mots && l.mots.length && l.mots.every(function (m) { return m.x0 !== undefined; }); });
    if (L.length !== lignes.length) return lignes; // pas de positions : on garde la lecture telle quelle
    var info = L.map(cases), sortie = [], i = 0;
    function simple(k) { sortie.push({ texte: lignes[k].texte, mots: lignes[k].mots }); }
    while (i < L.length) {
      var c0 = info[i].cases;
      var nQ = c0.filter(function (c) { return estQte(c.texte); }).length;
      // Liste « nom ...... quantité » : 2 cases, l'une est une quantité seule.
      if (c0.length === 2 && nQ === 1) {
        var q = estQte(c0[0].texte) ? c0[0] : c0[1], n = q === c0[0] ? c0[1] : c0[0];
        sortie.push({ texte: q.texte + " " + n.texte, mots: q.mots.concat(n.mots) }); i++; continue;
      }
      // Grille : au moins 2 cases sur la ligne, dont la moitié au moins sont des quantités seules.
      if (c0.length < 2 || nQ * 2 < c0.length) { simple(i); i++; continue; }
      var cols = c0.map(function (c) { return { xc: c.xc, l: c.x1 - c.x0, items: [] }; });
      var j = i, prec = info[i];
      for (; j < L.length; j++) {
        var inf = info[j], ecart = inf.y0 - prec.y1;
        if (j > i) {
          if (inf.cases.length >= 2 ? ecart > 2.5 * inf.h : ecart > 1.2 * inf.h) break;
          if (inf.cases.length === 1 && (TITRE_ING.test(sa(inf.cases[0].texte)) || TITRE_ETAPES.test(sa(inf.cases[0].texte)))) break;
        }
        var place = true;
        inf.cases.forEach(function (c) {
          var best = null, d = Infinity;
          cols.forEach(function (col) { var dd = Math.abs(col.xc - c.xc); if (dd < d) { d = dd; best = col; } });
          if (!best || d > Math.max(best.l, c.x1 - c.x0) * 1.2 + inf.h * 2) { place = false; return; }
          var dernier = best.items[best.items.length - 1];
          // Une quantité ouvre une nouvelle case ; le reste complète la case en cours (nom sur deux lignes, « (400 g) »).
          if (!dernier || estQte(c.texte) && dernier.nom) best.items.push({ y: c.y0, x: best.xc, qte: estQte(c.texte) ? c : null, nom: estQte(c.texte) ? [] : [c] });
          else if (estQte(c.texte) && !dernier.qte) dernier.qte = c;
          else dernier.nom.push(c);
        });
        if (!place) break;
        prec = inf;
      }
      var items = [];
      cols.forEach(function (col) { items = items.concat(col.items); });
      items.sort(function (a, b) { return Math.abs(a.y - b.y) > 10 ? a.y - b.y : a.x - b.x; });
      items.forEach(function (it) {
        var parts = (it.qte ? [it.qte] : []).concat(it.nom);
        sortie.push({ texte: parts.map(function (c) { return c.texte; }).join(" "), mots: [].concat.apply([], parts.map(function (c) { return c.mots; })) });
      });
      i = Math.max(j, i + 1);
    }
    return sortie;
  }

  var api = { grille: grille, lireLigne: lireLigne, lireTexte: lireTexte, familles: familles, construire: construire, idDe: idDe, sa: sa, nettoyer: function (l) { return nettoyer(l).normalize("NFC"); } };
  if (typeof module === "object" && module.exports) module.exports = api; else racine.Convertir = api;
})(this);
