# COLLÉGORA 2.2.0 — vérification du brevet blanc

- Référentiel : BO spécial n° 4 du 17 septembre 2026, définition des épreuves du DNB à compter de 2027, https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2623228N. Les sujets originaux ne sont ni officiels ni homologués.
- 44 PDF, 96 pages A4 : contrôle de l’ouverture, des dimensions, des métadonnées, de la pagination, des planches-contact rendues et de l’inclusion binaire identique dans le script embarqué. Aucun document vide. Les sujets, corrigés, documents de surveillance et jury sont séparés. Cartographie réelle Natural Earth, domaine public.
- 19 parcours : 13 ressources originales, plus 6 combinaisons réutilisant les modules de sciences A/B. Contrôle du chargement des 44 PDF, des phases, du téléchargement binaire, du masquage des réponses et des phases suivantes pendant le chronomètre, du blocage du changement de phase, de la fin de compte à rebours et de l’accès au corrigé après la phase.
- Test Node avec DOM et stockage simulés : 2 286 vues (325 chapitres × 3, 422 activités × 3, 26 aperçus de phases et 19 corrections), sauvegarde d’une réponse, recherche, génération de 50 questions, affichage de photographies et figures. Tous les scripts passent la vérification syntaxique.
- Six fichiers de contenu hors brevet et le fichier illustrations.js sont strictement identiques à la 2.1.0. Clé de stockage, identifiants historiques et sauvegardes conservés.
- Limites : le navigateur graphique de test est indisponible ; le rendu PDF a été inspecté, mais le rendu web mobile, le téléchargement dans chaque navigateur et la PWA déployée doivent être vérifiés après publication. Le chronomètre n’est pas persistant après actualisation et n’est pas un système de surveillance. Une relecture par des enseignants reste recommandée.

## Versions précédentes

# COLLÉGORA 2.1.0 — vérification de l’édition illustrée

- 18 images documentaires téléchargées depuis leurs pages de fichiers Wikimedia Commons, licences et crédits contrôlés ; planches-contact inspectées visuellement. Les JPEG sont réduits/compressés, sans génération d’image IA. Les 17 figures techniques ont été tracées d’après les données pédagogiques et inspectées. Les 25 tableaux reproduisent les données originales explicitement signalées.
- Vérification JavaScript et tests Node avec DOM et stockage simulés : 325 chapitres × 3 vues, 422 activités × 3 vues, 13 ressources brevet × 2 vues (2 267 vues). Identifiants HTML uniques et alternatives textuelles des images. Test d’ouverture d’une photo, d’une figure, d’un tableau, d’un sujet et d’un corrigé, sauvegarde de brouillon, recherche, génération de 50 questions.
- Les sept fichiers de contenu initial restent identiques à la version 2.0.0. La clé `collegora-v1` et les identifiants d’exercices sont maintenus.
- Les images sont intégrées à la ressource locale versionnée et au cache PWA, sans requêtes d’image tierces. Les liens source/licence sont externes et actionnés par l’utilisateur.
- Le navigateur graphique local est indisponible : la présentation finale sur écran mobile et l’impression A4/PDF, ainsi que l’installation hors connexion, restent à vérifier après déploiement. Pas de relecture disciplinaire indépendante.

## Versions précédentes

# COLLÉGORA 2.0.0 — vérification de la version de référence

- Vérification syntaxique JavaScript ; conservation à l’identique des sept fichiers de contenu pédagogique.
- Tests Node.js avec DOM et stockage simulés : initialisation, 325 chapitres × 3 vues, 697 questions intégrées, 650 QCM, 422 ressources, 1 226 questions écrites, 72 dossiers sur 20, 13 ressources brevet, progression et reprise des données antérieures.
- Recherche croisée (ex. Pythagore), concordance avec le filtre de la bibliothèque, liens directs vers les chapitres, activités, sujets du brevet et résultats de recherche, retour aux bibliothèques si l’identifiant est inconnu.
- Générateur enseignant : 50 questions distinctes, séparation du sujet et de la correction (aucune correction dans le sujet), versions imprimables. Le dialogue d’impression réel n’a pas été exécuté.
- Analyse HTML des 1 266 vues d’activités : aucun identifiant dupliqué, aucune section de correction dans les sujets.
- Vérification des références du manifeste, des scripts et du cache (version 2.0.0), maintien de l’identifiant de la PWA et de la clé de stockage. Le fonctionnement réel du nouveau service worker, l’impression et le rendu sur navigateur graphique sont à vérifier après déploiement.
- Les contenus de la 1.0.5 restent inchangés ; aucune validation disciplinaire indépendante ou approbation institutionnelle n’est revendiquée.

## Contrôles précédents

# COLLÉGORA 1.0.5 — dossiers d’évaluation complets

- 72 dossiers pédagogiques couvrent les 4 niveaux et les 18 catégories. Chacun dispose de deux documents de travail, de compétences annoncées, de 7 questions, de 7 corrigés et de 7 répartitions de points. Total 504 questions, dont 288 nouvelles, barème 10 + 10 = 20 par dossier.
- 325 séries de chapitre et 25 activités courtes conservées. Bibliothèque : 422 ressources, 1 226 questions ouvertes distinctes.
- Tests en DOM simulé : accès aux parties sans correction, sauvegarde des réponses, reprise du travail entre fiches et bibliothèque, lecture du corrigé, sélection et sauvegarde des points d'auto-évaluation (par demi-point), total partiel et final, validation des données importées, compatibilité avec les anciens brouillons. Les anciens ateliers marqués terminés sont à compléter pour la nouvelle partie B.
- 1 266 vues HTML des ressources (422 sujets, 422 corrigés, 422 dossiers complets) validées par un parseur : aucun identifiant dupliqué, aucune correction dans les sujets ; les 72 sujets ont 7 espaces de réponse et les 72 corrigés 7 contrôles de points.
- Vérification des totaux, unicité des identifiants, cohérence des fichiers du cache et conservation de 325 fiches, 650 QCM, 697 questions intégrées aux chapitres, 25 anciennes activités, 13 ressources brevet et génération de 50 questions enseignant.
- Les documents pédagogiques, scénarios et valeurs simulées sont identifiés comme tels. Les exercices sont originaux, non des annales officielles. L'auto-évaluation n'est pas une correction automatique. Aucune validation indépendante par des enseignants.
- Le navigateur graphique local reste indisponible : rendu réel, impression/PDF, installation et fonctionnement hors connexion sont à contrôler après publication.

## Contrôles de la version précédente

### COLLÉGORA 1.0.4 — vérification de la bibliothèque d’exercices

- 72 ateliers originaux à 3 questions (216 nouvelles questions), chacun doté d'un document ou d'une situation de travail, d'une durée indicative et d'un barème sur 10. Tous les couples des 4 niveaux et des 18 catégories sont couverts.
- 325 séries de chapitre (697 questions précédemment disponibles), 25 activités courtes conservées, 72 ateliers : 422 ressources, 938 questions écrites distinctes.
- Tests en DOM simulé : filtres par niveau/matière/format, accès au sujet sans corrigé, réponse enregistrée, reprise d'une réponse de chapitre depuis la bibliothèque, conservation des brouillons précédents, accès au corrigé, marquage de réalisation et normalisation d’une sauvegarde.
- 1 266 vues HTML (422 ressources × sujet, corrigé, dossier complet) validées par un parseur : pas d’identifiants dupliqués, corrigés absents des sujets, titres présents.
- Les 325 chapitres, les 650 QCM, les 13 ressources brevet, les données antérieures et le générateur enseignant de 50 questions sont conservés.
- Les documents pédagogiques et les situations chiffrées sont signalés comme tels, sans prétendre constituer des observations ou statistiques réelles. Les réponses ouvertes ne sont pas notées automatiquement.
- Le navigateur graphique local est indisponible : la présentation réelle, l’impression et l’installation doivent être testées après publication. Les contenus restent indépendants et ne sont pas validés par des enseignants.

## Contrôles précédents

### COLLÉGORA 1.0.3 — vérifications

## Réorganisation des fiches

- 325 chapitres, chacun présentant trois vues distinctes (Cours, Exercices, Corrigés), soit 975 rendus testés en DOM simulé ; 325 vues supplémentaires du dossier complet validées dans un parseur HTML sans identifiant dupliqué.
- 325 anciennes applications guidées, 325 exercices approfondis et 47 situations supplémentaires : 697 exercices écrits. 650 QCM conservés, soit 1 347 questions en mode enseignant mixte.
- 47 chapitres avec nouvelles sections rédigées et exercices supplémentaires, couvrant les 18 familles de matières ; tableaux de repères lorsqu'utiles. Les autres chapitres conservent leurs contenus antérieurs, réorganisés dans le nouveau format.
- Les 13 ressources brevet et le guide de méthodologie sont conservés.
- Conservation de la clé de stockage et des identifiants. Normalisation des nouveaux brouillons de chapitre et auto-évaluations. Sauvegardes antérieures compatibles.
- Vérification syntaxique, fichiers du cache et manifeste, tests de structure, saisie et persistance, changement de vue, auto-évaluation et génération de 50 questions distinctes via les gestionnaires d’événements en DOM simulé.

## Limites

Le navigateur graphique local n'est pas installé (exécutable Chromium absent derrière le lanceur). Les tests sont structurels et fonctionnels en DOM simulé. Le rendu visuel, l'impression/PDF, l'installation et le comportement hors connexion doivent être contrôlés sur le site publié. Les contenus n'ont pas fait l'objet d'une validation indépendante par des enseignants et ne constituent pas une garantie de couverture exhaustive des programmes. Les sujets blancs sont originaux, non officiels.
