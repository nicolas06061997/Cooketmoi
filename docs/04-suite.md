# La suite

## Où on s'est arrêtés

Le 5 décembre 2026, après la série 2 (82 recettes au total), la dernière question était : « Je lance la série 3 ? ». Tu as alors décidé de continuer dans Claude Code.

Deux pistes, à faire dans l'ordre que tu choisis.

## Piste 1 : la série 3 de recettes

- Candidats : moules, chicons au gratin, boulettes sauce tomate, vol-au-vent, puis d'autres familles de plats.
- Les moules et les chicons ont déjà été écartés une fois, faute de temps Cookeo assez sûrs : ne les ajouter que si on trouve au moins 2 sources fiables.
- Méthode : section « Ajouter une série de recettes » de `CLAUDE.md`. Penser à généraliser `ajouter()` dans `recettes/usine.py`, qui met `serie = 2` en dur.
- Après la série : mettre à jour la page (`recettes/recueil/recettes.json`) et, si on les tient à jour, les compteurs « 82 recettes » des documents.

## Piste 2 : construire la V1 de l'appli

Ordre tiré de la conversation : d'abord les tests et les contrôles, puis le carnet, le minuteur et enfin le convertisseur.

1. **Préparer** : choisir un nom original et vérifier qu'il est libre ; réunir le banc d'essai de 50 vraies recettes (photos, captures, liens), dont 10 gâteaux ; faire réagir 5 à 10 familles équipées d'un Cookeo ; tester CookAdapt sur 5 de ces recettes.
2. **Les contrôles** : reprendre dans l'appli les règles de `recettes/moteur.py` (liquide, capacité selon le modèle, riz et pâtes, crème après la pression, sel, durées), avec le mode Mini sûr.
3. **Le carnet familial** : les 82 recettes de `recettes/recettes_cookeo.json`, les notes perso, les votes, le badge « testée », les portions et la liste de courses par rayon.
4. **« Je lance quand ? »** : heure de départ selon l'heure du repas, avec un préchauffage qui dépend de la quantité, puis appris des vrais temps notés par la famille.
5. **L'import universel** (photo, capture, lien, texte) : lecture par l'IA, double lecture, contrôles, confirmation de chaque doute. Le schéma est dans `docs/02-dossier-appli.md`, section « Fiabilité ».
6. **Le banc d'essai** : passer les 50 recettes. Aucune erreur ne doit passer sans être montrée avant d'ouvrir l'appli à d'autres familles.

## À ne pas oublier

- Faire valider par un juriste le nom, la mention « compatible Cookeo et Cook4me » et la question des droits sur les recettes.
- Aucune recette n'a encore été cuisinée : ce sont les familles testeuses qui les feront passer de « à tester » à « testée ».
- Les liens claude.ai du projet sont privés : seul toi peux les ouvrir, et leur contenu est déjà recopié dans `docs/`.
