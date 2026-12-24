# COLLÉGORA — version 0.1.0

Plateforme indépendante, libre et gratuite de révision du collège, de la 6e à la 3e. Aucun compte, aucune dépendance externe et aucune installation préalable pour le développeur.

## Publication GitHub Pages

1. Décompresser l'archive.
2. Dans le dépôt public `collegora/collegora.github.io`, sélectionner Add file → Upload files.
3. Déposer les huit fichiers applicatifs à la racine (index.html, style.css, content.js, app.js, manifest.webmanifest, sw.js, icon-192.png, icon-512.png). Le README peut aussi être remplacé par le présent document. Conserver la licence MIT du dépôt ; vérifier qu'elle ne contient pas de nom personnel si tel est souhaité.
4. Commit changes. Dans Settings → Pages, choisir Deploy from a branch, branche main et dossier / (root), puis Save.
5. Ouvrir https://collegora.github.io/ après le déploiement. L'installation PWA exige HTTPS et un navigateur compatible.
6. Sur Chrome ou Edge (ordinateur), utiliser l'icône d'installation ou le menu du navigateur ; sur Android, utiliser le menu d'installation ; sur iOS/iPadOS, utiliser Safari → Partager → Sur l'écran d'accueil.

## Fonctionnalités

- 88 fiches originales de révision et 176 questions à choix, corrigées et expliquées.
- 4 niveaux, 14 catégories de matières (dont 3 langues étrangères) ; en 6e les sciences et la technologie sont regroupées dans le programme mais séparées pour faciliter la recherche.
- Recherche, filtres, favoris, lecture et impression des fiches.
- Quiz ciblés, calculs aléatoires, reprise des erreurs, quiz transversal de troisième.
- Indicateurs calculés sur l'activité réelle. Historique local des 500 dernières sessions terminées.
- Générateur enseignant de fiches QCM et corrigés imprimables (sélection de chapitres).
- Thème clair/sombre, navigation clavier et interface adaptée aux petits écrans.
- PWA et cache hors connexion après une première visite réussie.
- Sauvegarde/restauration JSON manuelle. Aucune synchronisation automatique ou compte distant.

## Périmètre pédagogique et sources

Version initiale de révision, non exhaustive et non officielle. Les cours ont été rédigés pour ce projet ; les exemples et exercices constituent des situations pédagogiques, non des résultats ou statistiques d'élèves. Une relecture par des enseignants est recommandée avant diffusion institutionnelle. Le programme peut évoluer et certaines notions sont enseignées à des moments différents selon les progressions des établissements.

Référentiel de l'année scolaire 2026–2027 :
- https://www.education.gouv.fr/les-programmes-du-college-470408
- https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A
- https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4
- https://eduscol.education.gouv.fr/4758/ressources-d-accompagnement-pour-les-langues-vivantes-etrangeres-et-regionales-au-college

Les nouveaux programmes de français/mathématiques du cycle 4 s'appliquent progressivement : 5e en 2026–2027, 4e en 2027–2028, 3e en 2028–2029. Certaines disciplines nécessitent nécessairement des activités pratiques, échanges oraux, écoute ou observation en plus de ces fiches. Le quiz de troisième n'est pas un sujet officiel du DNB.

## Vie privée

Aucun compte ni outil de suivi. Les préférences, l'historique, les erreurs, les favoris et les fiches lues sont stockés sur l'appareil (localStorage). Les exports JSON peuvent être importés sur un autre appareil. Effacer les données du navigateur peut supprimer la progression. Le site ne possède pas de serveur de télémétrie ; GitHub Pages peut traiter des journaux de connexion selon ses propres conditions. Ne pas publier de sauvegarde sur le dépôt public.

L'organisation et le nom du dépôt permettent une adresse sans nom personnel ; cela ne garantit pas l'anonymat des contributions publiques GitHub. Vérifier la visibilité de l'appartenance à l'organisation, le nom du profil, l'adresse de commit noreply et les métadonnées des commits avant de publier.

## Maintenance

- `content.js` : corpus, catégories et questions. Conserver les identifiants des fiches existantes lors d'une mise à jour ; ajouter en fin de groupe pour éviter de renuméroter les identifiants.
- `app.js` : interactions, stockage local, mathématiques générées et impression.
- `style.css` : présentation, mobile, impression.
- `manifest.webmanifest`, `sw.js`, icônes : installation et hors connexion. Augmenter le nom du cache dans sw.js à chaque nouvelle version.

Licence MIT — COLLÉGORA. Aucun nom de personne inscrit dans le code livré.
