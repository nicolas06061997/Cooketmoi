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
    RECETTES.forEach(function (r) { if (categories.indexOf(r.categorie) < 0) categories.push(r.categorie); });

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
      var trouvees = RECETTES.filter(function (r) {
        if (etat.categorie !== "Toutes" && r.categorie !== etat.categorie) return false;
        if (!q) return true;
        var texte = sansAccents(r.nom + " " + r.categorie + " " + r.ingredients.map(function (i) { return i.nom; }).join(" "));
        return q.split(/\s+/).every(function (mot) { return texte.indexOf(mot) >= 0; });
      });
      var enfants = [h("div", { class: "compte" }, trouvees.length + (trouvees.length > 1 ? " recettes" : " recette"))];
      if (!trouvees.length) enfants.push(h("div", { class: "vide" }, "Aucune recette ne correspond. Essaie un autre mot."));
      trouvees.forEach(function (r) {
        var p = C.portionsParDefaut(r, m);
        var c = C.controler(r, m, p);
        var cuisson = r.pression_min || r.vapeur_min;
        enfants.push(h("a", { class: "fiche", href: "#/recette/" + encodeURIComponent(r.id) },
          h("div", { class: "minicadran", "aria-hidden": "true" },
            cuisson ? [h("b", null, String(cuisson)), h("small", null, "min")] : h("small", null, "sans pression")),
          h("div", { class: "txt" },
            h("div", { class: "nom" }, r.nom),
            h("div", { class: "info" }, r.categorie + " · " + p + " pers." + (cuisson ? " · " + cuisson + " min " + (r.pression_min ? "sous pression" : "vapeur") : ""))),
          c.ok ? h("span", { class: "badge" }, "À tester") : h("span", { class: "badge", style: "color:var(--kotexte);background:var(--kofond)" }, "Trop grande")));
      });
      liste.replaceChildren.apply(liste, enfants);
    }

    dessinerPuces();
    remplir();
    afficher(h("div", { class: "ecran" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" }, marque(),
          h("div", { style: "display:flex;gap:8px" },
            h("a", { class: "pastille", href: "#/modele", "aria-label": "Mon modèle : " + m.nom + ". Changer de modèle" }, icone("cuve"), m.nom.replace("Cookeo ", "")),
            h("a", { class: "rond", href: "#/reglages", "aria-label": "Réglages" }, icone("reglages")))),
        h("div", { class: "cadran", "aria-hidden": "true" }, h("div", null, h("b", null, String(RECETTES.length)), h("small", null, "recettes", h("br"), "vérifiées"))),
        h("label", { class: "recherche" }, icone("loupe"), champ)),
      bandeauInstallation(), puces, liste));
  }

  // ---------- Écran : recette ----------

  function maxPortionsOk(r, m, depuis) {
    for (var p = depuis; p >= 1; p--) if (C.controler(r, m, p).ok) return p;
    return 0;
  }

  var QUAND = { debut: "", milieu: "Au deuxième temps", fin: "Après la cuisson sous pression" };

  function ecranRecette(id) {
    var r = trouver(id);
    if (!r) return ecranIntrouvable();
    var m = modeleChoisi();
    var p = etat.portions[r.id] || C.portionsParDefaut(r, m);
    var f = p / r.portions;
    var c = C.controler(r, m, p);

    function changer(n) { etat.portions[r.id] = Math.min(12, Math.max(1, n)); ecranRecette(id); }

    var titreCtrl, classe;
    if (!c.ok) { titreCtrl = "Bloquée : à corriger avant de cuisiner"; classe = "ko"; }
    else if (c.alertes.length) { titreCtrl = "À vérifier pour ton " + m.nom; classe = "al"; }
    else { titreCtrl = "Vérifiée pour ton " + m.nom; classe = "ok"; }

    var maxOk = !c.ok ? maxPortionsOk(r, m, p - 1) : p;

    var ingredients = [];
    r.ingredients.forEach(function (i) {
      ingredients.push(h("li", null,
        QUAND[i.quand] ? h("span", { class: "quand" }, QUAND[i.quand]) : null,
        C.recalculerTexte(i.t, f)));
    });
    if (c.eauAjoutee) {
      ingredients.push(h("li", { class: "ajout" }, "+ " + c.eauAjoutee / 10 + " cl d'eau, à verser avant de fermer : jamais moins de 25 cl de liquide sous pression"));
    }

    var tp = r.pression_min, tv = r.vapeur_min;
    var ecran = h("div", { class: "ecran" },
      h("div", { class: "tete" },
        h("div", { class: "ligne" },
          h("a", { class: "rond", href: "#/", "aria-label": "Retour aux recettes" }, icone("retour")),
          h("span", { class: "badge" }, "À tester")),
        h("h1", null, r.nom),
        h("div", { class: "temps" },
          h("div", null, h("small", null, "Préparation"), h("b", null, r.preparation_min + " min")),
          tp ? h("div", { class: "fort" }, h("small", null, "Sous pression"), h("b", null, tp + " min")) : null,
          tv ? h("div", { class: "fort" }, h("small", null, "Vapeur"), h("b", null, tv + " min")) : null)),
      h("div", { class: "corps" },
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
        f !== 1 ? h("p", { class: "note", style: "margin:0" },
          "Quantités recalculées pour " + p + (p > 1 ? " personnes" : " personne") + " (recette de base : " + r.portions + "). Les temps de cuisson ne changent pas ; dans les étapes, les quantités citées sont celles de la recette de base.") : null,
        h("section", { class: "carte" }, h("h2", null, "Ingrédients"), h("ul", { class: "ing" }, ingredients)),
        h("section", { class: "carte" }, h("h2", null, "Étapes"),
          h("ol", { class: "etapes" }, r.etapes.map(function (e) {
            return h("li", null, h("div", null, h("span", { class: "mode" }, e.mode + (e.duree_min ? ", " + e.duree_min + " min" : "") + " : "), e.texte));
          })),
          h("p", { class: "note", style: "margin:12px 0 0" }, "Ouvre seulement quand plus aucune vapeur ne sort de la valve.")),
        r.vigilance && r.vigilance.length ? h("section", { class: "carte" }, h("h2", null, "Points de vigilance"),
          h("ul", { class: "vig" }, r.vigilance.map(function (v) { return h("li", null, v); }))) : null,
        h("section", { class: "carte" }, h("h2", null, "Recoupée avec"),
          h("ul", { class: "sources" }, r.sources.map(function (s) {
            return h("li", null, h("a", { href: s.url, target: "_blank", rel: "noopener" }, s.nom));
          })),
          h("p", { class: "note", style: "margin:10px 0 0" }, "Recette originale de Cooketmoi, encore « à tester » : elle n'a pas encore été réussie en vrai par une famille."))),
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
        h("p", { class: "etape-texte", style: "margin:0" }, e.texte),
        sousPression ? h("p", { class: "note", style: "margin:0;color:var(--argent)" }, "Ouvre seulement quand plus aucune vapeur ne sort de la valve.") : null,
        bloc),
      h("div", { class: "pied", style: "background:linear-gradient(transparent,var(--nuit) 30%)" },
        h("div", { class: "nav2" },
          n > 0 ? h("a", { class: "btn clair", href: "#/cuisine/" + encodeURIComponent(r.id) + "/" + (n - 1) }, "Précédent") : h("span"),
          n < total - 1 ? h("a", { class: "btn", href: "#/cuisine/" + encodeURIComponent(r.id) + "/" + (n + 1) }, "Suivant")
                        : h("a", { class: "btn", href: "#/recette/" + encodeURIComponent(r.id) }, "Terminé"))));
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

  // ---------- Navigation ----------

  function trouver(id) {
    for (var i = 0; i < RECETTES.length; i++) if (RECETTES[i].id === id) return RECETTES[i];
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
  var APPV = "2026-12-09.1";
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
    return !!minuteur || /^#\/cuisine\//.test(location.hash) || actif === "INPUT" ||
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
