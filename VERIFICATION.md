# COLLÉGORA 1.0.0 — compte rendu de vérification

## Tests réalisés

- Vérification syntaxique JavaScript : content.js, details.js, brevet.js, app.js, sw.js.
- Exécution des scripts dans Node.js avec DOM simulé : 324 fiches, 324 compléments uniques, 648 questions avec trois propositions distinctes, 25 activités, 18 catégories.
- Corpus content.js et details.js identiques à la version 0.3.0 : préservation des contenus et des identifiants.
- 324 rendus de fiches de révision, 13 rendus sujets brevet et 13 rendus corrigés : absence d'injection des réponses dans la vue sujet ; contrôle du total des points de chaque partie.
- Catalogue : recherche, filtres de progression, favoris, marquage de lecture.
- Quiz : réponse correcte/incorrecte, historique, erreur à revoir et calculs générés.
- Cartes mémoire : sélection de 10 cartes, affichage de la réponse, enregistrement et planification du rappel.
- Enseignants : sélection de chapitres, production de 50 QCM distincts, 50 applications écrites, 50 questions mixtes ; limitation réaliste lorsque le corpus sélectionné est insuffisant.
- Enregistrement des résultats déclarés : français et deux notes distinctes histoire-géographie/EMC.
- Notes et brouillons locaux, échappement HTML des notes, changement du thème et taille du texte, export/import logique JSON, filtrage des identifiants invalides, compatibilité d'une ancienne sauvegarde.
- Analyse HTML des 13 écrans échantillons : pas d'identifiants dupliqués.
- Cohérence des URL du cache, des fichiers du manifeste et de l'archive.

## Limites

Ces tests sont fonctionnels et structurels ; le moteur de navigateur local n'est pas disponible pour les essais visuels sur Chrome/Android/iOS. Une vérification réelle du rendu, de l'installation PWA, du hors connexion et de la pagination à l'impression reste à effectuer après déploiement. La feuille de style prévoit des adaptations jusqu'aux petits écrans et un mode A4, mais aucun label de conformité d'accessibilité ni d'homologation pédagogique n'est revendiqué. Les sujets sont des entraînements originaux et leurs barèmes nécessitent une appréciation humaine. Les fiches ne remplacent pas un manuel exhaustif ni une validation par des enseignants. La version est figée sur les référentiels 2026–2027.
