# COLLÉGORA — version 0.3.0

## Nouveautés

- 324 fiches enrichies individuellement : méthode, erreur fréquente, application guidée, deux questions et réponses expliquées. Les identifiants restent stables.
- Espace Brevet : deux sujets de mathématiques sur 20, un sujet de français sur 100, un sujet d’histoire-géographie /40 et EMC /20, trois modules de sciences /10 au choix (deux pour une épreuve), guide oral /20. Sujets d’entraînement inédits, non officiels. Impression séparée du sujet et du corrigé. Les barèmes sont indicatifs.
- Référentiel DNB 2027 : https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2623228N
- Les contenus enrichis restent des supports de révision, non des manuels exhaustifs. Les données de progression antérieures sont conservées sur le même navigateur et domaine.
- Deux nouveaux fichiers obligatoires : details.js et brevet.js. Déposer tous les fichiers à la racine du dépôt.

Plateforme pédagogique indépendante, libre et gratuite de révision du collège, de la 6e à la 3e. Aucune identité personnelle dans le code, aucun compte, aucune dépendance externe.

## Mise à jour depuis la version 0.1.0

1. Décompresser l'archive.
2. Sur le dépôt `collegora/collegora.github.io`, sélectionner Add file → Upload files.
3. Déposer les **dix fichiers** de l'archive directement à la racine du dépôt. Les huit fichiers applicatifs et les deux documents seront mis à jour. Conserver le fichier LICENSE déjà présent.
4. Commit directly to the main branch → Commit changes (message : Mise à jour COLLÉGORA 0.3.0).
5. Attendre la fin du déploiement GitHub Pages dans Actions. Ouvrir https://collegora.github.io/ et actualiser la page. Si l'ancienne version apparaît, fermer les onglets et la PWA, puis rouvrir ; le service worker se met à jour lors de la navigation suivante. Ne pas effacer les données du site si vous souhaitez conserver votre progression.
6. Sur navigateur compatible, installation depuis le bouton Installer ou le menu du navigateur ; sur iOS/iPadOS, Safari → Partager → Sur l'écran d'accueil.

Le stockage local utilise toujours `collegora-v1`. Les identifiants des 88 anciennes fiches et de leurs questions n'ont pas changé. Exporter une sauvegarde JSON avant toute mise à jour reste conseillé.

## Corpus de la version 0.3.0
- **324 fiches**, soit 236 nouvelles fiches ; 648 questions de connaissances en QCM avec explications.
- **25 exercices ouverts** guidés (calculs, rédaction, analyse, étude documentaire), corrigés ou critères de réussite, non comptabilisés automatiquement dans les KPI.
- 81 fiches en 6e, 82 en 5e, 75 en 4e, 86 en 3e.
- 18 catégories de classement : Mathématiques, Français, Histoire, Géographie, EMC, Anglais, Sciences/SVT, Physique-chimie, Technologie/numérique, Arts plastiques, Éducation musicale, EPS, Espagnol, Allemand, Histoire des arts, Médias et information, Vie affective et relationnelle, Méthodes et autonomie.
- Programme de référence 2026–2027 : nouveau référentiel français et mathématiques en 6e et 5e, référentiel 2020 pour 4e et 3e ; nouveaux programmes EMC et technologie applicables aux quatre niveaux concernés selon leur périmètre. En sixième, sciences et technologie relèvent d'un enseignement commun ; les catégories ici facilitent la recherche. Langues : trois parcours proposés, espagnol et allemand accessibles en initiation dès la sixième.
- Nouvelle rubrique Programmes : tableau interactif par matière et niveau (nombre réel de fiches, sans taux de couverture inventé), liens officiels et périmètre.
- Catalogue filtrable et paginé, rappel actif avec corrigé masqué.
- Les fonctionnalités de la v0.1.0 restent disponibles : favoris, progression, quiz par chapitre/matière, calculs renouvelables, reprise des erreurs, quiz transversal de troisième, générateur QCM enseignant et corrigé imprimable, thème clair/sombre et sauvegarde JSON.

## Périmètre pédagogique et limites
Les fiches reposent sur des connaissances et repères scolaires, rédigés pour ce projet, et non sur la copie de manuels protégés. Les valeurs et situations des exercices sont des exemples pédagogiques explicitement proposés aux apprenants, pas des données d'activité fictives. L'application n'invente aucune progression initiale.

Ce corpus de révision étendu couvre les grands domaines du collège pour les matières proposées. Il ne prétend pas être une transcription exhaustive de chaque attendu annuel, un manuel officiel, ni une validation institutionnelle. Les programmes thématiques varient selon les enseignements, le parcours choisi et la progression pédagogique. Les langues optionnelles autres que les trois proposées, les enseignements facultatifs (latin, grec, langues régionales, etc.), les adaptations territoriales et spécialisées, la pratique orale, les expériences scientifiques, la création artistique, l'écoute sonore, les activités EPS et les évaluations complètes nécessitent des ressources ou activités complémentaires. Une relecture par des enseignants est recommandée.

Le quiz transversal de 3e ne constitue pas un sujet officiel du DNB. Les exercices ouverts ne sont pas notés automatiquement : les critères permettent une auto-correction ou une correction accompagnée.

## Référentiels publics
- Éduscol, année 2026–2027 : https://eduscol.education.gouv.fr/4356/enseigner-au-cycle-3 et https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4
- BO du 17 avril 2025, français et mathématiques cycle 3 : https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A
- BO du 5 mars 2026, français et mathématiques cycle 4 : https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A (5e en 2026, 4e en 2027, 3e en 2028)
- Histoire-géographie : https://eduscol.education.gouv.fr/4791/ressources-d-accompagnement-du-programme-d-histoire-et-geographie-au-cycle-3 et https://eduscol.education.gouv.fr/5730/ressources-d-accompagnement-du-programme-d-histoire-geographie-au-cycle-4
- Sciences et technologie : https://eduscol.education.gouv.fr/6878/ressources-d-accompagnement-du-programme-de-sciences-et-technologie-au-cycle-3 et https://eduscol.education.gouv.fr/5745/ressources-d-accompagnement-du-programme-de-technologie-au-cycle-4
- Langues : https://eduscol.education.gouv.fr/4758/ressources-d-accompagnement-pour-les-langues-vivantes-etrangeres-et-regionales-au-college
- EMC : https://eduscol.education.gouv.fr/4752/ressources-d-accompagnement-pour-l-enseignement-moral-et-civique-au-college
- EMI : https://eduscol.education.gouv.fr/4704/education-aux-medias-et-l-information
- EVARS : https://www.education.gouv.fr/bo/2025/Hebdo6/MENE2503064A
- Histoire des arts : https://eduscol.education.gouv.fr/5727/ressources-d-accompagnement-du-programme-d-histoire-des-arts-au-cycle-4

## Confidentialité
Aucun compte ni outil de suivi. Les préférences, l'historique, les erreurs, les favoris et les fiches lues sont stockés sur l'appareil (localStorage). Les brouillons ouverts ne sont pas enregistrés. La sauvegarde JSON est manuelle. Ne pas publier de sauvegarde sur le dépôt public. L'hébergeur peut traiter les journaux techniques selon ses conditions. Le nom de l'organisation est neutre mais le pseudonyme ou profil du contributeur peuvent rester visibles sur GitHub.

## Maintenance
- `content.js` : corpus, catégories, questions et exercices ouverts. Conserver les identifiants des fiches existantes en ajoutant les nouvelles à la fin ; ne pas réordonner les appels add().
- `app.js` : navigation, progression, sources et activités.
- `style.css` : interface, mobile, impression.
- `manifest.webmanifest`, `sw.js`, icônes : installation et hors connexion. Augmenter le nom du cache à chaque publication.
- Le dépôt conserve sa licence MIT existante. Projet non affilié à l'Éducation nationale.
