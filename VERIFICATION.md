# Vérification — version 0.3.0

- JavaScript : syntaxe app.js, brevet.js et details.js ; exécution commune dans Node avec simulation DOM minimale.
- 324 identifiants de fiches et 324 compléments uniques ; aucune fiche manquante ou orpheline.
- 648 QCM conservés, 25 activités écrites conservées.
- 324 rendus de fiches, 8 rendus de sujets et 8 rendus de corrigés réussis ; aucun corrigé injecté dans le rendu sujet.
- Somme des points contrôlée pour chaque partie ; mathématiques A et B /20, français /100, histoire-géographie /40 + EMC /20, sciences /10 par discipline, oral /20.
- Références officielles et données pédagogiques construites explicitement distinguées.
- Les vérifications sont structurelles ; pas de validation par des enseignants ni de test visuel sur appareils physiques. Tester l’impression sur PC et l’ouverture hors connexion après déploiement.
- Le stockage local conserve sa clé et son schéma. Les sujets ne sont pas notés automatiquement.

## Contrôles précédents (0.2.0)
# Vérification — version 0.2.0

## Résultats réalisés
- Syntaxe JavaScript des trois scripts, manifeste JSON et existence des fichiers.
- 324 fiches, 648 questions à trois choix distincts avec un choix correct et une explication, 25 activités ouvertes avec consigne et corrigé ou critères.
- Identifiants de fiches et questions uniques.
- Comparaison intégrale des 88 fiches précédentes : inchangées.
- 18 catégories de classement, toutes représentées pour les quatre classes.
- Vérification logique des filtres, pagination du catalogue, compteur par niveau, tableaux du référentiel, liens de référence, rappel actif, exercices écrits, correction des quiz, reprise d'erreurs, KPI, génération de fiches enseignant et validation des sauvegardes.
- Test de reprise d'une sauvegarde v1 contenant historique, favoris, lecture et erreur : données conservées.
- 8 000 calculs renouvelables vérifiés structurellement : trois choix distincts et présence de la réponse.
- Archive contrôlée pour l'intégrité de ses fichiers.

## À confirmer au déploiement
Le navigateur Chromium local ne possède pas son exécutable attendu. Les tests de cette livraison sont des tests automatisés de logique JavaScript, pas un test complet sur un navigateur réel. À vérifier sur GitHub Pages : affichage desktop/mobile, navigation complète, installation, mise à niveau du cache, fonctionnement hors connexion et impression. Une relecture disciplinaire par des enseignants et des activités concrètes restent nécessaires. Le corpus ne revendique pas une exhaustivité de chacun des attendus officiels ni une couverture de toutes les langues et options disponibles au collège.
