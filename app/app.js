/* Cooketmoi V1 : recettes vérifiées, adaptées au modèle de chaque famille.
   Tout fonctionne hors connexion. Les quantités et les contrôles viennent de controles.js. */
(function () {
  "use strict";

  var C = window.Controles;
  var racine = document.getElementById("app");
  var RECETTES = [];
  var etat = { recherche: "", categorie: "Toutes", portions: {} };
  var minuteur = null;
  var verrouEcran = null;

  // ---------- Petits outils ----------

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") el.className = v;
        else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
        else if (k === "html") el.innerHTML = v; // uniquement pour nos icônes SVG fixes
        else el.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) ajouterEnfant(el, arguments[i]);
    return el;
  }

  function ajouterEnfant(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { ajouterEnfant(el, x); }); return; }
    el.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
  }

  var ICONES = {
    retour: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    loupe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6B72" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    cuve: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    chrono: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>',
    reglages: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    croix: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function icone(nom) { return h("span", { html: ICONES[nom], style: "display:flex" }); }

  function sansAccents(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
  function ecrire(cle, v) { try { localStorage.setItem(cle, v); } catch (e) { /* stockage indisponible */ } }

  function modeleChoisi() { return C.modele(lire("cooketmoi.modele")); }

  function aller(chemin) { location.hash = chemin; }

  function marque() { return h("div", { class: "marque" }, "Cook", h("span", null, "et"), "moi"); }

  function afficher(ecran) {
    arreterMinuteur();
    libererEcran();
    racine.replaceChildren(ecran);
    window.scrollTo(0, 0);
  }

  // ---------- Écran : choix du modèle ----------

  function ecranModele() {
    var actuel = modeleChoisi();
    var choisi = actuel ? actuel.id : null;
    var bouton = h("button", { class: "btn", type: "submit", disabled: !choisi }, "C'est mon Cookeo");
    var groupes = [];
    C.MODELES.forEach(function (m) {
      if (!groupes.length || groupes[groupes.length - 1].titre !== m.groupe) groupes.push({ titre: m.groupe, modeles: [] });
      groupes[groupes.length - 1].modeles.push(m);
    });

    var form = h("form", {
      class: "ecran",
      onsubmit: function (e) {
        e.preventDefault();
        if (!choisi) return;
        ecrire("cooketmoi.modele", choisi);
        etat.portions = {};
        aller("#/");
      }
    },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(),
          actuel ? h("a", { class: "rond", href: "#/", "aria-label": "Retour aux recettes" }, icone("croix")) : null),
        h("h1", null, "Quel Cookeo as-tu ?"),
        h("p", { style: "margin:0;color:var(--argent);font-size:14px" },
          "Les quantités et les contrôles s'adaptent à ta cuve. Tu pourras changer plus tard.")),
      h("fieldset", { class: "corps", style: "border:0;margin:0" },
        h("legend", { class: "groupe", style: "position:absolute;left:-9999px" }, "Ton modèle"),
        groupes.map(function (g) {
          return [h("div", { class: "groupe" }, g.titre), g.modeles.map(function (m) {
            return h("label", { class: "choix" },
              h("input", {
                type: "radio", name: "modele", value: m.id, checked: m.id === choisi,
                onchange: function () { choisi = m.id; bouton.disabled = false; }
              }),
              h("div", { class: "minicadran", style: "width:44px;height:44px", "aria-hidden": "true" }, h("b", { style: "font-size:12px" }, m.cuve)),
              h("div", { class: "txt" },
                h("div", { class: "nom" }, m.nom),
                h("div", { class: "info" }, m.info + " · " + String(m.utile).replace(".", ",") + " L utiles")));
          })];
        }),
        h("details", { class: "aide" },
          h("summary", null, "Je ne sais pas quel modèle j'ai"),
          h("p", null, "Retourne l'appareil (débranché et froid) : l'étiquette sous la base donne une référence qui commence par CE pour un Cookeo (par exemple CE9828F0 pour un Cookeo Infinity) ou par CY pour un Cook4me."),
          h("p", null, "Une petite cuve qui contient 3 L, c'est un Mini. Un couvercle airfryer intégré, c'est un Infinity. Dans le doute, choisis un modèle 6 L avec molette : c'est le plus courant."))),
      h("div", { class: "pied" }, bouton));
    afficher(form);
  }

  // ---------- Écran : accueil ----------

  function ecranAccueil() {
    var m = modeleChoisi();
    var categories = ["Toutes"];
    toutes().forEach(function (r) { if (categories.indexOf(r.categorie) < 0) categories.push(r.categorie); });

    var liste = h("div", { class: "liste" });
    var champ = h("input", {
      type: "search", placeholder: "Chercher une recette ou un ingrédient", "aria-label": "Chercher une recette ou un ingrédient",
      value: etat.recherche, oninput: function () { etat.recherche = champ.value; remplir(); }
    });
    var puces = h("div", { class: "puces", role: "group", "aria-label": "Catégories" });

    function dessinerPuces() {
      puces.replaceChildren.apply(puces, categories.map(function (c) {
        return h("button", {
          type: "button", "aria-pressed": c === etat.categorie ? "true" : "false",
          onclick: function () { etat.categorie = c; dessinerPuces(); remplir(); }
        }, c);
      }));
    }

    function remplir() {
      var q = sansAccents(etat.recherche.trim());
      var trouvees = toutes().filter(function (r) {
        if (etat.categorie !== "Toutes" && r.categorie !== etat.categorie) return false;
        if (!q) return true;
        var texte = sansAccents(r.nom + " " + r.categorie + " " + r.ingredients.map(function (i) { return i.nom; }).join(" "));
        return q.split(/\s+/).every(function (mot) { return texte.indexOf(mot) >= 0; });
      });
      var enfants = [h("div", { class: "compte" }, trouvees.length + (trouvees.length > 1 ? " recettes" : " recette"))];
      if (!trouvees.length) enfants.push(h("div", { class: "vide" }, "Aucune recette ne correspond. Essaie un autre mot."));
      trouvees.forEach(function (r) {
        var c = C.controler(r, m, C.portionsParDefaut(r, m));
        var f = ficheRecette(r, m);
        if (!c.ok) f.replaceChild(h("span", { class: "badge", style: "color:var(--kotexte);background:var(--kofond)" }, "Trop grande"), f.lastChild);
        enfants.push(f);
      });
      liste.replaceChildren.apply(liste, enfants);
    }

    dessinerPuces();
    remplir();
    afficher(h("div", { class: "ecran avecnav" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(),
          h("div", { style: "display:flex;gap:8px" },
            h("a", { class: "pastille", href: "#/modele", "aria-label": "Mon modèle : " + m.nom + ". Changer de modèle" }, icone("cuve"), m.nom.replace("Cookeo ", "")),
            h("a", { class: "rond", href: "#/reglages", "aria-label": "Réglages" }, icone("reglages")))),
        h("div", { class: "cadran", "aria-hidden": "true" }, h("div", null, h("b", null, String(RECETTES.length)), h("small", null, "recettes", h("br"), "vérifiées"))),
        h("label", { class: "recherche" }, icone("loupe"), champ)),
      bandeauInstallation(), puces, liste, nav("#/")));
  }

  // ---------- Écran : recette ----------

  function maxPortionsOk(r, m, depuis) {
    for (var p = depuis; p >= 1; p--) if (C.controler(r, m, p).ok) return p;
    return 0;
  }

  var QUAND = { debut: "", milieu: "Au deuxième temps", fin: "Après la cuisson sous pression" };

  // Les modes du Cookeo, dans l'ordre, avec le moment précis : calculé depuis les étapes, pour toutes les recettes.
  var MODES = {
    "dorer": { classe: "dorer", nom: "Dorer", ou: "Couvercle ouvert" },
    "sous pression": { classe: "pression", nom: "Sous pression", ou: "Couvercle fermé et verrouillé. Le temps démarre quand la pression est atteinte" },
    "vapeur": { classe: "vapeur", nom: "Vapeur", ou: "Panier vapeur dans la cuve, couvercle fermé et verrouillé. Le temps démarre quand la pression est atteinte" }
  };
  var SANS_MODE = {
    "préparer": "Hors de l'appareil",
    "avant de fermer": "Pas de cuisson : on remplit la cuve, couvercle ouvert",
    "avant de refermer": "Une fois la vapeur partie : on ouvre, on ajoute, on referme",
    "finir": "Couvercle ouvert, une fois la vapeur partie"
  };

  // Réglages précis pour le Cookeo Infinity, d'après sa notice officielle (1520018651, pages 11 à 15) :
  // PRESSION (pale activable, intensité Basse ou Haute), VAPEUR (panier vapeur, sans pale, Douce ou Boost),
  // RISSOLAGE (couvercle relevé, pale activable, Faible, Moyen ou Fort), MAINTIEN AU CHAUD.
  // Tous ces modes demandent le couvercle pression (pas le couvercle airfryer).
  var VIANDES = /b(œ|oe)uf|porc|agneau|veau|poulet|dinde|lapin|cuisses?|joue|paleron|[ée]chine|saucisses?|boulets?|viande|canard/i;
  var POISSONS = /saumon|cabillaud|poisson|crevettes?|colin|lieu|merlu|truite/i;

  function reglageInfinity(e, r) {
    var cle = e.mode.toLowerCase(), t = e.texte, tl = t.toLowerCase();
    var poisson = POISSONS.test(r.nom), dessert = r.categorie === "Desserts";
    var panier = r.etapes.some(function (x) { return /panier vapeur/i.test(x.texte); });
    var risotto = /risotto/i.test(r.nom);
    var x = { lignes: [] };
    function L(etiquette, texte) { x.lignes.push([etiquette, texte]); }
    if (cle === "dorer") {
      var saisir = /dorer|saisir/.test(tl) && VIANDES.test(t);
      var intens = POISSONS.test(t) ? ["Faible", "pour les ingrédients fragiles"] : saisir ? ["Fort", "pour saisir et dorer rapidement la viande"] : ["Moyen", "pour dorer sans risque de brûler"];
      L("Menu", "Mode manuel → RISSOLAGE");
      L("Intensité", intens[0] + " : " + intens[1] + " (notice)");
      L("Couvercle", "couvercle pression monté, ouvert et relevé");
      if (panier) L("Pale", "pas utilisée dans cette recette (on se sert du panier vapeur)");
      else if (/en deux fois|sans tasser/.test(tl)) L("Pale", "facultative. Pour de gros morceaux dorés en deux fournées, tu peux la laisser à l'arrêt et les retourner à la spatule");
      else L("Pale", "tu peux l'activer : elle remue à ta place pendant le rissolage (pale activable en RISSOLAGE d'après la notice)");
    } else if (cle === "sous pression") {
      L("Menu", "Mode manuel → PRESSION");
      var noms = r.ingredients.filter(function (i) { return i.quand !== "fin"; }).map(function (i) { return i.nom; }).join(" ");
      if (poisson) L("Intensité", "Basse : la notice la conseille pour le poisson (et les légumes)");
      else if (VIANDES.test(noms) || /lentille|pois chiche|haricots? (rouge|blanc|sec)|flageolet/i.test(noms)) L("Intensité", "Haute : la notice la conseille pour la viande et les légumineuses");
      else if (dessert || /riz|pâtes|pates|spaghetti|penne|semoule/i.test(noms)) L("Intensité", "la notice ne précise pas pour " + (dessert ? "les desserts" : "les pâtes et le riz") + " : choisis le réglage que propose l'écran, Cooketmoi ne devine pas");
      else L("Intensité", "la notice prévoit Basse et Haute pour les légumes : choisis le réglage que propose l'écran, Cooketmoi ne devine pas");
      if (risotto) L("Bon à savoir", "ton Infinity a aussi un mode RISOTTO (avec la pale). Cette recette est écrite et vérifiée pour le mode PRESSION : garde PRESSION");
      L("Durée", e.duree_min + " min, à régler sur l'écran ; le décompte démarre quand la pression est atteinte");
      L("Couvercle", "couvercle pression fermé et verrouillé, au moins 25 cl de liquide dans la cuve (notice)");
      if (panier) L("Pale", "pas utilisée : le panier vapeur (ou le moule posé dedans) est dans la cuve. Dévisse-la si elle gêne le panier (cuve en place, sens inverse des aiguilles d'une montre)");
      else if (/sans mélanger|sans remuer|par-dessus/.test(r.etapes.map(function (y) { return y.texte; }).join(" ").toLowerCase()) && !risotto)
        L("Pale", "à l'arrêt pendant la pression : ce qui est posé sur le dessus (tomates) doit y rester, sinon ça accroche au fond (erreur 24)");
      else if (risotto) L("Pale", "active-la : la notice la présente comme idéale pour les cuissons avec remuage, comme le risotto");
      else L("Pale", "pas nécessaire : sous pression, le plat cuit sans qu'on remue. Tu peux la laisser vissée, à l'arrêt");
      L("Fin", "le Cookeo sonne, puis la pression retombe : n'ouvre que quand plus aucune vapeur ne sort de la valve");
    } else if (cle === "vapeur") {
      L("Menu", "Mode manuel → VAPEUR");
      L("Intensité", poisson ? "Douce : la notice la conseille pour les poissons et les fruits de mer" : "Boost : la notice la conseille pour la viande et les légumes");
      L("Durée", e.duree_min + " min, à régler sur l'écran ; le décompte démarre quand la pression est atteinte");
      L("Couvercle", "panier vapeur dans la cuve, couvercle pression fermé et verrouillé");
      L("Pale", "non : la notice ne prévoit pas de remuage en VAPEUR. Dévisse-la si elle gêne le panier");
    } else if (cle === "finir") {
      if (/maintien au chaud/.test(tl)) { L("Mode", "Après cuisson → MAINTIEN AU CHAUD" + (/jamais en mode dorer/.test(tl) ? " (surtout pas RISSOLAGE)" : "")); }
      if (/mode dorer/.test(tl)) { L("Si besoin", "Mode manuel → RISSOLAGE, intensité Moyen, couvercle relevé. La pale peut remuer pendant que la sauce réduit"); }
      L("Couvercle", "ouvert, une fois que plus aucune vapeur ne sort");
    } else if (cle === "avant de fermer" || cle === "avant de refermer") {
      L("Mode", "aucun : appareil en pause pendant que tu remplis la cuve, couvercle relevé");
      if (/gratter/.test(tl)) L("Geste", "gratte bien le fond avec une spatule en bois ou en silicone : un fond qui accroche déclenche l'erreur 24");
    } else if (cle === "préparer") {
      L("Mode", "aucun : à faire hors de l'appareil");
    }
    return x;
  }

  function preparerInfinity(r) {
    var panier = r.etapes.some(function (x) { return /panier vapeur/i.test(x.texte); });
    var pale = !panier && r.etapes.some(function (e) { return /^(dorer)$/i.test(e.mode) || /risotto/i.test(r.nom); });
    return [
      "Mets la cuve dans le Cookeo.",
      panier ? "Pale : pas utile pour cette recette (panier vapeur). Si elle est vissée et gêne le panier, dévisse-la, cuve en place, dans le sens inverse des aiguilles d'une montre."
             : pale ? "Pale : visse-la au centre de la cuve dans le sens des aiguilles d'une montre (notice) si tu veux qu'elle remue à ta place."
             : "Pale : pas nécessaire pour cette recette.",
      "Monte le couvercle pression (pas le couvercle airfryer) : il est obligatoire pour les modes de cette recette (notice).",
      "Les temps viennent de recettes pour Cookeo 6 L. L'Infinity a deux pressions (basse 40 kPa, haute 80 kPa) : l'intensité conseillée est indiquée à chaque étape."
    ];
  }

  function deroule(r, m) {
    var infinity = m && m.id === "infinity";
    var lignes = [];
    if (infinity) lignes.push({ classe: "info", nom: "Préparer ton Infinity", ou: "", liste: preparerInfinity(r), etape: null });
    if (r.etapes.some(function (e) { return /^(sous pression|vapeur)/i.test(e.mode); }))
      lignes.push({ classe: "info", nom: "Montée en pression", ou: "Après la fermeture, le Cookeo chauffe d'abord : quelques minutes, plus longtemps quand la cuve est bien remplie (on ne peut pas donner une durée fixe)", etape: null, avant: true });
    r.etapes.forEach(function (e, k) {
      var cle = e.mode.toLowerCase(), mo = MODES[cle];
      var det = infinity ? reglageInfinity(e, r).lignes : null;
      if (mo) {
        lignes.push({ classe: mo.classe, nom: infinity ? { dorer: "Rissolage (Dorer)", "sous pression": "Pression", vapeur: "Vapeur" }[cle] : mo.nom, duree: e.duree_min, ou: infinity ? "" : mo.ou, etape: k + 1, details: det });
        if (cle !== "dorer") lignes.push({ classe: "info", nom: "Décompression", ou: "Ne pas ouvrir : attendre que plus aucune vapeur ne sorte de la valve", etape: k + 1 });
      } else {
        var t = e.texte.toLowerCase(), extra = [];
        if (/maintien au chaud/.test(t)) extra.push("Maintien au chaud");
        if (/mode dorer/.test(t)) extra.push(/\bsi\b[^.]*mode dorer/.test(t) ? "Dorer, seulement si besoin" : "Dorer");
        lignes.push({ classe: "aucun", nom: e.mode, duree: 0, ou: infinity ? "" : SANS_MODE[cle] || "", etape: k + 1, extra: infinity ? [] : extra, details: det });
      }
    });
    var pre = null;
    for (var j = 0; j < lignes.length; j++) if (lignes[j].avant) { pre = lignes.splice(j, 1)[0]; break; }
    if (pre) for (var i = 0; i < lignes.length; i++) if (lignes[i].classe === "pression" || lignes[i].classe === "vapeur") { lignes.splice(i, 0, pre); break; }
    return lignes;
  }

  function detailsReglage(lignes) {
    return h("dl", { class: "reglage-det" }, lignes.map(function (l) { return [h("dt", null, l[0]), h("dd", null, l[1])]; }));
  }

  function blocModes(r, m) {
    var infinity = m && m.id === "infinity";
    return h("section", { class: "carte", "aria-label": "Les modes, dans l'ordre" },
      h("h2", null, "Les modes, dans l'ordre" + (infinity ? " sur ton Infinity" : "")),
      h("ol", { class: "deroule" }, deroule(r, m).map(function (l) {
        return h("li", { class: l.classe },
          h("div", { class: "haut" },
            h("span", { class: "puce-mode " + l.classe }, l.nom + (l.duree ? " · " + l.duree + " min" : "")),
            l.etape ? h("span", { class: "etape-ref" }, "étape " + l.etape) : null),
          l.ou ? h("div", { class: "ou" }, l.ou) : null,
          l.liste ? h("ul", { class: "ou liste-prep" }, l.liste.map(function (x) { return h("li", null, x); })) : null,
          l.details && l.details.length ? detailsReglage(l.details) : null,
          l.extra && l.extra.length ? h("div", { class: "ou" }, "Mode à utiliser : " + l.extra.join(", ")) : null);
      })),
      h("p", { class: "note", style: "margin:8px 0 0" }, infinity
        ? "Noms des modes, intensités et pale : notice officielle du Cookeo Infinity (Moulinex, notice 1520018651). Si l'écran de ton appareil propose autre chose, suis l'écran."
        : "Les noms des modes peuvent varier un peu selon ton modèle ; sur les Cookeo à écran, ils se trouvent dans la cuisson manuelle. Choisis le Cookeo Infinity dans les réglages pour voir les intensités et la pale."));
  }

  // Découpe détaillée de chaque ingrédient (decoupe.js), pour toutes les recettes.
  function listeDecoupe(r) {
    var d = window.Decoupe ? Decoupe.preparer(r.ingredients) : [];
    if (!d.length) return null;
    return h("ol", { class: "decoupe" }, d.map(function (x) {
      return h("li", null, h("b", null, x.nom), h("ul", null, x.faire.map(function (f) { return h("li", null, f); })));
    }));
  }
  function blocDecoupe(r) {
    var l = listeDecoupe(r);
    if (!l) return null;
    return h("section", { class: "carte" }, h("h2", null, "🔪 Préparer les ingrédients"),
      h("p", { class: "note", style: "margin:0 0 8px" }, "Tout couper avant d'allumer l'appareil : le rissolage va vite. Les tailles écrites dans la recette sont celles qui vont avec le temps de cuisson."),
      l);
  }

  function ecranRecette(id) {
    var r = trouver(id);
    if (!r) return ecranIntrouvable();
    var m = modeleChoisi();
    var p = etat.portions[r.id] || C.portionsParDefaut(r, m);
    var f = p / r.portions;
    var c = C.controler(r, m, p);
    var fi = ficheSi(r.id);

    function changer(n) { etat.portions[r.id] = Math.min(12, Math.max(1, n)); ecranRecette(id); }

    var titreCtrl, classe;
    if (!c.ok) { titreCtrl = "Bloquée : à corriger avant de cuisiner"; classe = "ko"; }
    else if (c.alertes.length) { titreCtrl = "À vérifier pour ton " + m.nom; classe = "al"; }
    else { titreCtrl = "Vérifiée pour ton " + m.nom; classe = "ok"; }

    var maxOk = !c.ok ? maxPortionsOk(r, m, p - 1) : p;

    var ingredients = [];
    r.ingredients.forEach(function (i) {
      var aj = C.ajuster(i, f);
      ingredients.push(h("li", { class: i.calcule ? "ajout" : null },
        QUAND[i.quand] ? h("span", { class: "quand" }, QUAND[i.quand]) : null,
        aj.t,
        aj.estime ? h("span", { class: "quand" }, aj.estime) : null));
    });
    if (c.eauAjoutee) {
      ingredients.push(h("li", { class: "ajout" }, "+ " + c.eauAjoutee / 10 + " cl d'eau, à verser avant de fermer : jamais moins de 25 cl de liquide sous pression"));
    }
    var vigilance = (r.vigilance || []).slice();
    vigilance.push("Ouvrir seulement quand plus aucune vapeur ne sort de la valve.");

    var tp = r.pression_min, tv = r.vapeur_min;
    var ecran = h("div", { class: "ecran" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" },
          h("a", { class: "rond", href: r.perso ? "#/carnet" : "#/", "aria-label": "Retour" }, icone("retour")),
          fi.testee ? h("span", { class: "badge vert" }, "Testée chez nous ✓") : h("span", { class: "badge" }, "À tester")),
        h("h1", null, r.nom),
        h("div", { class: "temps" },
          h("div", null, h("small", null, "Préparation"), h("b", null, r.preparation_min + " min")),
          tp ? h("div", { class: "fort" }, h("small", null, "Sous pression"), h("b", null, tp + " min")) : null,
          tv ? h("div", { class: "fort" }, h("small", null, "Vapeur"), h("b", null, tv + " min")) : null)),
      h("div", { class: "corps" },
        h("section", { class: "vigilance", "aria-label": "Points de vigilance" },
          h("h2", null, "⚠ Attention, avant de commencer"),
          h("ul", null, vigilance.map(function (v) { return h("li", null, v); }))),
        fi.note ? h("div", { class: "carte notre-note" }, h("b", null, "📝 Notre note : "), fi.note) : null,
        blocModes(r, m),
        h("div", { class: "reglages" },
          h("div", { class: "carte" },
            h("div", { class: "etiquette", id: "lbl-pers" }, "Personnes"),
            h("div", { class: "pas", role: "group", "aria-labelledby": "lbl-pers" },
              h("button", { type: "button", "aria-label": "Une personne de moins", onclick: function () { changer(p - 1); }, disabled: p <= 1 }, "−"),
              h("b", { "aria-live": "polite" }, String(p)),
              h("button", { type: "button", "aria-label": "Une personne de plus", onclick: function () { changer(p + 1); }, disabled: p >= 12 }, "+"))),
          h("div", { class: "carte" },
            h("div", { class: "etiquette" }, "Mon modèle"),
            h("a", { class: "modele", href: "#/modele" }, m.nom, h("span", null, "Changer")))),
        h("section", { class: "ctrl " + classe, "aria-label": "Contrôles de sécurité" },
          h("h2", null, titreCtrl),
          c.lignes.map(function (l) {
            return h("div", { class: "point " + l.niveau },
              h("i", { "aria-hidden": "true" }, l.niveau === "ok" ? "✓" : "!"),
              h("span", null, (l.niveau === "erreur" ? "Erreur : " : l.niveau === "alerte" ? "Attention : " : "") + l.texte));
          }),
          !c.ok && maxOk ? h("button", { type: "button", class: "lien", onclick: function () { changer(maxOk); } },
            "Passer à " + maxOk + (maxOk > 1 ? " personnes" : " personne") + ", le maximum pour ta cuve") : null,
          !c.ok && !maxOk ? h("div", { class: "point erreur" }, h("i", { "aria-hidden": "true" }, "!"), h("span", null, "Cette recette ne convient pas à ta cuve.")) : null),
        h("button", { type: "button", class: "btn clair", onclick: function () { ajouterAuxCourses(r, p); router(); } }, "🛒 Ajouter aux courses (" + p + " pers.)"),
        f !== 1 ? h("p", { class: "note", style: "margin:0" },
          "Quantités recalculées pour " + p + (p > 1 ? " personnes" : " personne") + " (recette de base : " + r.portions + "). Boîtes, œufs, cuisses et légumes restent entiers (on en prend un de plus s'il en manque). Les temps de cuisson ne changent pas ; dans les étapes, les quantités citées sont celles de la recette de base.") : null,
        h("section", { class: "carte" }, h("h2", null, "Ingrédients"), h("ul", { class: "ing" }, ingredients)),
        blocDecoupe(r),
        h("section", { class: "carte" }, h("h2", null, "Étapes"),
          h("ol", { class: "etapes" }, r.etapes.map(function (e) {
            var mo = MODES[e.mode.toLowerCase()];
            return h("li", null, h("div", null,
              h("span", { class: "puce-mode " + (mo ? mo.classe : "aucun") }, e.mode + (e.duree_min ? " · " + e.duree_min + " min" : "")),
              h("div", { style: "margin-top:4px" }, e.texte)));
          })),
          h("p", { class: "note", style: "margin:12px 0 0" }, "Ouvre seulement quand plus aucune vapeur ne sort de la valve.")),
        r.changements && r.changements.length ? h("section", { class: "carte" }, h("h2", null, "Ce que Cooketmoi a changé"),
          h("ul", { class: "vig" }, r.changements.map(function (v) { return h("li", null, v); }))) : null,
        blocCarnet(r),
        r.origine ? h("details", { class: "aide" }, h("summary", null, "Ma recette d'origine"),
          h("p", { class: "etiquette" }, "Ingrédients"), h("ul", null, r.origine.ingredients.map(function (x) { return h("li", null, x); })),
          r.origine.etapes.length ? [h("p", { class: "etiquette" }, "Étapes"), h("ol", null, r.origine.etapes.map(function (x) { return h("li", null, x); }))] : null) : null,
        h("section", { class: "carte" }, h("h2", null, r.perso ? "Temps recoupé avec" : "Recoupée avec"),
          h("ul", { class: "sources" }, r.sources.map(function (s) {
            return h("li", null, h("a", { href: s.url, target: "_blank", rel: "noopener" }, s.nom));
          })),
          h("p", { class: "note", style: "margin:10px 0 0" }, r.perso
            ? "Recette convertie par Cooketmoi à partir de ta recette, pour l'usage privé de ta famille. Elle reste « à tester » tant que vous ne l'avez pas réussie."
            : "Recette originale de Cooketmoi, encore « à tester » : elle n'a pas encore été réussie en vrai par une famille.")),
        r.perso ? h("button", { type: "button", class: "lien", style: "align-self:center;margin-bottom:8px", onclick: function () {
          if (!confirm("Supprimer « " + r.nom + " » de ton carnet ?")) return;
          carnet.mes = carnet.mes.filter(function (x) { return x.id !== r.id; });
          delete carnet.fiches[r.id];
          carnet.courses.recettes = carnet.courses.recettes.filter(function (x) { return x.id !== r.id; });
          sauver(); toast("Recette supprimée"); aller("#/carnet");
        } }, "Supprimer cette recette") : null),
      h("div", { class: "pied" },
        c.ok ? h("a", { class: "btn", href: "#/cuisine/" + encodeURIComponent(r.id) }, icone("chrono"), "Je lance la cuisson")
             : h("button", { class: "btn", type: "button", "aria-disabled": "true", onclick: function () { var s = document.querySelector(".ctrl"); if (s) s.scrollIntoView({ behavior: "smooth" }); } }, "Corrige d'abord les erreurs")));
    afficher(ecran);
  }

  // ---------- Écran : mode cuisine ----------

  function ecranCuisine(id, n) {
    var r = trouver(id);
    if (!r) return ecranIntrouvable();
    var m = modeleChoisi();
    var p = etat.portions[r.id] || C.portionsParDefaut(r, m);
    if (!C.controler(r, m, p).ok) return aller("#/recette/" + encodeURIComponent(r.id));
    n = Math.min(Math.max(0, n || 0), r.etapes.length - 1);
    var e = r.etapes[n];
    var total = r.etapes.length;
    var sousPression = /^(sous pression|vapeur)/i.test(e.mode);

    var bloc = null;
    if (e.duree_min) {
      var affichage = h("b", { "aria-live": "off" }, format(e.duree_min * 60));
      var lancer = h("button", { class: "btn", type: "button" }, "Lancer le minuteur");
      lancer.addEventListener("click", function () {
        if (minuteur) { arreterMinuteur(); lancer.textContent = "Lancer le minuteur"; affichage.textContent = format(e.duree_min * 60); return; }
        demarrerMinuteur(e.duree_min * 60, affichage, function () { lancer.textContent = "Relancer le minuteur"; });
        lancer.textContent = "Arrêter";
      });
      bloc = h("div", { class: "minuteur" }, affichage, lancer,
        sousPression ? h("p", { class: "note", style: "margin:0" }, "Le Cookeo compte lui-même ce temps, après la montée en pression. Ce minuteur est un repère.") : null);
    }

    var ecran = h("div", { class: "ecran cuisine" },
      h("div", { class: "tete", style: "border-radius:0" },
        h("div", { class: "ligne" },
          h("a", { class: "rond", href: "#/recette/" + encodeURIComponent(r.id), "aria-label": "Quitter le mode cuisine" }, icone("croix")),
          h("span", { class: "etape-num" }, "Étape " + (n + 1) + " sur " + total)),
        h("div", { class: "barre", "aria-hidden": "true" }, h("div", { style: "width:" + Math.round((n + 1) / total * 100) + "%" })),
        h("h1", { style: "font-size:20px" }, r.nom + " · " + p + (p > 1 ? " pers." : " pers."))),
      h("div", { class: "corps" },
        h("div", null, h("span", { class: "etape-mode" }, e.mode + (e.duree_min ? " · " + e.duree_min + " min" : ""))),
        m.id !== "infinity" && (MODES[e.mode.toLowerCase()] || SANS_MODE[e.mode.toLowerCase()]) ? h("p", { class: "note", style: "margin:-8px 0 0;color:var(--argent)" },
          MODES[e.mode.toLowerCase()] ? MODES[e.mode.toLowerCase()].ou : SANS_MODE[e.mode.toLowerCase()]) : null,
        n === 0 && r.vigilance && r.vigilance.length ? h("div", { class: "vigilance sombre" }, h("h2", null, "⚠ À surveiller"),
          h("ul", null, r.vigilance.map(function (v) { return h("li", null, v); }))) : null,
        n === 0 && listeDecoupe(r) ? h("details", { class: "carte sombre-det decoupe-cuisine", open: true },
          h("summary", null, "🔪 D'abord, préparer les ingrédients"), listeDecoupe(r)) : null,
        h("p", { class: "etape-texte", style: "margin:0" }, e.texte),
        m.id === "infinity" ? h("div", { class: "carte sombre-det" }, n === 0 ? h("ul", { class: "liste-prep" }, preparerInfinity(r).map(function (x) { return h("li", null, x); })) : null,
          detailsReglage(reglageInfinity(e, r).lignes)) : null,
        sousPression ? h("p", { class: "note", style: "margin:0;color:var(--argent)" }, "Ouvre seulement quand plus aucune vapeur ne sort de la valve.") : null,
        bloc),
      h("div", { class: "pied", style: "background:linear-gradient(transparent,var(--nuit) 30%)" },
        h("div", { class: "nav2" },
          n > 0 ? h("a", { class: "btn clair", href: "#/cuisine/" + encodeURIComponent(r.id) + "/" + (n - 1) }, "Précédent") : h("span"),
          n < total - 1 ? h("a", { class: "btn", href: "#/cuisine/" + encodeURIComponent(r.id) + "/" + (n + 1) }, "Suivant")
                        : h("a", { class: "btn", href: "#/reussi/" + encodeURIComponent(r.id) }, "Terminé"))));
    afficher(ecran);
    garderEcranAllume();
  }

  function format(s) {
    var mm = Math.floor(s / 60), ss = s % 60;
    return (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }

  function demarrerMinuteur(secondes, affichage, fini) {
    var fin = Date.now() + secondes * 1000;
    minuteur = setInterval(function () {
      var reste = Math.max(0, Math.round((fin - Date.now()) / 1000));
      affichage.textContent = format(reste);
      if (reste <= 0) { arreterMinuteur(); sonner(); affichage.textContent = "C'est prêt"; fini(); }
    }, 250);
  }

  function arreterMinuteur() { if (minuteur) { clearInterval(minuteur); minuteur = null; } }

  function sonner() {
    try { if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]); } catch (e) { /* rien */ }
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.6, 1.2].forEach(function (t) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.45);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.5);
      });
    } catch (e) { /* son indisponible */ }
  }

  function garderEcranAllume() {
    if (!("wakeLock" in navigator)) return;
    navigator.wakeLock.request("screen").then(function (v) { verrouEcran = v; }).catch(function () { /* refusé */ });
  }

  function libererEcran() { if (verrouEcran) { verrouEcran.release().catch(function () {}); verrouEcran = null; } }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && /^#\/cuisine\//.test(location.hash) && !verrouEcran) garderEcranAllume();
  });

  // ---------- Carnet familial (gardé sur le téléphone) ----------

  var K = window.Courses, V = window.Convertir, REFS = window.References;
  var carnet = chargerCarnet();

  function chargerCarnet() {
    var d;
    try { d = JSON.parse(lire("cooketmoi.carnet") || "{}") || {}; } catch (e) { d = {}; }
    d.membres = Array.isArray(d.membres) ? d.membres : [];
    d.fiches = d.fiches && typeof d.fiches === "object" ? d.fiches : {};
    d.mes = Array.isArray(d.mes) ? d.mes : [];
    d.courses = d.courses && typeof d.courses === "object" ? d.courses : {};
    d.courses.recettes = Array.isArray(d.courses.recettes) ? d.courses.recettes : [];
    d.courses.coches = d.courses.coches || {};
    d.courses.extras = Array.isArray(d.courses.extras) ? d.courses.extras : [];
    return d;
  }
  function sauver() { ecrire("cooketmoi.carnet", JSON.stringify(carnet)); }
  function fiche(id) { return carnet.fiches[id] || (carnet.fiches[id] = { fav: false, note: "", testee: false, votes: {} }); }
  function ficheSi(id) { return carnet.fiches[id] || { fav: false, note: "", testee: false, votes: {} }; }
  function toutes() { return carnet.mes.concat(RECETTES); }
  function score(id) {
    var v = ficheSi(id).votes || {}, p = 0, n = 0;
    Object.keys(v).forEach(function (k) { if (carnet.membres.indexOf(k) >= 0) { if (v[k] > 0) p++; else if (v[k] < 0) n++; } });
    return { pour: p, contre: n };
  }
  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }

  var ICONES_NAV = {
    livre: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
    coeur: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    photo: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    panier: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 8H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>'
  };

  function nav(actif) {
    var n = carnet.courses.recettes.length;
    return h("nav", { class: "nav", "aria-label": "Menu principal" },
      [["#/", "Recettes", "livre"], ["#/carnet", "Carnet", "coeur"], ["#/convertir", "Convertir", "photo"], ["#/courses", "Courses", "panier"]].map(function (x) {
        return h("a", { href: x[0], "aria-current": actif === x[0] ? "page" : null },
          h("span", { html: ICONES_NAV[x[2]], style: "display:flex;position:relative" }),
          h("span", null, x[1]),
          x[2] === "panier" && n ? h("b", { class: "pastille-nb", "aria-label": pluriel(n, "recette") + " dans la liste" }, String(n)) : null);
      }));
  }

  function ficheRecette(r, m) {
    var p = C.portionsParDefaut(r, m);
    var cuisson = r.pression_min || r.vapeur_min;
    var f = ficheSi(r.id), s = score(r.id);
    return h("a", { class: "fiche", href: "#/recette/" + encodeURIComponent(r.id) },
      h("div", { class: "minicadran", "aria-hidden": "true" },
        cuisson ? [h("b", null, String(cuisson)), h("small", null, "min")] : h("small", null, "sans pression")),
      h("div", { class: "txt" },
        h("div", { class: "nom" }, r.nom),
        h("div", { class: "info" }, (r.perso ? "Ma recette convertie" : r.categorie) + " · " + p + " pers." +
          (s.pour || s.contre ? " · 👍 " + s.pour + (s.contre ? " 👎 " + s.contre : "") : ""))),
      f.testee ? h("span", { class: "badge vert" }, "Testée ✓") : h("span", { class: "badge" }, "À tester"));
  }

  // ---------- Écran : carnet ----------

  function ecranCarnet() {
    var m = modeleChoisi();
    var mes = carnet.mes;
    var favoris = RECETTES.filter(function (r) { return ficheSi(r.id).fav; });
    var testees = toutes().filter(function (r) { return ficheSi(r.id).testee; });
    var champ = h("input", { type: "text", placeholder: "Prénom", "aria-label": "Prénom d'un membre de la famille", maxlength: "20", autocomplete: "off" });

    function ajouterMembre(e) {
      e.preventDefault();
      var nom = champ.value.trim();
      if (!nom) return;
      if (carnet.membres.indexOf(nom) < 0) carnet.membres.push(nom);
      sauver(); ecranCarnet();
    }

    function tirage() {
      var aimes = toutes().filter(function (r) {
        var f = ficheSi(r.id), s = score(r.id);
        return (f.fav || f.testee || s.pour) && s.contre === 0 && C.controler(r, m, C.portionsParDefaut(r, m)).ok;
      });
      if (!aimes.length) { toast("Ajoute d'abord des recettes au carnet ❤️"); return; }
      var r = aimes[Math.floor(Math.random() * aimes.length)];
      toast("Ce soir : " + r.nom + " 🎉");
      setTimeout(function () { aller("#/recette/" + encodeURIComponent(r.id)); }, 900);
    }

    var vide = !mes.length && !favoris.length && !testees.length;
    afficher(h("div", { class: "ecran avecnav" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(), h("a", { class: "rond", href: "#/reglages", "aria-label": "Réglages" }, icone("reglages"))),
        h("h1", null, "Notre carnet"),
        h("p", { class: "soustitre" }, "Vos recettes, vos notes, vos votes. Tout reste sur ce téléphone."),
        h("button", { class: "btn", type: "button", onclick: tirage }, "🎲 On mange quoi ce soir ?")),
      h("div", { class: "corps" },
        h("section", { class: "carte" },
          h("h2", null, "La famille"),
          h("p", { class: "note", style: "margin:0 0 10px" }, "Chacun vote 👍 ou 👎 sur les recettes. « On mange quoi ce soir ? » ne propose que les plats que personne n'a refusés."),
          h("div", { class: "membres" }, carnet.membres.map(function (nom) {
            return h("span", { class: "membre" }, nom,
              h("button", { type: "button", "aria-label": "Retirer " + nom, onclick: function () {
                if (!confirm("Retirer " + nom + " de la famille ? Ses votes ne compteront plus.")) return;
                carnet.membres = carnet.membres.filter(function (x) { return x !== nom; }); sauver(); ecranCarnet();
              } }, "✕"));
          })),
          h("form", { class: "ajout-ligne", onsubmit: ajouterMembre }, champ, h("button", { class: "btn petit", type: "submit" }, "Ajouter"))),
        vide ? h("div", { class: "vide" },
          h("p", { style: "margin:0 0 12px" }, "Ton carnet est vide. Touche ❤️ sur une recette pour l'y garder, ou convertis ta propre recette."),
          h("a", { class: "btn", href: "#/convertir" }, "Convertir une recette"),
          h("a", { class: "btn clair", href: "#/", style: "margin-top:8px" }, "Voir les recettes")) : null,
        mes.length ? h("section", null, h("h2", { class: "titre-liste" }, "Mes recettes converties (" + mes.length + ")"),
          h("div", { class: "liste serree" }, mes.map(function (r) { return ficheRecette(r, m); }))) : null,
        favoris.length ? h("section", null, h("h2", { class: "titre-liste" }, "Nos favorites (" + favoris.length + ")"),
          h("div", { class: "liste serree" }, favoris.map(function (r) { return ficheRecette(r, m); }))) : null,
        testees.length ? h("section", null, h("h2", { class: "titre-liste" }, "Réussies chez nous (" + testees.length + ")"),
          h("div", { class: "liste serree" }, testees.map(function (r) { return ficheRecette(r, m); }))) : null),
      nav("#/carnet")));
  }

  // Bloc « Notre carnet » sur la fiche d'une recette.
  function blocCarnet(r) {
    var f = ficheSi(r.id);
    var note = h("textarea", { rows: "3", placeholder: "Ex. : +2 min la prochaine fois, un peu moins de sel…", "aria-label": "Nos notes sur cette recette" });
    note.value = f.note || "";
    note.addEventListener("input", function () { fiche(r.id).note = note.value; sauver(); });
    return h("section", { class: "carte", "aria-label": "Notre carnet" },
      h("h2", null, "Notre carnet"),
      h("div", { class: "actions" },
        h("button", { type: "button", class: "action" + (f.fav ? " on" : ""), "aria-pressed": f.fav ? "true" : "false", onclick: function () {
          fiche(r.id).fav = !f.fav; sauver(); toast(!f.fav ? "Gardée dans le carnet ❤️" : "Retirée du carnet"); router();
        } }, f.fav ? "❤️ Dans le carnet" : "🤍 Garder"),
        h("button", { type: "button", class: "action" + (f.testee ? " on vert" : ""), "aria-pressed": f.testee ? "true" : "false", onclick: function () {
          var x = fiche(r.id); x.testee = !f.testee; x.testeeLe = x.testee ? new Date().toISOString().slice(0, 10) : null; sauver(); router();
        } }, f.testee ? "✓ Réussie chez nous" : "On l'a réussie")),
      h("label", { class: "etiquette", style: "display:block;margin:12px 0 6px" }, "Nos notes"),
      note,
      h("div", { class: "etiquette", style: "margin:12px 0 6px" }, "Les votes"),
      carnet.membres.length ? h("div", { class: "votes" }, carnet.membres.map(function (nom) {
        var v = (f.votes || {})[nom] || 0;
        function voter(x) { var fi = fiche(r.id); fi.votes = fi.votes || {}; fi.votes[nom] = v === x ? 0 : x; sauver(); router(); }
        return h("div", { class: "vote" }, h("span", null, nom),
          h("button", { type: "button", "aria-label": nom + " aime", "aria-pressed": v > 0 ? "true" : "false", class: v > 0 ? "on" : "", onclick: function () { voter(1); } }, "👍"),
          h("button", { type: "button", "aria-label": nom + " n'aime pas", "aria-pressed": v < 0 ? "true" : "false", class: v < 0 ? "on" : "", onclick: function () { voter(-1); } }, "👎"));
      })) : h("p", { class: "note", style: "margin:0" }, h("a", { href: "#/carnet" }, "Ajoute les prénoms de la famille"), " pour que chacun puisse voter."));
  }

  // Après la cuisson : réussie ou pas ?
  function ecranReussi(id) {
    var r = trouver(id);
    if (!r) return ecranIntrouvable();
    var note = h("textarea", { rows: "3", placeholder: "Ex. : +2 min la prochaine fois", "aria-label": "Qu'est-ce qu'on change la prochaine fois ?" });
    note.value = ficheSi(r.id).note || "";
    function fin(reussie) {
      var f = fiche(r.id);
      f.note = note.value;
      if (reussie) { f.testee = true; f.testeeLe = new Date().toISOString().slice(0, 10); f.fav = true; }
      sauver();
      toast(reussie ? "Bravo ! Badge « testée » ajouté 🎉" : "Noté pour la prochaine fois");
      aller("#/recette/" + encodeURIComponent(r.id));
    }
    afficher(h("div", { class: "ecran" },
      h("div", { class: "tete" }, marque(), h("h1", null, "Alors, c'était réussi ?"), h("p", { class: "soustitre" }, r.nom)),
      h("div", { class: "corps" },
        h("p", { style: "margin:0" }, "Le badge « testée » n'est donné que si le plat était vraiment réussi. C'est ce qui rend vos recettes fiables."),
        h("label", { class: "etiquette" }, "Qu'est-ce qu'on change la prochaine fois ?"), note,
        h("p", { class: "note", style: "margin:0" }, "Rappel d'entretien : rince le joint et la soupape une fois l'appareil refroidi, comme l'indique la notice.")),
      h("div", { class: "pied" }, h("div", { class: "nav2" },
        h("button", { class: "btn clair", type: "button", onclick: function () { fin(false); } }, "Pas tout à fait"),
        h("button", { class: "btn", type: "button", onclick: function () { fin(true); } }, "Oui, réussie 🎉")))));
  }

  // ---------- Écran : liste de courses ----------

  function ajouterAuxCourses(r, p) {
    var l = carnet.courses.recettes, deja = false;
    l.forEach(function (x) { if (x.id === r.id) { x.p = p; deja = true; } });
    if (!deja) l.push({ id: r.id, p: p });
    sauver();
    toast(deja ? "Liste mise à jour : " + p + " pers. 🛒" : "Ajoutée aux courses pour " + p + " pers. 🛒");
  }

  function ecranCourses() {
    var choix = [];
    carnet.courses.recettes.forEach(function (x) { var r = trouver(x.id); if (r) choix.push({ recette: r, portions: x.p }); });
    var rayons = K.calculer(choix);
    var co = carnet.courses.coches;
    var champ = h("input", { type: "text", placeholder: "Ajouter un article (pain, lessive…)", "aria-label": "Ajouter un article", autocomplete: "off" });

    function cocher(cle) { co[cle] = !co[cle]; sauver(); ecranCourses(); }
    function article(cle, nom, qte, detail) {
      return h("label", { class: "article" + (co[cle] ? " fait" : "") },
        h("input", { type: "checkbox", checked: !!co[cle], onchange: function () { cocher(cle); } }),
        h("span", { class: "txt" }, h("b", null, nom), detail ? h("small", null, detail) : null),
        qte ? h("span", { class: "qte" }, qte) : null);
    }
    function partager() {
      var restants = rayons.map(function (r) { return { rayon: r.rayon, articles: r.articles.filter(function (a) { return !co[a.cle]; }) }; }).filter(function (r) { return r.articles.length; });
      var t = K.texte(restants, carnet.courses.extras.filter(function (e) { return !co["extra:" + e]; }));
      if (navigator.share) navigator.share({ title: "Liste de courses", text: t }).catch(function () {});
      else (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Liste copiée ✓ Colle-la dans WhatsApp ou un SMS"); })
        .catch(function () { window.prompt("Copie la liste :", t); });
    }
    var vide = !choix.length && !carnet.courses.extras.length;
    afficher(h("div", { class: "ecran avecnav" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(), h("a", { class: "rond", href: "#/reglages", "aria-label": "Réglages" }, icone("reglages"))),
        h("h1", null, "Liste de courses"),
        h("p", { class: "soustitre" }, choix.length ? "Pour " + pluriel(choix.length, "recette") + ", quantités calculées par Cooketmoi." : "Ajoute des recettes avec le bouton 🛒 de chaque recette.")),
      h("div", { class: "corps" },
        choix.length ? h("div", { class: "membres" }, choix.map(function (c) {
          return h("span", { class: "membre" }, h("a", { href: "#/recette/" + encodeURIComponent(c.recette.id) }, c.recette.nom + " · " + c.portions + " pers."),
            h("button", { type: "button", "aria-label": "Retirer " + c.recette.nom + " de la liste", onclick: function () {
              carnet.courses.recettes = carnet.courses.recettes.filter(function (x) { return x.id !== c.recette.id; }); sauver(); ecranCourses();
            } }, "✕"));
        })) : null,
        vide ? h("div", { class: "vide" }, h("p", { style: "margin:0 0 12px" }, "Ta liste est vide."), h("a", { class: "btn", href: "#/" }, "Choisir des recettes")) : null,
        rayons.map(function (r) {
          return h("section", { class: "carte rayon" }, h("h2", null, r.rayon),
            r.articles.slice().sort(function (a, b) { return (co[a.cle] ? 1 : 0) - (co[b.cle] ? 1 : 0); }).map(function (a) {
              return article(a.cle, a.nom, a.qte, a.recettes.length > 1 ? a.recettes.join(" + ") : "");
            }));
        }),
        carnet.courses.extras.length ? h("section", { class: "carte rayon" }, h("h2", null, "En plus"),
          carnet.courses.extras.map(function (e) {
            return h("div", { class: "ligne-extra" }, article("extra:" + e, e, "", ""),
              h("button", { type: "button", class: "x", "aria-label": "Supprimer " + e, onclick: function () {
                carnet.courses.extras = carnet.courses.extras.filter(function (x) { return x !== e; }); delete co["extra:" + e]; sauver(); ecranCourses();
              } }, "✕"));
          })) : null,
        h("form", { class: "ajout-ligne", onsubmit: function (e) {
          e.preventDefault(); var t = champ.value.trim(); if (!t) return;
          if (carnet.courses.extras.indexOf(t) < 0) carnet.courses.extras.push(t); sauver(); ecranCourses();
        } }, champ, h("button", { class: "btn petit", type: "submit" }, "Ajouter")),
        choix.length ? h("p", { class: "note", style: "margin:0" }, "L'eau n'est pas comptée. Les épices sans quantité sont à vérifier dans ton placard.") : null,
        !vide ? h("div", { class: "nav2", style: "margin-bottom:12px" },
          h("button", { class: "btn clair", type: "button", onclick: function () {
            if (!confirm("Vider toute la liste de courses ?")) return;
            carnet.courses = { recettes: [], coches: {}, extras: [] }; sauver(); ecranCourses();
          } }, "Vider"),
          h("button", { class: "btn", type: "button", onclick: partager }, "Partager")) : null),
      nav("#/courses")));
  }

  // ---------- Écran : convertir une recette normale en recette Cookeo ----------

  var conv = chargerBrouillon();
  function chargerBrouillon() {
    try { var b = JSON.parse(lire("cooketmoi.brouillon") || "null"); if (b && typeof b === "object") return b; } catch (e) { /* rien */ }
    return { texte: "", ecarts: {}, douteux: {} };
  }
  function sauverBrouillon() { ecrire("cooketmoi.brouillon", JSON.stringify(conv)); }
  function oublierBrouillon() { conv = { texte: "", ecarts: {}, douteux: {} }; sauverBrouillon(); }

  function ecranConvertir() {
    var zone = h("textarea", { rows: "10", placeholder: "Colle ici le texte de ta recette : le titre, les ingrédients et les étapes.", "aria-label": "Texte de la recette" });
    zone.value = conv.texte || "";
    // Les doutes de la photo restent attachés à leur ligne : une ligne modifiée par la famille perd son doute, les autres le gardent.
    zone.addEventListener("input", function () { conv.texte = zone.value; if (!zone.value.trim()) { conv.ecarts = {}; conv.douteux = {}; conv.photo = false; } sauverBrouillon(); });
    var etat = h("div", { class: "lecture", role: "status", "aria-live": "polite" });
    var photo = h("input", { type: "file", accept: "image/*", capture: "environment", style: "display:none", onchange: function () { lireImage(photo); } });
    var galerie = h("input", { type: "file", accept: "image/*", multiple: true, style: "display:none", onchange: function () { lireImage(galerie); } });
    var ajout = false; // true : la photo s'ajoute à la suite du texte déjà lu (recette sur plusieurs captures)

    function lireImage(input) {
      // Dans l'ordre où les captures ont été prises.
      var fs = Array.prototype.slice.call(input.files || []).sort(function (a, b) { return (a.lastModified || 0) - (b.lastModified || 0); });
      input.value = "";
      if (!fs.length) return;
      etat.textContent = "Préparation de la lecture…";
      etat.className = "lecture on";
      var aLaSuite = ajout && zone.value.trim();
      lirePhoto(fs, function (t) { etat.textContent = t; }).then(function (res) {
        if (!res.texte.trim()) { etat.textContent = "Aucun texte trouvé sur cette image. Essaie une capture plus nette, ou colle le texte."; return; }
        if (aLaSuite) {
          conv.texte = recoller(zone.value, res.texte);
          Object.keys(res.ecarts).forEach(function (k) { conv.ecarts[k] = res.ecarts[k]; });
          Object.keys(res.douteux).forEach(function (k) { conv.douteux[k] = res.douteux[k]; });
        } else { conv.texte = res.texte; conv.ecarts = res.ecarts; conv.douteux = res.douteux; }
        conv.photo = true; sauverBrouillon();
        ecranConvertir();
        var e2 = document.querySelector(".lecture");
        var n = Object.keys(conv.ecarts).length + Object.keys(conv.douteux).length;
        if (e2) { e2.className = "lecture on"; e2.textContent = (fs.length > 1 ? fs.length + " photos lues ✓ " : "Photo lue ✓ ") + (n ? n + " ligne" + (n > 1 ? "s" : "") + " à vérifier. " : "") + "La recette continue sur une autre capture ? Touche « Ajouter la suite ». Sinon, touche « Lire la recette »."; }
      }).catch(function () {
        etat.textContent = "La photo n'a pas pu être lue. Vérifie ta connexion pour la première utilisation, ou colle le texte.";
      });
    }

    function suivant() {
      if (!zone.value.trim()) { toast("Colle d'abord une recette ou prends-la en photo"); return; }
      conv.texte = zone.value;
      var id = V.idDe(conv.texte);
      var deja = carnet.mes.filter(function (r) { return r.id === id; })[0];
      if (deja) { toast("Déjà convertie : elle est dans ton carnet"); return aller("#/recette/" + encodeURIComponent(id)); }
      var L = V.lireTexte(conv.texte);
      conv.titre = L.titre; conv.portions = L.portions; conv.lignes = L.ingredients.map(function (b) { return { brut: b, poids: null }; });
      conv.etapes = L.etapes; conv.famille = null; conv.compare = false;
      sauverBrouillon();
      aller("#/convertir/verifier");
    }

    afficher(h("div", { class: "ecran avecnav" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(), h("a", { class: "rond", href: "#/reglages", "aria-label": "Réglages" }, icone("reglages"))),
        h("h1", null, "Convertir une recette"),
        h("p", { class: "soustitre" }, "Une recette normale devient une recette pour ton " + modeleChoisi().nom + ", vérifiée, avec sa liste de courses.")),
      h("div", { class: "corps" },
        h("div", { class: "nav2" },
          h("button", { class: "btn", type: "button", onclick: function () { ajout = false; photo.click(); } }, "📷 Photo"),
          h("button", { class: "btn second", type: "button", onclick: function () { ajout = false; galerie.click(); } }, "🖼️ Captures")),
        conv.photo && conv.texte ? h("button", { class: "btn clair", type: "button", onclick: function () { ajout = true; galerie.click(); } }, "➕ Ajouter la suite (autre capture ou photo)") : null,
        h("p", { class: "note", style: "margin:0" }, "Recette sur plusieurs captures ? Choisis-les toutes d'un coup, dans l'ordre, ou ajoute-les une par une."),
        photo, galerie, etat,
        h("p", { class: "note", style: "margin:0" }, "🔒 La photo est lue sur ton téléphone : elle n'est envoyée nulle part et n'est pas gardée."),
        h("label", { class: "etiquette" }, "Ou colle le texte de la recette"),
        zone,
        h("details", { class: "aide" }, h("summary", null, "J'ai un lien vers une recette"),
          h("p", null, "Ouvre la page, sélectionne le titre, les ingrédients et les étapes, copie, puis colle ici. Cooketmoi ne va pas chercher les sites lui-même : ta recette reste chez toi."),
          h("p", null, "Astuce : sur iPhone, une photo de recette dans l'appli Photos permet aussi de sélectionner le texte (appui long), puis « Copier ».")),
        h("details", { class: "aide" }, h("summary", null, "Quels plats sont pris en charge ?"),
          h("p", null, "Ceux dont le temps au Cookeo est recoupé dans au moins 2 sources fiables : mijotés de bœuf, de porc, d'agneau, de veau, de lapin, de poulet ou de dinde ; pâtes ; risottos ; soupes et veloutés."),
          h("p", null, "Les gâteaux, les poissons et les légumes seuls arriveront plus tard. Cooketmoi préfère refuser plutôt que deviner un temps."))),
      h("div", { class: "pied", style: "bottom:64px" }, h("button", { class: "btn", type: "button", onclick: suivant }, "Lire la recette")),
      nav("#/convertir")));
  }

  // Lignes lues avec les doutes de la photo (deux lectures en désaccord, chiffre peu net).
  function lignesLues() {
    return (conv.lignes || []).map(function (l) {
      var r = V.lireLigne(l.brut, l.poids);
      r.ignore = !!l.ignore || !!r.titrePartie;
      var genre = conv.famille && REFS.familles[conv.famille] ? REFS.familles[conv.famille].genre : null;
      if (r.eauSansQte && (genre === "pates" || genre === "risotto")) { r.doutes = []; r.demandePoids = false; r.ignore = true; r.eauCalculee = true; }
      var cle = V.nettoyer(l.brut);
      if (conv.ecarts && conv.ecarts[cle]) r.doutes.unshift("Les deux lectures de la photo ne sont pas d'accord.");
      else if (conv.douteux && conv.douteux[cle]) r.doutes.unshift("Chiffre peu net sur la photo : vérifie cette ligne.");
      return r;
    });
  }

  function ecranVerifier() {
    if (!conv.lignes) return aller("#/convertir");
    var lues = lignesLues();
    var actives = lues.filter(function (l) { return !l.ignore; });
    var cands = V.familles(conv.titre || "", actives);
    if (conv.famille && conv.famille !== "autre" && !REFS.familles[conv.famille]) conv.famille = null;
    // Choix fait d'office seulement s'il n'y a pas d'hésitation : un seul type, ou un plat de pâtes, de risotto ou une soupe.
    if (!conv.famille && cands.length && (cands.length === 1 || /^(pates|risotto|soupe)$/.test(cands[0].cle) ||
        cands[0].parTitre && !cands.slice(1).some(function (c) { return c.parTitre; }))) conv.famille = cands[0].cle;
    var nbDoutes = actives.reduce(function (s, l) { return s + (l.doutes.length ? 1 : 0); }, 0);
    var manque = [], cibles = [];
    if (!conv.titre || !conv.titre.trim()) { manque.push("le nom du plat"); cibles.push("v-nom"); }
    if (!conv.portions) { manque.push("le nombre de personnes"); cibles.push("v-pers"); }
    if (!actives.length) { manque.push("les ingrédients"); cibles.push("v-ing"); }
    if (!conv.famille) { manque.push("le type de plat"); cibles.push("v-fam"); }
    function montrer(id) { var e = document.getElementById(id); if (e) { e.scrollIntoView({ behavior: "smooth", block: "center" }); e.classList.add("clignote"); setTimeout(function () { e.classList.remove("clignote"); }, 1600); } }
    var doitComparer = !!conv.photo; // la double vérification sert à contrôler la lecture d'une photo
    var bloque = nbDoutes || manque.length || conv.famille === "autre" || (doitComparer && !conv.compare);

    function maj(fn) { fn(); sauverBrouillon(); ecranVerifier(); }

    var titre = h("input", { type: "text", value: conv.titre || "", "aria-label": "Nom du plat", placeholder: "Nom du plat" });
    titre.addEventListener("change", function () { maj(function () { conv.titre = titre.value.trim(); }); });

    var lignes = lues.map(function (l, k) {
      var champ = h("input", { type: "text", value: l.brut, "aria-label": "Ingrédient " + (k + 1) });
      champ.addEventListener("change", function () { maj(function () {
        var avant = V.nettoyer(conv.lignes[k].brut);
        conv.lignes[k].brut = champ.value; conv.lignes[k].poids = null;
        if (conv.ecarts) delete conv.ecarts[avant];
        if (conv.douteux) delete conv.douteux[avant];
      }); });
      var cle = V.nettoyer(conv.lignes[k].brut);
      var autre = conv.ecarts && conv.ecarts[cle];
      var ok = !l.doutes.length;
      var lu = l.qte === null ? (l.type === "epice" || l.type === "assaisonnement" ? "selon le goût" : "")
        : (String(Math.round(l.qte * 100) / 100).replace(".", ",") + " " + (l.unite === "pièce" ? "×" : l.unite));
      var poids = null;
      var enCl = l.type === "liquide" || l.eauSansQte || /^(verre|brique|tasse|bol)$/.test(l.unite);
      var choixRapides = { "boîte": [["400 g", 400], ["800 g", 800]], brique: [["20 cl", 200], ["50 cl", 500], ["1 L", 1000]],
        pot: [["125 g", 125], ["200 g", 200], ["500 g", 500]], verre: [["10 cl", 100], ["15 cl", 150], ["20 cl", 200]] }[l.unite] ||
        (l.tailles ? [["Petit (" + l.tailles[0] + " g)", l.tailles[0]], ["Moyen (" + l.tailles[1] + " g)", l.tailles[1]], ["Gros (" + l.tailles[2] + " g)", l.tailles[2]]] : null);
      if (l.demandePoids || conv.lignes[k].poids) {
        var vu = conv.lignes[k].poids ? (enCl ? conv.lignes[k].poids / 10 : conv.lignes[k].poids) : "";
        poids = h("input", { type: "number", inputmode: "decimal", min: "1", max: "5000", step: "any", value: vu, "aria-label": (enCl ? "Quantité en cl pour " : "Poids en grammes pour ") + l.nom, placeholder: enCl ? "cl" : "g" });
        poids.addEventListener("change", function () { maj(function () { var v = parseFloat(String(poids.value).replace(",", ".")); conv.lignes[k].poids = v > 0 ? (enCl ? v * 10 : v) : null; }); });
      }
      if (conv.lignes[k].poids && l.demandePoids === false && l.doutes.length === 0) { /* poids saisi : doute levé */ }
      return h("div", { class: "ligne-ing" + (l.ignore ? " ignoree" : ok ? " ok" : " ko") },
        h("div", { class: "rangee" }, champ,
          h("button", { type: "button", class: "x", "aria-label": l.ignore ? "Remettre cette ligne" : "Ce n'est pas un ingrédient", title: l.ignore ? "Remettre" : "Pas un ingrédient",
            onclick: function () { maj(function () { conv.lignes[k].ignore = !conv.lignes[k].ignore; }); } }, l.ignore ? "↺" : "✕")),
        l.ignore ? h("small", null, l.titrePartie ? "Titre de partie : ignoré" : l.eauCalculee ? "Eau : Cooketmoi calcule la bonne quantité" : "Ignorée (pas un ingrédient)") :
        ok ? h("small", null, "✓ Lu : " + [l.saisi && l.qte === null ? "" : lu, l.nom].filter(Boolean).join(" ") + (l.saisi ? " · " + l.saisi : "") + (l.estime ? " · " + l.estime : "") + (l.quand === "fin" ? " · après la pression" : ""))
           : h("div", { class: "doutes" }, l.doutes.map(function (d) { return h("div", null, "⚠ " + d); }),
               autre ? h("div", { class: "choix2" },
                 h("button", { type: "button", class: "btn petit clair", onclick: function () { maj(function () { delete conv.ecarts[cle]; }); } }, "« " + conv.lignes[k].brut + " »"),
                 h("button", { type: "button", class: "btn petit clair", onclick: function () { maj(function () { delete conv.ecarts[cle]; conv.lignes[k].brut = autre; }); } }, "« " + autre + " »")) : null,
               conv.douteux && conv.douteux[cle] && !autre ? h("button", { type: "button", class: "btn petit clair", onclick: function () { maj(function () { delete conv.douteux[cle]; }); } }, "C'est correct") : null,
               poids ? h("div", { class: "rangee" }, h("span", { class: "etiquette" }, enCl ? "Quantité (cl) :" : "Poids (g) :"), poids) : null,
               poids && choixRapides ? h("div", { class: "rapides" }, choixRapides.map(function (c) {
                 return h("button", { type: "button", class: "btn petit clair", onclick: function () { maj(function () { conv.lignes[k].poids = c[1] * Math.max(1, l.qte || 1); }); } }, (l.qte > 1 ? l.qte + " × " : "") + c[0]);
               })) : null));
    });

    var listeFam = cands.length ? cands : [];
    var toutesFam = Object.keys(REFS.familles).map(function (c) { var d = REFS.familles[c]; return { cle: c, min: d.min, label: d.label, plage: d.plage, genre: d.genre }; });
    var GROUPES = [["Viandes en sauce", /^(mijote|hache)$/], ["Pâtes, riz, lentilles", /^(pates|risotto|riz|lentilles)$/], ["Poisson", /^(poisson|saumon)/],
      ["Soupes et légumes", /^(soupe|vapeur|puree|legumes|legumes_sauce)$/], ["Desserts", /^(compote|gateau|ramequins)$/]];
    function groupe(f) { var g = GROUPES.filter(function (x) { return x[1].test(f.cle); })[0] || GROUPES.filter(function (x) { return x[1].test(f.genre); })[0]; return g ? g[0] : "Autres"; }
    function radio(f) {
      return h("label", { class: "choix" },
        h("input", { type: "radio", name: "famille", checked: conv.famille === f.cle, onchange: function () { maj(function () { conv.famille = f.cle; }); } }),
        h("div", { class: "txt" }, h("div", { class: "nom" }, f.cle === "autre" ? "Autre chose" : f.label.charAt(0).toUpperCase() + f.label.slice(1)),
          h("div", { class: "info" }, f.cle === "autre" ? "Pas encore pris en charge" : f.min + " min " + (/vapeur|puree/.test(f.genre || (REFS.familles[f.cle] || {}).genre) ? "à la vapeur" : "sous pression") + " (sources : " + f.plage + ")")));
    }
    var proches = conv.famille === "autre" ? RECETTES.filter(function (r) {
      var mots = V.sa(conv.titre || "").split(/[^a-z]+/).filter(function (w) { return w.length > 3; });
      return mots.some(function (w) { return V.sa(r.nom).indexOf(w) >= 0; });
    }).slice(0, 5) : [];

    afficher(h("div", { class: "ecran" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, h("a", { class: "rond", href: "#/convertir", "aria-label": "Retour" }, icone("retour")), h("span", { class: "etape-num" }, "Vérification")),
        h("h1", null, "Vérifie la lecture"),
        h("p", { class: "soustitre" }, "Rien n'est deviné : chaque doute doit être corrigé avant de convertir.")),
      h("div", { class: "corps" },
        h("section", { class: "carte", id: "v-nom" }, h("label", { class: "etiquette" }, "Nom du plat"), titre),
        h("section", { class: "carte" + (conv.portions ? "" : " a-remplir"), id: "v-pers" },
          h("div", { class: "etiquette" }, conv.portions ? "Recette prévue pour" : "⚠ Pour combien de personnes est cette recette ?"),
          h("div", { class: "pas", role: "group", "aria-label": "Nombre de personnes de la recette d'origine" },
            h("button", { type: "button", "aria-label": "Une personne de moins", onclick: function () { maj(function () { conv.portions = Math.max(1, (conv.portions || 2) - 1); }); } }, "−"),
            h("b", null, conv.portions ? conv.portions + " pers." : "?"),
            h("button", { type: "button", "aria-label": "Une personne de plus", onclick: function () { maj(function () { conv.portions = Math.min(12, (conv.portions || 0) + 1); }); } }, "+")),
          !conv.portions ? [h("div", { class: "doutes" }, "La recette ne le dit pas. Regarde la recette d'origine (« pour 4 », « 6 parts »…), sinon choisis le nombre de personnes qu'elle nourrit d'habitude."),
            h("div", { class: "rapides" }, [2, 4, 6, 8].map(function (n) { return h("button", { type: "button", class: "btn petit clair", onclick: function () { maj(function () { conv.portions = n; }); } }, n + " pers."); }))] : null),
        h("section", { class: "carte", id: "v-ing" }, h("h2", null, "Ingrédients (" + actives.length + ")"),
          nbDoutes ? h("p", { class: "alerte-txt" }, pluriel(nbDoutes, "ligne") + " à corriger") : actives.length ? h("p", { class: "ok-txt" }, "Toutes les lignes sont comprises ✓") : null,
          lignes,
          h("button", { type: "button", class: "lien", style: "color:var(--rouge)", onclick: function () { maj(function () { conv.lignes.push({ brut: "", poids: null }); }); } }, "+ Ajouter un ingrédient oublié")),
        h("section", { class: "carte", id: "v-fam" }, h("h2", null, "Type de plat"),
          h("p", { class: "note", style: "margin:0 0 8px" }, "Le temps de cuisson vient de ce choix : il est recoupé dans au moins 2 recettes Cookeo fiables."),
          listeFam.map(radio),
          h("details", { class: "aide", open: !cands.length || null }, h("summary", null, cands.length ? "Ce n'est pas ça ?" : "Choisis le type de plat"),
            GROUPES.map(function (g) {
              var fs = toutesFam.filter(function (f) { return groupe(f) === g[0] && !listeFam.some(function (x) { return x.cle === f.cle; }); });
              return fs.length ? [h("div", { class: "etiquette", style: "margin:12px 0 4px" }, g[0]), fs.map(radio)] : null;
            }), h("div", { class: "etiquette", style: "margin:12px 0 4px" }, "Rien ne correspond"), radio({ cle: "autre" })),
          conv.famille === "autre" ? h("div", { class: "ctrl ko" }, h("h2", null, "Pas encore pris en charge"),
            h("p", { style: "margin:0" }, "Pour ce plat, Cooketmoi n'a pas encore trouvé de temps Cookeo confirmé par 2 sources fiables. Il préfère ne pas deviner : un mauvais temps, c'est un plat raté ou brûlé."),
            h("p", { style: "margin:8px 0 0" }, "Ce que tu peux faire :"),
            h("ul", { style: "margin:4px 0 0;padding-left:20px" },
              h("li", null, "Regarde la liste « Ce n'est pas ça ? » juste au-dessus : ton plat ressemble peut-être à l'un d'eux (un sauté de porc → l'échine de porc, un poulet basquaise → les cuisses de poulet…)."),
              h("li", null, "Cherche un plat proche dans les recettes de Cooketmoi (onglet Recettes)."),
              h("li", null, "Garde ta recette au four ou à la casserole pour cette fois.")),
            proches.length ? [h("p", { style: "margin:8px 0 0" }, "Recettes proches dans la bibliothèque :"), proches.map(function (r) { return h("a", { class: "lien", href: "#/recette/" + encodeURIComponent(r.id) }, r.nom); })] : null) : null),
        conv.etapes && conv.etapes.length ? h("details", { class: "aide" }, h("summary", null, "Étapes de la recette d'origine (" + conv.etapes.length + ")"),
          h("ol", null, conv.etapes.map(function (e) { return h("li", null, e); })),
          h("p", { class: "note" }, "Cooketmoi réécrit les étapes pour le Cookeo. Celles-ci restent visibles dans la recette, pour comparer.")) : null,
        !doitComparer ? null : h("label", { class: "choix" },
          h("input", { type: "checkbox", checked: !!conv.compare, onchange: function () { maj(function () { conv.compare = !conv.compare; }); } }),
          h("div", { class: "txt" }, h("div", { class: "nom" }, "J'ai comparé chaque ligne avec la photo"), h("div", { class: "info" }, "Obligatoire après une photo : la lecture peut se tromper."))),
        manque.length ? h("p", { class: "alerte-txt", style: "margin:0" }, "Il manque : ", manque.map(function (m, i) {
          return [i ? ", " : "", h("button", { type: "button", class: "lien", style: "color:inherit;font:inherit;text-decoration:underline;padding:0", onclick: function () { montrer(cibles[i]); } }, m)];
        }), " (touche pour y aller).") : null),
      h("div", { class: "pied" },
        h("button", { class: "btn", type: "button", "aria-disabled": bloque ? "true" : null, onclick: function () {
          if (bloque) {
            toast(nbDoutes ? "Corrige d'abord les lignes en rouge" : manque.length ? "Il manque : " + manque[0] : conv.famille === "autre" ? "Ce plat n'est pas encore pris en charge" : "Coche « J'ai comparé chaque ligne avec la photo »");
            var ko = document.querySelector(".ligne-ing.ko");
            if (nbDoutes && ko) { ko.scrollIntoView({ behavior: "smooth", block: "center" }); } else if (cibles.length) montrer(cibles[0]);
            return;
          }
          var r = V.construire({ titre: conv.titre.trim(), portions: conv.portions, ingredients: actives, etapes: conv.etapes || [], texte: conv.texte }, conv.famille);
          carnet.mes = carnet.mes.filter(function (x) { return x.id !== r.id; });
          carnet.mes.unshift(r);
          fiche(r.id).fav = true;
          sauver(); oublierBrouillon();
          toast("Convertie et gardée dans le carnet ✓");
          aller("#/recette/" + encodeURIComponent(r.id));
        } }, "Convertir pour mon Cookeo"))));
  }

  // ---------- Lecture d'une photo, sur le téléphone (Tesseract, sans internet après la 1re fois) ----------

  function chargerScript(src) {
    return new Promise(function (ok, ko) {
      if (window.Tesseract) return ok();
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    });
  }

  function imageVersCanvas(fichier) {
    return new Promise(function (ok, ko) {
      var url = URL.createObjectURL(fichier), img = new Image();
      img.onload = function () {
        // Largeur réglée entre 1200 et 1800 px : une petite capture est agrandie, une grande réduite ; la hauteur suit.
        var k = img.width < 1200 ? Math.min(2, 1200 / img.width) : Math.min(1, 1800 / img.width);
        if (img.height * k > 30000) k = 30000 / img.height;
        var c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); ok(c);
      };
      img.onerror = function () { URL.revokeObjectURL(url); ko(new Error("image")); };
      img.src = url;
    });
  }

  // Deuxième version de l'image, en noir et blanc contrasté (seuil d'Otsu), pour une lecture indépendante.
  function noirEtBlanc(src) {
    var c = document.createElement("canvas"); c.width = src.width; c.height = src.height;
    var x = c.getContext("2d"); x.drawImage(src, 0, 0);
    var d = x.getImageData(0, 0, c.width, c.height), p = d.data, hist = new Array(256).fill(0), n = p.length / 4;
    for (var i = 0; i < p.length; i += 4) { var g = Math.round(0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]); p[i] = g; hist[g]++; }
    var somme = 0; for (var t = 0; t < 256; t++) somme += t * hist[t];
    var sB = 0, wB = 0, max = 0, seuil = 128;
    for (t = 0; t < 256; t++) {
      wB += hist[t]; if (!wB) continue; var wF = n - wB; if (!wF) break;
      sB += t * hist[t]; var mB = sB / wB, mF = (somme - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF);
      if (v > max) { max = v; seuil = t; }
    }
    for (i = 0; i < p.length; i += 4) { var b = p[i] > seuil ? 255 : 0; p[i] = p[i + 1] = p[i + 2] = b; }
    x.putImageData(d, 0, 0);
    return c;
  }

  function lignesOCR(data) {
    var res = [];
    (data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (pa) { (pa.lines || []).forEach(function (l) {
      res.push({ texte: l.text.replace(/\s+$/, ""), mots: (l.words || []).map(function (w) {
        var b = w.bbox || {};
        return { t: w.text, c: w.confidence, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1 };
      }) });
    }); }); });
    res = V.grille(res); // ingrédients rangés en grille ou alignés à droite : recollés case par case
    if (!res.length && data.text) data.text.split("\n").forEach(function (t) { if (t.trim()) res.push({ texte: t, mots: [] }); });
    return res;
  }

  function ressemblance(a, b) {
    function paires(s) { s = V.sa(s).replace(/\s+/g, ""); var r = {}; for (var i = 0; i < s.length - 1; i++) { var k = s.substr(i, 2); r[k] = (r[k] || 0) + 1; } return r; }
    var A = paires(a), B = paires(b), na = 0, nb = 0, inter = 0;
    Object.keys(A).forEach(function (k) { na += A[k]; if (B[k]) inter += Math.min(A[k], B[k]); });
    Object.keys(B).forEach(function (k) { nb += B[k]; });
    return na + nb ? 2 * inter / (na + nb) : 0;
  }

  function chiffres(s) { return (s.match(/[\d½¼¾]+/g) || []).join(" "); }

  // Découpe une image très haute (capture d'écran « défilante ») en bandes, coupées sur une ligne vide,
  // pour que le texte garde une taille lisible.
  function bandes(c) {
    var H = 1800, res = [], y = 0, x = c.getContext("2d");
    while (y < c.height) {
      var fin = Math.min(c.height, y + H);
      if (fin < c.height) {
        var zone = x.getImageData(0, fin - 250, c.width, 250).data, meilleur = fin, mini = Infinity;
        for (var r = 0; r < 250; r++) {
          var s1 = 0, s2 = 0, n = 0;
          for (var cx = 0; cx < c.width; cx += 3) { var i = (r * c.width + cx) * 4, g = zone[i] + zone[i + 1] + zone[i + 2]; s1 += g; s2 += g * g; n++; }
          var v = s2 / n - (s1 / n) * (s1 / n);
          if (v <= mini) { mini = v; meilleur = fin - 250 + r; }
        }
        fin = meilleur;
      }
      var b = document.createElement("canvas"); b.width = c.width; b.height = fin - y;
      b.getContext("2d").drawImage(c, 0, y, c.width, fin - y, 0, 0, c.width, fin - y);
      res.push(b); y = fin;
    }
    return res;
  }

  /* Lit une ou plusieurs photos (dans l'ordre), deux fois chacune : image d'origine et noir et blanc. */
  function lirePhoto(fichiers, progres) {
    if (!fichiers.length) fichiers = [fichiers];
    var base = new URL("ocr/", location.href).href;
    var etape = "", worker, toutes = [], ecarts = {}, douteux = {}, parImage = [];
    progres("Chargement de l'outil de lecture… (la première fois seulement, environ 5 Mo)");
    function lireBande(c) {
      var A;
      etape = "première lecture";
      return worker.recognize(c, {}, { blocks: true, text: true }).then(function (r) {
        A = lignesOCR(r.data); etape = "deuxième lecture";
        return worker.recognize(noirEtBlanc(c), {}, { blocks: true, text: true });
      }).then(function (r) {
        var B = lignesOCR(r.data);
        A.forEach(function (l) {
          var cle = V.nettoyer(l.texte);
          toutes.push(l.texte);
          if (!cle || !/\d|[½¼¾]/.test(l.texte + " ")) {
            if (cle && l.mots.some(function (w) { return w.c < 60; }) && /^(un|une|deux|trois)\b/i.test(cle)) douteux[cle] = 1;
            return;
          }
          var meilleur = null, m = 0;
          B.forEach(function (b) { var s = ressemblance(l.texte, b.texte); if (s > m) { m = s; meilleur = b; } });
          if (meilleur && m >= 0.5 && chiffres(meilleur.texte) !== chiffres(l.texte)) ecarts[cle] = V.nettoyer(meilleur.texte);
          else if (l.mots.some(function (w) { return /\d/.test(w.t) && w.c < 75; })) douteux[cle] = 1;
        });
        c.width = c.height = 0; // l'image n'est pas gardée
      });
    }
    return chargerScript(base + "tesseract.min.js").then(function () {
      return window.Tesseract.createWorker("fra", 1, {
        workerPath: base + "worker.min.js", corePath: base + "tesseract-core-lstm.wasm.js", langPath: base.replace(/\/$/, ""), gzip: true,
        logger: function (m) { if (m.status === "recognizing text") progres("Lecture" + (fichiers.length > 1 ? " de la photo " + (num + 1) + " sur " + fichiers.length : " de la photo") + " (" + etape + ")… " + Math.round(m.progress * 100) + " %"); }
      });
    }).then(function (w) {
      worker = w;
      var suite = Promise.resolve();
      Array.prototype.forEach.call(fichiers, function (f, i) {
        suite = suite.then(function () { num = i; return imageVersCanvas(f); }).then(function (c) {
          var bs = bandes(c), s2 = Promise.resolve();
          bs.forEach(function (b) { s2 = s2.then(function () { return lireBande(b); }); });
          return s2.then(function () { c.width = c.height = 0; parImage.push(toutes.join("\n")); toutes = []; });
        });
      });
      return suite;
    }).then(function () {
      worker.terminate();
      return { texte: parImage.reduce(function (a, b) { return a ? recoller(a, b) : b; }, ""), ecarts: ecarts, douteux: douteux };
    }).catch(function (e) { if (worker) worker.terminate(); throw e; });
  }
  var num = 0;

  // Deux captures qui se chevauchent : les lignes répétées en bas de l'une et en haut de l'autre ne sont gardées qu'une fois.
  function recoller(a, b) {
    var A = String(a).replace(/\s+$/, "").split("\n"), B = String(b).split("\n");
    var n = V.nettoyer;
    for (var k = Math.min(25, A.length, B.length); k > 0; k--) {
      var ok = true;
      for (var j = 0; j < k; j++) if (n(A[A.length - k + j]) !== n(B[j])) { ok = false; break; }
      if (ok) return A.concat(B.slice(k)).join("\n");
    }
    return A.concat(B).join("\n");
  }

  // ---------- Sauvegarde du carnet ----------

  function exporterCarnet() {
    var donnees = JSON.stringify({ appli: "Cooketmoi", version: 1, date: new Date().toISOString(), modele: lire("cooketmoi.modele"), carnet: carnet }, null, 1);
    var nom = "cooketmoi-sauvegarde-" + new Date().toISOString().slice(0, 10) + ".json";
    var fichier = new Blob([donnees], { type: "application/json" });
    if (navigator.canShare && window.File && navigator.canShare({ files: [new File([fichier], nom)] })) {
      navigator.share({ files: [new File([fichier], nom, { type: "application/json" })], title: "Sauvegarde Cooketmoi" }).catch(function () {});
      return;
    }
    var a = h("a", { href: URL.createObjectURL(fichier), download: nom });
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast("Sauvegarde téléchargée ✓");
  }

  function importerCarnet(input) {
    var f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    f.text().then(function (t) {
      var d = JSON.parse(t);
      if (!d || d.appli !== "Cooketmoi" || !d.carnet) throw new Error("format");
      if (!confirm("Remplacer le carnet de ce téléphone par la sauvegarde du " + String(d.date || "").slice(0, 10) + " ?")) return;
      ecrire("cooketmoi.carnet", JSON.stringify(d.carnet));
      carnet = chargerCarnet();
      toast("Carnet restauré ✓");
      router();
    }).catch(function () { toast("Ce fichier n'est pas une sauvegarde Cooketmoi"); });
  }

  // ---------- Navigation ----------

  function trouver(id) {
    var l = toutes();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }

  function ecranIntrouvable() {
    afficher(h("div", { class: "ecran" }, h("div", { class: "tete" }, marque(), h("h1", null, "Recette introuvable")),
      h("div", { class: "corps" }, h("a", { class: "btn", href: "#/" }, "Retour aux recettes"))));
  }

  function router() {
    if (!RECETTES.length) return;
    var morceaux = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    if (!modeleChoisi() || morceaux[0] === "modele") return ecranModele();
    if (morceaux[0] === "recette") return ecranRecette(morceaux[1]);
    if (morceaux[0] === "cuisine") return ecranCuisine(morceaux[1], parseInt(morceaux[2] || "0", 10));
    if (morceaux[0] === "reglages") return ecranReglages();
    if (morceaux[0] === "carnet") return ecranCarnet();
    if (morceaux[0] === "courses") return ecranCourses();
    if (morceaux[0] === "convertir") return morceaux[1] === "verifier" ? ecranVerifier() : ecranConvertir();
    if (morceaux[0] === "reussi") return ecranReussi(morceaux[1]);
    ecranAccueil();
  }

  window.addEventListener("hashchange", router);

  fetch("recettes.json")
    .then(function (rep) { if (!rep.ok) throw new Error(rep.status); return rep.json(); })
    .then(function (data) { RECETTES = data; router(); })
    .catch(function () {
      racine.replaceChildren(h("div", { class: "ecran" }, h("div", { class: "tete" }, marque(), h("h1", null, "Impossible de charger les recettes")),
        h("div", { class: "corps" }, h("p", null, "Vérifie ta connexion pour la première ouverture, puis recharge la page. Ensuite, l'appli marche sans internet."))));
    });

  // ---------- Mises à jour (même fonctionnement que les autres applis) ----------

  // Version de l'appli : à changer à chaque mise à jour, avec la même valeur dans version.json.
  var APPV = "2026-12-13.1";
  var SWR = null;
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js?v=" + APPV).then(function (r) { SWR = r; }).catch(function () { /* hors ligne indisponible */ });
  }

  var tt;
  function toast(m) {
    var e = document.getElementById("toast");
    e.textContent = m; e.classList.add("on");
    clearTimeout(tt); tt = setTimeout(function () { e.classList.remove("on"); }, 2400);
  }

  function occupe() {
    var actif = (document.activeElement || {}).tagName;
    return !!minuteur || /^#\/(cuisine|convertir|reussi)/.test(location.hash) || actif === "INPUT" || actif === "TEXTAREA" ||
      document.getElementById("ins").classList.contains("on");
  }

  // Nouvelle version publiée ? Mise à jour automatique, sauf en pleine cuisson ; sinon le bandeau s'affiche.
  function chkV(manuel) {
    if (SWR) SWR.update().catch(function () {});
    fetch("version.json?" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.v || j.v === APPV) { if (manuel) toast("Cooketmoi est à jour ✓"); return; }
      var essaye = lire("cooketmoi.auto") || "";
      if (essaye !== j.v && !occupe()) {
        ecrire("cooketmoi.auto", j.v); // une seule tentative par version, pour ne jamais boucler
        (SWR ? SWR.update().catch(function () {}) : Promise.resolve()).then(function () { location.reload(); });
        return;
      }
      document.getElementById("updn").textContent = j.notes || "";
      document.getElementById("upd").classList.add("on");
    }).catch(function () { if (manuel) toast("Pas de connexion"); });
  }

  document.getElementById("updbtn").addEventListener("click", function () {
    (SWR ? SWR.update().catch(function () {}) : Promise.resolve()).then(function () { location.reload(); });
  });
  (function () {
    var ancienne = lire("cooketmoi.v");
    ecrire("cooketmoi.v", APPV);
    if (ancienne && ancienne !== APPV) setTimeout(function () { toast("Cooketmoi a été mise à jour ✨"); }, 600);
  })();
  chkV();
  setInterval(chkV, 30 * 60000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) chkV(); });

  // ---------- Installation sur l'écran d'accueil ----------

  var UA = navigator.userAgent;
  var dp = null; // invitation d'installation de Chrome
  var estIOS = /iphone|ipad|ipod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var estAndroid = /Android/i.test(UA);
  function dansUneAppli() { return /; wv\)|FBAN|FBAV|FB_IAB|Messenger|Instagram|WhatsApp|Snapchat|musical_ly|TikTok|Line\/|GSA\/|LinkedInApp|Twitter/.test(UA); }
  function nomAppli() { return /WhatsApp/.test(UA) ? "WhatsApp" : /Messenger|FBAN|FBAV|FB_IAB/.test(UA) ? "Messenger / Facebook" : /Instagram/.test(UA) ? "Instagram" : /Snapchat/.test(UA) ? "Snapchat" : "une autre application"; }
  function iosAutre() { return estIOS && /CriOS|FxiOS|EdgiOS|OPiOS/.test(UA); }
  function installee() { return matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches || navigator.standalone === true; }
  function adresse() { return location.origin + location.pathname; }

  function copierLien() {
    var u = adresse();
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast("Lien copié ✓"); })
      .catch(function () { window.prompt("Copie ce lien :", u); });
  }
  function ouvrirSafari() { location.href = "x-safari-" + adresse(); setTimeout(function () { toast("Si rien ne s'ouvre : suis les étapes ci-dessous"); }, 1500); }
  function ouvrirChrome() {
    var u = adresse();
    location.href = "intent://" + u.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(u) + ";end";
  }
  function etape(n, enfants) { return h("div", { class: "st" }, h("span", { class: "num" }, String(n)), h("div", null, enfants)); }

  function contenuInstallation() {
    if (dansUneAppli() && estIOS) return [h("h2", null, "Encore une petite étape"),
      h("p", null, "Le lien s'est ouvert dans ", h("b", null, nomAppli()), ". Pour installer Cooketmoi, il faut l'ouvrir dans ", h("b", null, "Safari"), "."),
      h("button", { class: "btn", type: "button", onclick: ouvrirSafari }, "Ouvrir dans Safari"),
      etape(1, ["Touche ", h("b", null, "⋯"), " ou le bouton Partager"]), etape(2, ["Choisis ", h("b", null, "« Ouvrir dans Safari »")]),
      h("button", { class: "btn clair", type: "button", onclick: copierLien }, "Copier le lien")];
    if (dansUneAppli() && estAndroid) return [h("h2", null, "Encore une petite étape"),
      h("p", null, "Le lien s'est ouvert dans ", h("b", null, nomAppli()), ". Pour installer Cooketmoi, il faut l'ouvrir dans ", h("b", null, "Chrome"), "."),
      h("button", { class: "btn", type: "button", onclick: ouvrirChrome }, "Ouvrir dans Chrome"),
      etape(1, ["Sinon : touche ", h("b", null, "⋮"), " en haut à droite"]), etape(2, ["Choisis ", h("b", null, "« Ouvrir dans Chrome »")])];
    if (dp) return [h("h2", null, "Installe Cooketmoi"),
      h("p", null, "Elle sera sur ton écran d'accueil, comme une vraie application, et marchera même sans internet."),
      h("button", { class: "btn", type: "button", onclick: installer }, "Installer")];
    if (estIOS) return [h("h2", null, "Installe Cooketmoi"),
      h("p", null, "3 petites étapes et elle sera sur ton écran d'accueil, comme une vraie application :"),
      etape(1, iosAutre() ? ["Touche le bouton ", h("b", null, "Partager"), " dans la barre d'adresse"] : ["Touche le bouton ", h("b", null, "Partager"), " en bas de l'écran"]),
      etape(2, ["Fais défiler et touche ", h("b", null, "« Sur l'écran d'accueil »")]),
      etape(3, ["Touche ", h("b", null, "« Ajouter »"), " en haut à droite"])];
    if (estAndroid) return [h("h2", null, "Installe Cooketmoi"),
      etape(1, ["Touche ", h("b", null, "⋮"), " en haut à droite de Chrome"]),
      etape(2, ["Choisis ", h("b", null, "« Installer l'application »"), " ou ", h("b", null, "« Ajouter à l'écran d'accueil »")]),
      h("button", { class: "btn clair", type: "button", onclick: ouvrirChrome }, "Pas dans le menu ? Ouvrir dans Chrome")];
    return [h("h2", null, "Cooketmoi"), h("p", null, "Ouvre ce lien sur ton téléphone pour installer Cooketmoi."),
      h("button", { class: "btn clair", type: "button", onclick: copierLien }, "Copier le lien")];
  }

  function montrerInstallation(force) {
    if (installee()) return;
    if (!force && Date.now() - (+lire("cooketmoi.ins") || 0) < 864e5) return;
    var c = document.getElementById("insc");
    c.replaceChildren.apply(c, contenuInstallation());
    document.getElementById("ins").classList.add("on");
  }
  function cacherInstallation() { document.getElementById("ins").classList.remove("on"); }
  document.getElementById("insplustard").addEventListener("click", function () { ecrire("cooketmoi.ins", String(Date.now())); cacherInstallation(); });

  function installer() {
    if (!dp) return;
    dp.prompt();
    dp.userChoice.then(function (c) { if (c && c.outcome === "accepted") cacherInstallation(); })
      .finally(function () { dp = null; router(); });
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); dp = e;
    if (document.getElementById("ins").classList.contains("on")) montrerInstallation(true);
  });
  window.addEventListener("appinstalled", function () { dp = null; cacherInstallation(); toast("Cooketmoi est installée 🎉"); router(); });

  function bandeauInstallation() {
    if (installee() || lire("cooketmoi.sansbandeau")) return null;
    return h("div", { class: "bandeau", role: "button", tabindex: "0", onclick: function () { montrerInstallation(true); },
        onkeydown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); montrerInstallation(true); } } },
      h("div", { style: "flex:1" }, h("b", null, "Installe Cooketmoi"), h("small", null, "Sur ton écran d'accueil, même sans internet")),
      h("button", { class: "x", type: "button", "aria-label": "Ne plus afficher", onclick: function (e) { e.stopPropagation(); ecrire("cooketmoi.sansbandeau", "1"); router(); } }, "✕"));
  }

  // ---------- Écran : réglages ----------

  function ecranReglages() {
    var m = modeleChoisi();
    afficher(h("div", { class: "ecran" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, h("a", { class: "rond", href: "#/", "aria-label": "Retour aux recettes" }, icone("retour")), marque()),
        h("h1", null, "Réglages")),
      h("div", { class: "corps" },
        h("section", { class: "carte reglage" }, h("h2", { style: "margin:0" }, "Mon Cookeo"),
          h("p", { class: "note", style: "margin:0" }, m.nom + " · " + String(m.utile).replace(".", ",") + " L utiles"),
          h("a", { class: "btn clair", href: "#/modele" }, "Changer de modèle")),
        h("section", { class: "carte reglage" }, h("h2", { style: "margin:0" }, "Sauvegarde du carnet"),
          h("p", { class: "note", style: "margin:0" }, "Le carnet (recettes converties, notes, votes, courses) est gardé sur ce téléphone. Fais une sauvegarde de temps en temps, ou pour le copier sur un autre téléphone."),
          h("button", { class: "btn clair", type: "button", onclick: exporterCarnet }, "Enregistrer une sauvegarde"),
          h("button", { class: "btn clair", type: "button", onclick: function () { document.getElementById("restaurer").click(); } }, "Restaurer une sauvegarde"),
          h("input", { id: "restaurer", type: "file", accept: "application/json,.json", style: "display:none", onchange: function (e) { importerCarnet(e.target); } })),
        h("section", { class: "carte reglage" }, h("h2", { style: "margin:0" }, "Installer"),
          installee() ? h("p", { class: "note", style: "margin:0" }, "Cooketmoi est déjà installée sur ton écran d'accueil ✅")
                      : h("button", { class: "btn clair", type: "button", onclick: function () { montrerInstallation(true); } }, "Comment installer Cooketmoi")),
        h("section", { class: "carte reglage" }, h("h2", { style: "margin:0" }, "Mise à jour"),
          h("button", { class: "btn clair", type: "button", onclick: function () { chkV(true); } }, "Vérifier les mises à jour"),
          h("p", { class: "note", style: "margin:0" }, "Cooketmoi se met à jour toute seule dès qu'une nouvelle version est publiée.")),
        h("p", { class: "note", style: "text-align:center;margin:8px 0 24px" }, "Cooketmoi · version " + APPV))));
  }

  // Première ouverture : proposer l'installation après le choix du modèle.
  setTimeout(function () { if (modeleChoisi() && !/^#\/(cuisine|modele)/.test(location.hash)) montrerInstallation(false); }, 2500);
})();
