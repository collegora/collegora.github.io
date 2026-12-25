# COLLÉGORA — 2.2.0 — brevet blanc en conditions d’examen

Plateforme pédagogique indépendante, gratuite et installable, pour réviser de la sixième à la troisième. Version de référence fonctionnelle du projet, en français. Aucune identité personnelle dans le code. Aucun compte, publicité, dépendance JavaScript ou police externe.

## Version 2.2.0 — brevet blanc

La présentation des épreuves de la série générale est revue d’après la note de service du 11 septembre 2026 publiée au BO spécial n° 4 du 17 septembre 2026, applicable dès la session 2027. Les 44 PDF natifs A4 (96 pages) sont intégrés dans `brevet-pdf.js` et disponibles hors connexion après installation du cache. Les 19 parcours comprennent 13 ressources originales (contenus préexistants, avec ajustements), plus six combinaisons de deux modules scientifiques A/B déjà présents. Il ne s’agit pas de 19 sujets inédits.

- Mathématiques : 20 min sans calculatrice (6 points), puis 1 h 40 avec calculatrice (14 points, dont 2 pour la rédaction) ; deux livrets et deux copies séparées.
- Français : 1 h 10 de travail sur le texte (50 points), 20 min de dictée (10 points), 1 h 30 de rédaction (40 points). Trois phases distinctes, deux livrets candidats ; texte de dictée réservé au surveillant et deux sujets de rédaction au choix.
- Histoire-géographie/EMC : 2 h, barèmes distincts sur 40 et 20. Une annexe cartographique à rendre pour le sujet A, fond Natural Earth.
- Sciences : 1 h pour deux disciplines, sur 20 (10 par discipline). Six combinaisons proposées ; les modules individuels restent accessibles pour travailler 30 min.
- Oral individuel : 5 min d’exposé puis 10 min d’entretien, grille du jury distincte.
- Chaque PDF indique les consignes, le temps, le matériel autorisé, le barème et la pagination. Les corrigés, critères et documents surveillant/jury sont séparés.
- Chronomètre par phase et aperçu candidat, verrouillage des autres phases et corrigés pendant le comptage. Le chronomètre est local, non persistant après rechargement ; il ne constitue pas un dispositif de surveillance ou de sécurité. Un adulte doit distribuer les documents et surveiller les copies. Les notes demeurent déclaratives.

Les sujets d’entraînement sont indépendants : pas de logo ministériel ni de prétention à l’origine ou à la validation officielle. Les cours, activités et illustrations de la version 2.1.0 restent disponibles sans modification.

## Version 2.1.0 — édition illustrée

Les 325 chapitres, 650 QCM, 1 226 exercices écrits et 13 ressources brevet restent identiques sur le fond. Toutes les vues d’exercices écrits adoptent une présentation éditoriale : énoncé lisible, numérotation, consignes, zone de rédaction, brouillon et espace papier. Les supports enseignants et les sujets blancs utilisent également une présentation plus structurée.

- 18 photographies et documents authentiques provenant de Wikimedia Commons, associés à 21 chapitres et à 4 dossiers de travail. Aucun générateur d’images IA n’a été utilisé. Sources, crédits et licences d’origine sont affichés sous les documents et dans l’écran Crédits des images ; voir également `CREDITS_IMAGES.md`.
- 17 figures techniques tracées d’après les données des exercices (géométrie, circuits, graphiques et échelle de pH), intégrées aux cours, exercices et sujets concernés. Ce sont des schémas de travail, non des photographies et non des données expérimentales supplémentaires.
- 25 tableaux de données issus des documents existants. Les documents originaux et leurs indications de simulation restent visibles ; les tableaux ne remplacent pas les consignes.
- Images intégrées dans `illustrations.js` : aucun chargement externe des pixels, fonctionnement hors connexion après mise en cache PWA. L’ouverture volontaire d’un lien de crédit requiert internet.
- Données locales, favoris, auto-évaluations et brouillons préservés.

## Version 2.0.0

Refonte générale de l’interface : accueil, navigation, recherche croisée entre cours et exercices, bibliothèque, tableau de bord, espace enseignants et préparation au brevet. Identité visuelle crème, terre cuite et brun, mode sombre et mise en page responsive. Les contenus pédagogiques de la version 1.0.5 sont intégralement conservés, sans ajouter artificiellement des fiches ou des questions.

Les liens directs permettent d’ouvrir un chapitre, un dossier d’exercices ou un sujet blanc. Le tableau de bord distingue les résultats automatiques des quiz et les auto-évaluations écrites. Le générateur enseignant sépare les vues sujet et corrigé et permet d’imprimer les deux ensemble. Le cache PWA est versionné et un message d’actualisation apparaît lorsqu’une nouvelle version prend le contrôle d’une session déjà ouverte.

Cette version est la version de référence du projet indépendant COLLÉGORA ; elle ne constitue pas une homologation de l’Éducation nationale. Une relecture disciplinaire par des enseignants reste recommandée avant une diffusion institutionnelle.

## Mise à jour GitHub Pages

1. Dans la version précédente, aller dans **Paramètres > Exporter JSON** pour garder une sauvegarde privée.
2. Décompresser le ZIP. Dans le dépôt `collegora/collegora.github.io`, cliquer sur **Add file > Upload files**.
3. Déposer les **20 fichiers** du ZIP directement à la racine (pas le ZIP ni le dossier parent). Remplacer les fichiers du même nom. Conserver les autres fichiers existants, notamment la licence du dépôt.
4. Message du commit : `COLLÉGORA 2.2.0 - Brevet blanc`. Commit directement sur main.
5. Attendre la fin du déploiement GitHub Pages. Ouvrir https://collegora.github.io/ et actualiser deux fois si nécessaire. Si l'ancienne interface reste affichée, fermer la PWA et tous ses onglets, puis rouvrir le site. Ne pas effacer les données du navigateur.
6. Installer sur PC/Android via le navigateur compatible ; sur iPhone/iPad, depuis Safari, partager puis ajouter à l'écran d'accueil. Une fois le service worker installé et la mise en cache terminée, les ressources locales sont utilisables hors connexion.

La clé localStorage `collegora-v1` et les identifiants des fiches et questions de la 0.3.0 sont conservés. Les sauvegardes des versions 0.3.0 à 2.1.0 sont compatibles. Les réponses aux chapitres et ateliers, auto-évaluations et activités marquées terminées sont incluses dans les exports JSON. Les ateliers précédemment terminés restent enregistrés mais sont indiqués en cours jusqu’à ce que l’utilisateur valide leur nouvelle partie B ; les trois premières réponses sont conservées.

## Interface et fonctionnalités

- Nouvelle identité graphique : crème, terre cuite et prune, thème sombre assorti, accueil à typographie éditoriale, icônes et cartes retravaillées, taille de texte standard ou agrandie, menu mobile.
- Accueil avec progression réelle, reprise de la dernière fiche, classes et matières.
- Recherche globale, filtres par niveau/matière/lecture/favoris, catalogue paginé.
- 325 dossiers avec trois vues séparées Cours / Exercices / Corrigés. Cours et méthodes lisibles, cas résolus, navigation par chapitre, espace de réponse écrite sauvegardé localement, auto-évaluation déclarative et impression du cours, des exercices seuls, des corrigés ou du dossier complet. 47 dossiers disposent en plus de nouvelles sections rédigées et de situations à résoudre couvrant les 18 familles de matières.
- Quiz corrigés, séries de calculs générées localement, reprise des erreurs.
- Cartes mémoire : rappel actif avec réponse masquée, puis auto-évaluation. Rappels après 1, 2, 4, 7 ou 14 jours selon les réponses ; les cartes dues sont prioritaires. Pas de notification système ni de tâche de fond.
- Bibliothèque d’exercices écrits : 422 ressources, 1 226 questions écrites, filtres par classe, matière, format et avancement, recherche, pagination. Sujet et corrigé séparés, réponse par question sauvegardée localement, impression/PDF des sujets ou corrigés et du dossier complet, progression déclarée. Les 72 ateliers sont désormais de véritables dossiers en deux parties, barème par question et auto-évaluation manuelle sur 20. Les réponses aux applications par chapitre sont partagées avec la fiche correspondante.
- Tableau de bord par niveau et matière, historique réel des quiz, export CSV de cet historique, rappels mémoire et résultats auto-évalués de brevet.
- Espace enseignant : 5, 10, 20, 30, 40 ou 50 questions, choix QCM/applications écrites/mixte, titre personnalisable, sélection multi-chapitres, nombre disponible affiché, corrigé imprimable séparé du sujet. Aucun doublon dans une fiche. Si le nombre disponible est inférieur à la demande, le générateur fournit les questions disponibles et l'indique.
- Espace brevet : sujet et corrigé séparés, impression, barème indicatif, résultat déclaré par l'apprenant distinct des scores de quiz.
- Export/import JSON, thème, taille du texte et réinitialisation des données locales.

## Corpus

325 fiches enrichies (81 en 6e, 82 en 5e, 75 en 4e, 87 en 3e), 650 QCM, 697 applications écrites intégrées aux fiches (325 applications guidées, 325 exercices approfondis et 47 situations supplémentaires) et 25 activités écrites distinctes. Les 72 ateliers originaux, un par couple classe/matière, comportent désormais 7 questions chacun : deux parties sur 10 points, deux documents de travail, 504 questions et 504 barèmes détaillés (288 nouvelles questions par rapport à la 1.0.4). Durée indicative de 40 à 55 minutes et auto-évaluation manuelle sur 20. Total consultable : 422 ressources (325 séries de chapitre, 25 anciennes activités et 72 ateliers), 1 226 questions ouvertes distinctes. Les ateliers à document sont imprimables séparément et ne sont pas mélangés au générateur enseignant de 50 questions afin de préserver leur contexte. Catégories de classement : mathématiques, français, histoire, géographie, EMC, anglais, sciences/SVT, physique-chimie, technologie/numérique, arts plastiques, éducation musicale, EPS, espagnol, allemand, histoire des arts, médias et information, vie affective et relationnelle, méthodes et autonomie.

Préparation au brevet général (session 2027) :
- 2 sujets de mathématiques /20 ;
- 2 sujets de français /100 ;
- 2 sujets combinés histoire-géographie /40 et EMC /20 (notes distinctes) ;
- 6 modules de sciences /10, deux par discipline, et 6 combinaisons de deux modules pour une épreuve complète d’une heure /20 ;
- 1 guide d'oral avec grille /20.

Total : 19 parcours, dont 13 ressources originales et 6 assemblages de modules scientifiques distincts. Les documents ne sont pas des annales officielles. Les jeux de données pédagogiques sont distincts des données mesurées. Les réponses ouvertes, les copies de brevet et la rédaction ne sont pas notées automatiquement. Les barèmes proposés sont indicatifs. L'oral nécessite un projet réel et un accompagnement adapté. Les contenus ne constituent pas une transcription exhaustive des programmes ni une validation institutionnelle ; une relecture disciplinaire par des enseignants est recommandée. L'application vise la série générale et les matières proposées ; elle ne couvre pas toutes les options ou les épreuves propres aux candidats individuels. La référence du programme reste l'année scolaire 2026–2027 : aucune actualisation automatique des programmes n'est effectuée.

## Sources publiques

- Éduscol, cycles 3 et 4 : https://eduscol.education.gouv.fr/4356/enseigner-au-cycle-3 et https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4
- BO 2025, français/mathématiques cycle 3 : https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A
- BO 2026, français/mathématiques cycle 4 : https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A
- Ressources DNB : https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2623228N et https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb
- Fond de carte de l’annexe HG-A : Natural Earth 1:50m, domaine public, https://www.naturalearthdata.com/about/terms-of-use/ ; données vectorielles : https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson
- Eurodistrict Strasbourg-Ortenau (exemple de mobilité transfrontalière, sujet B) : https://www.eurodistrict.eu/fr/node/55
- Liens par discipline accessibles depuis les fiches et rubrique Programmes. En sixième, sciences et technologie relèvent d'un enseignement commun ; les catégories facilitent la recherche. Les langues comprennent anglais, espagnol et allemand, avec initiation dès la sixième.

## Confidentialité et stockage

Progression, historique, favoris, préférences, notes, brouillons, cartes mémoire et résultats auto-évalués sont conservés dans le navigateur de l'utilisateur. Ils ne sont pas envoyés par l'application à un serveur et ne sont pas synchronisés automatiquement. Ne pas saisir de données sensibles dans les zones libres, notamment sur un poste partagé. Le bouton de réinitialisation supprime la progression et les contenus personnels locaux de cette application. Une sauvegarde JSON est nécessaire pour changer d'appareil et reste nécessaire avant d'effacer le stockage du navigateur. Ne pas publier de sauvegarde sur le dépôt GitHub public. L'hébergeur peut traiter les journaux techniques de connexion selon ses propres conditions, et les contributions au dépôt peuvent afficher le pseudonyme ou profil GitHub de leur auteur.

## Maintenance

- index.html : structure, en-tête, navigation ; style.css : système graphique, mobile, impression.
- content.js : corpus, catégories, questions et activités existants ; details.js : compléments indexés par ID ; approfondissements.js : cours détaillés, exercices corrigés et guide méthodologique du brevet ; dossiers.js : 47 compléments supplémentaires ; ateliers.js : 72 ateliers originaux couvrant les 72 couples classe/matière ; evaluations.js : extensions en deux parties, compétences et barèmes détaillés sur 20.
- brevet.js : sujets et corrigés originaux ; app.js : interface et fonctions.
- manifest.webmanifest, sw.js, deux icônes PNG : installation et cache versionné.
- Les URL des scripts et styles et le nom du cache sont versionnés en 2.2.0.
- Voir VERIFICATION.md pour les vérifications et les limites des tests.
- Projet indépendant non affilié à l'Éducation nationale. Conserver la licence MIT du dépôt.
