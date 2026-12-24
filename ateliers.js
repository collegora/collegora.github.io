// COLLÉGORA 1.0.4 — ateliers originaux à plusieurs questions.
// Documents pédagogiques rédigés pour l'exercice ; les scénarios chiffrés sont des modèles d'entraînement.
const ATELIERS=[];
function atelier(level,subject,title,min,doc,questions){
 const id="atelier-"+level+"-"+subject+"-"+(ATELIERS.filter(x=>x.level===level&&x.subject===subject).length+1);
 if(!LEVELS.includes(level)||!SUBJECTS[subject]||questions.length<3||questions.some(q=>!q[0]||!q[1]||!Number.isInteger(q[2])||q[2]<=0))throw Error("Atelier invalide : "+id);
 ATELIERS.push({id,level,subject,title,min,doc,questions:questions.map(([q,answer,points])=>({q,answer,points}))});
}
// SIXIÈME
atelier("6e","maths","Préparer une exposition au collège",25,
"Pour une exposition, une classe commande 12 feuilles cartonnées à 1,25 € chacune, 3 boîtes de feutres à 4,80 € et 2 rouleaux d'adhésif à 2,35 €. Budget disponible : 40 €. Les affiches sont des rectangles de 60 cm sur 40 cm. Ces données constituent un scénario de calcul.",
[
["Calcule séparément le coût des trois types de fournitures et le montant total.","Feuilles : 12 × 1,25 = 15 €. Feutres : 3 × 4,80 = 14,40 €. Adhésif : 2 × 2,35 = 4,70 €. Total : 15 + 14,40 + 4,70 = 34,10 €.",3],
["Calcule le budget restant. Peut-on acheter trois feuilles supplémentaires ? Justifie.","40 − 34,10 = 5,90 €. Trois feuilles coûtent 3 × 1,25 = 3,75 €, ce qui est inférieur à 5,90 €. Oui, il restera 2,15 €.",3],
["Calcule le périmètre et l'aire d'une affiche. Exprime l'aire aussi en m².","P = 2 × (60 + 40) = 200 cm. A = 60 × 40 = 2 400 cm². Comme 1 m² = 10 000 cm², A = 0,24 m². Le périmètre mesure une longueur, l'aire une surface.",4]]);
atelier("6e","francais","Comprendre et prolonger un récit",30,
"Texte original : « Au détour du sentier, Iris aperçut une petite porte dans le mur. Le jardin était silencieux, mais une lumière dansait derrière les vitres. Elle hésita, posa sa main sur la poignée et appela doucement. Personne ne répondit. »",
[
["Qui est le personnage principal ? Où se déroule la scène ? Relève deux indices du texte.","Iris est le personnage principal. Elle se trouve près d'un jardin et d'un mur, sur un sentier. Les groupes « au détour du sentier » et « une petite porte dans le mur » situent la scène.",3],
["Identifie les verbes conjugués de la première phrase et de la deuxième. Explique la différence d'emploi entre passé simple et imparfait.","Aperçut est au passé simple : il introduit un événement qui fait avancer l'action. Était et dansait sont à l'imparfait : ils décrivent l'état du jardin et la lumière en cours.",3],
["Écris la suite en 8 à 12 lignes. Garde le même personnage, crée un événement inattendu et utilise l'imparfait et le passé simple.","Exemple : Iris poussa la porte. Une vieille serre occupait le fond du jardin ; des pots poussiéreux bordaient les allées. Soudain, une silhouette apparut. Ce n'était qu'un chat qui renversa un arrosoir. Iris sourit et avança. Critères : continuité avec le texte, cadre décrit à l'imparfait, événement au passé simple, cohérence et ponctuation.",4]]);
atelier("6e","histoire","Lire les grandes étapes de l'Antiquité",25,
"Repères historiques : les premières écritures apparaissent en Mésopotamie vers la fin du IVe millénaire av. J.-C. Athènes connaît une démocratie au Ve siècle av. J.-C. La fondation traditionnelle de Rome est datée de 753 av. J.-C. Auguste établit le principat en 27 av. J.-C. En 212 apr. J.-C., l'édit de Caracalla étend la citoyenneté romaine à la quasi-totalité des habitants libres de l'Empire.",
[
["Classe ces cinq repères du plus ancien au plus récent, puis place-les sur une frise orientée.","Premières écritures (vers 3300 av. J.-C. environ), 753 av. J.-C., Ve siècle av. J.-C., 27 av. J.-C., 212 apr. J.-C. Les dates avant notre ère décroissent vers l'an 1.",3],
["Explique la différence entre une cité grecque et l'Empire romain.","Une cité grecque est une communauté politique organisée autour d'un territoire et d'une ville, avec ses institutions propres. L'Empire romain est un vaste ensemble de territoires soumis au pouvoir de Rome puis de l'empereur.",3],
["Pourquoi l'apparition de l'écriture et l'édit de Caracalla sont-ils des repères importants ?","L'écriture permet notamment de conserver des traces, administrer et transmettre des informations ; elle transforme les sources accessibles aux historiens. L'édit de Caracalla modifie le statut juridique d'une très grande partie des habitants libres de l'Empire, en étendant la citoyenneté.",4]]);
atelier("6e","geo","Habiter différents quartiers d'une ville",25,
"Plan schématique à réaliser sur papier : place une gare au centre, un quartier de logements à l'est, un collège au nord et un parc au sud. Une ligne de bus relie les logements au collège. Ce plan pédagogique n'est pas la carte d'une ville réelle.",
[
["Dessine le plan avec une orientation, un titre et une légende distinguant quatre fonctions.","Le nord est indiqué en haut ; les quatre figurés sont distincts et expliqués : gare/transport, logements/habitat, collège/éducation, parc/loisirs. Un trait représente la ligne de bus.",3],
["Décris le trajet d'un habitant qui se rend du quartier de logements au collège. À quoi sert le bus ?","Il se déplace du secteur est vers le nord. La ligne assure la liaison entre habitat et équipement scolaire ; elle peut faciliter le déplacement sans voiture.",3],
["Propose deux questions à poser pour savoir si ces quartiers sont accessibles à tous.","Par exemple : le bus est-il fréquent et accessible aux personnes à mobilité réduite ? Les arrêts sont-ils proches des logements ? Ces questions évaluent les conditions d'accès, au-delà de la simple présence d'un réseau.",4]]);
atelier("6e","emc","Décider ensemble d'un projet de classe",20,
"La classe doit choisir une activité collective. Proposition A : atelier lecture ; proposition B : création d'une affiche ; proposition C : jeu coopératif. Certains élèves parlent beaucoup, d'autres hésitent à prendre la parole.",
[
["Comment organiser la prise de parole pour que chacun puisse participer ?","Présenter les propositions selon les mêmes règles, fixer des tours de parole et permettre des contributions écrites. Interdire les moqueries et écouter les arguments.",3],
["Explique le rôle du délégué dans cette décision.","Le délégué recueille les opinions, restitue les demandes et transmet le résultat. Il ne décide pas à la place du groupe.",3],
["Propose une procédure de décision et explique comment respecter les élèves dont la proposition n'est pas retenue.","Discuter les contraintes et bénéfices, chercher un accord, puis voter selon une règle annoncée. Expliquer le résultat et respecter les minorités ; la majorité ne peut pas justifier une atteinte aux droits d'autrui.",4]]);
atelier("6e","anglais","My school week",25,
"Original text: « Hello! My name is Alex. I live in Leeds. On Mondays, I get up at seven and walk to school. I like science, but I don't like getting up early. After school, I sometimes play basketball with my friends. »",
[
["Réponds en anglais : Where does Alex live? How does Alex go to school?","Alex lives in Leeds. Alex walks to school. La troisième personne prend -s dans lives et walks.",3],
["Relève deux verbes au présent simple. Transforme « I like science » à la troisième personne puis à la forme négative.","Exemples : live, get up, walk, like, play. Alex likes science. Alex doesn't like science. Après doesn't, le verbe reprend sa base like.",3],
["Écris cinq phrases pour présenter une semaine réelle ou imaginaire : lieu, horaire, trajet, matière préférée, activité.","Exemple : I live in France. I get up at seven. I go to school by bus. I like history. After school, I often read. Critères : phrases complètes, présent simple, vocabulaire pertinent, connecteur temporel.",4]]);
atelier("6e","svt","Observer et classer des êtres vivants",25,
"Tableau pédagogique de caractères observables : pigeon (vertèbres oui, plumes oui, poils non) ; chat (vertèbres oui, plumes non, poils oui) ; escargot (vertèbres non, plumes non, poils non).",
[
["Construis un tableau avec les êtres vivants en lignes et les caractères en colonnes.","Le tableau comporte trois lignes : pigeon oui/oui/non ; chat oui/non/oui ; escargot non/non/non. Les colonnes indiquent vertèbres, plumes et poils.",3],
["Quel groupe peut-on former avec le pigeon et le chat ? Qu'est-ce qui les distingue ?","Tous deux appartiennent aux vertébrés. Le pigeon possède des plumes, le chat des poils ; ils appartiennent à des groupes différents au sein des vertébrés.",3],
["Explique pourquoi « ne possède pas de vertèbres » ne permet pas, à lui seul, de décrire précisément la parenté de tous les animaux concernés.","L'absence d'un caractère ne décrit pas l'ensemble des caractères partagés. Il faut relever d'autres caractères hérités et organiser des groupes emboîtés. L'escargot possède notamment un corps de mollusque, mais les informations du tableau restent limitées.",4]]);
atelier("6e","physique","Le glaçon et la masse",25,
"Situation expérimentale sur papier : un récipient fermé contenant de la glace est pesé (masse totale 180 g). La glace fond sans fuite ni ajout de matière. Plus tard, le liquide est refroidi jusqu'à solidification.",
[
["Nomme les deux changements d'état et indique les états de départ et d'arrivée.","Fusion : solide vers liquide. Solidification : liquide vers solide.",3],
["Quelle masse totale attend-on après la fusion ? Explique.","180 g. Dans un système fermé sans échange de matière, la masse se conserve lors du changement d'état.",3],
["Dessine ou décris un protocole de vérification et précise une source possible d'erreur.","Peser le même récipient fermé avant et après la fusion, avec la même balance sur une surface stable. Comparer les résultats. De l'eau perdue, une balance mal tarée ou une lecture imprécise peuvent fausser la mesure.",4]]);
atelier("6e","techno","Concevoir un porte-livres",25,
"Besoin : maintenir un livre ouvert sur une table de travail. Contraintes : stabilité, absence de bords coupants, transport simple, matériau disponible en classe. Travail de conception sur papier.",
[
["Formule le besoin et la fonction d'usage.","Besoin : garder les mains libres tout en lisant. Fonction d'usage : soutenir et maintenir le livre ouvert sur une table.",3],
["Propose deux solutions de conception et compare-les selon deux critères.","Ex. un support triangulaire en carton rigide avec rebord, ou un chevalet réglable. Comparer la stabilité et la facilité de rangement. Les choix doivent être justifiés, pas seulement nommés.",3],
["Décris un test qui permettrait de vérifier la stabilité du futur objet.","Placer dessus des livres de tailles différentes et observer s'il bascule ou glisse pendant une utilisation normale. Noter les résultats et modifier la base ou le rebord si nécessaire. Ne pas construire d'objet présentant des risques.",4]]);
atelier("6e","arts","Composer avec des formes et des couleurs",25,
"Matériel : papier, crayons ou feutres. Réalise deux compositions avec les mêmes trois formes géométriques (cercle, rectangle, triangle).",
[
["Dans la première composition, recherche la stabilité. Décris la disposition choisie.","Exemple : rectangle horizontal comme base, cercle centré, triangle équilibré au-dessus. La stabilité est obtenue par un placement équilibré et des directions horizontales ou verticales.",3],
["Dans la seconde, recherche le mouvement sans ajouter de forme. Explique deux changements.","Exemple : incliner le rectangle, décentrer le cercle, orienter le triangle vers un bord. La répétition de diagonales ou l'écart de tailles crée une direction visuelle.",3],
["Compare les deux compositions en utilisant composition, contraste et direction.","La première organise les formes autour d'un centre et limite les directions. La seconde privilégie des lignes obliques et des contrastes pour conduire le regard. Plusieurs réponses sont acceptables si l'effet est justifié à partir de la production.",4]]);
atelier("6e","musique","Décrire un paysage sonore",20,
"Description écrite : dans une cour, un oiseau produit des sons aigus et brefs ; un véhicule passe avec un bruit plus grave et progressivement plus intense ; une cloche laisse entendre un son qui se prolonge. Aucun fichier sonore n'est nécessaire.",
[
["Associe chaque description à deux paramètres du son.","Oiseau : hauteur aiguë et durée brève. Véhicule : hauteur plus grave et variation d'intensité. Cloche : durée prolongée, timbre identifiable si on la reconnaît.",3],
["Explique la différence entre hauteur et intensité.","La hauteur distingue notamment grave et aigu ; l'intensité caractérise la force du son. Un son peut devenir plus fort sans devenir plus aigu.",3],
["Décris un paysage sonore réel que tu peux observer sans équipement, ou inventorie les indications du texte. Distingue ce que tu entends de ce que tu supposes.","Exemple : j'entends un son bref et aigu plusieurs fois ; je suppose qu'il provient d'un oiseau. Préciser les paramètres observés et signaler l'origine comme hypothèse si elle n'a pas été vérifiée.",4]]);
atelier("6e","eps","Réussir un projet collectif",20,
"Situation pédagogique sur papier : dans un jeu de passes, l'équipe réussit 5 passes sur 10 lors du premier essai, puis 8 sur 10 après une modification du placement. Les règles et consignes de sécurité du professeur s'appliquent.",
[
["Calcule l'amélioration en nombre de passes et explique ce que l'observation montre.","8 − 5 = 3 passes réussies de plus sur 10. C'est une amélioration observée dans ces deux essais ; cela ne suffit pas à prouver la cause.",3],
["Propose deux comportements qui peuvent faciliter la coopération.","Se démarquer sans gêner les autres, regarder avant de passer, communiquer simplement, respecter les règles et encourager chaque partenaire.",3],
["Choisis un objectif vérifiable pour un troisième essai et précise comment l'observer.","Ex. réussir au moins 7 passes sur 10 avec participation de plusieurs partenaires. Un observateur compte les passes valides et note la répartition des échanges. Comparer en gardant les mêmes règles.",4]]);
atelier("6e","espagnol","Hola, me presento",20,
"Texto original: « Hola, me llamo Lucía. Tengo doce años y vivo en Valencia. Me gusta el dibujo. En mi mochila hay dos cuadernos y un libro. »",
[
["¿Cómo se llama? ¿Cuántos años tiene? ¿Dónde vive? Réponds en espagnol.","Se llama Lucía. Tiene doce años. Vive en Valencia.",3],
["Relève les articles de « dos cuadernos y un libro ». Mets un libro au pluriel et explique.","Un est l'article indéfini masculin singulier. Au pluriel : unos libros, ou libros avec un autre déterminant selon le contexte. Dos est un nombre, pas un article.",3],
["Rédige quatre phrases pour te présenter avec un prénom fictif si tu préfères, un âge, une ville et un goût.","Exemple : Me llamo Ana. Tengo once años. Vivo en Lyon. Me gusta la música. Critères : formules adaptées, conjugaison de tener et vivir, accord de gusta avec le complément.",4]]);
atelier("6e","allemand","Hallo! Mein Schulranzen",20,
"Originaltext: « Hallo, ich heiße Mia. Ich wohne in Berlin. In meiner Tasche sind ein Buch, zwei Hefte und ein Bleistift. Ich mag Sport. »",
[
["Wie heißt das Mädchen? Wo wohnt es? Réponds en allemand.","Sie heißt Mia. Sie wohnt in Berlin. On peut aussi répondre en reprenant le sujet das Mädchen : Es heißt Mia. Es wohnt in Berlin.",3],
["Associe les noms Buch, Heft, Bleistift à leur article défini au singulier.","das Buch, das Heft, der Bleistift. Les noms allemands prennent une majuscule.",3],
["Présente en quatre phrases un élève et deux objets de son sac.","Exemple : Ich heiße Ben. Ich wohne in Paris. Ich habe ein Buch und einen Bleistift. Ich mag Sport. Critères : phrases compréhensibles, verbes conjugués, majuscules des noms.",4]]);
atelier("6e","hda","Observer un édifice antique",25,
"Repères : le Parthénon, sur l'Acropole d'Athènes, est un temple construit au Ve siècle av. J.-C. Le Colisée de Rome est un amphithéâtre inauguré en 80 apr. J.-C. Ces édifices ont des fonctions et des formes différentes.",
[
["Situe les deux édifices dans le temps et l'espace.","Parthénon : Athènes, Grèce antique, Ve siècle av. J.-C. Colisée : Rome, Italie, époque impériale romaine, Ier siècle apr. J.-C.",3],
["Compare les fonctions d'un temple et d'un amphithéâtre.","Le temple est lié au culte religieux et à la vie de la cité ; l'amphithéâtre accueille des spectacles et des spectateurs. Leur organisation architecturale répond à ces usages différents.",3],
["Quels éléments faudrait-il observer sur des photographies ou des plans pour vérifier cette différence ?","Pour le temple : colonnes, espace du sanctuaire, implantation. Pour l'amphithéâtre : forme de l'arène, gradins, accès. Il faut identifier des éléments visibles et relier les observations aux fonctions historiques.",4]]);
atelier("6e","emi","Reconnaître une information fiable",20,
"Deux messages circulent : A annonce « La bibliothèque sera fermée vendredi » sans auteur ni date. B est une annonce datée affichée par la bibliothèque, précisant ses horaires. Il s'agit d'une situation simulée.",
[
["Lequel des deux messages offre le plus d'indices de fiabilité ? Pourquoi ?","B indique une source identifiable et une date, ce qui facilite la vérification. Cela ne garantit pas que toute information soit exacte ou encore à jour.",3],
["Donne trois éléments à rechercher avant de relayer l'annonce.","Auteur ou organisme, date de publication et canal officiel. On peut aussi comparer les horaires affichés sur place ou auprès de la bibliothèque.",3],
["Rédige une réponse responsable à une personne qui partage le message A.","Ex. « Je ne sais pas si cette annonce est à jour. Vérifions la date et les horaires sur le site ou auprès de la bibliothèque avant de la transmettre. » Ne pas transformer une incertitude en certitude.",4]]);
atelier("6e","evars","Respecter les limites et les émotions",20,
"Situation : durant une activité, un élève demande qu'on arrête de lui donner un surnom. D'autres trouvent le surnom amusant et continuent de l'utiliser.",
[
["Quelle demande l'élève exprime-t-il ?","Il exprime une limite : il ne veut plus être appelé par ce surnom. Le fait que d'autres trouvent cela amusant ne supprime pas sa demande.",3],
["Propose une réponse respectueuse de la part de ses camarades.","Cesser d'utiliser le surnom, employer le prénom ou une appellation acceptée et reconnaître que l'effet produit peut différer de l'intention.",3],
["Que peut faire un témoin si la situation continue ?","Soutenir l'élève sans l'exposer davantage, ne pas participer aux moqueries et demander l'aide d'un adulte de confiance. Éviter la confrontation agressive et la diffusion de messages privés.",4]]);
atelier("6e","methode","Apprendre une leçon sans la recopier",20,
"Leçon courte à travailler : une fraction représente un nombre de parts égales d'une unité ; le dénominateur fixe la taille des parts ; le numérateur indique combien de parts sont prises.",
[
["Lis le document, masque-le, puis reformule les trois idées avec tes propres mots.","Ex. Une fraction indique combien de parts identiques on prend. Le dénominateur indique le nombre de parts de l'unité ; le numérateur compte les parts utilisées.",3],
["Invente une question de vérification et donne sa réponse.","Ex. Dans 3/8, à quoi correspond le nombre 8 ? À la division de l'unité en huit parts égales. Toute question portant réellement sur le contenu avec une réponse correcte convient.",3],
["Prépare un plan de deux séances courtes de révision et un moyen de vérifier que tu as progressé.","Aujourd'hui : lire, masquer, reformuler, résoudre un exemple ; plus tard : répondre sans fiche et corriger. Une nouvelle question comparable permet de vérifier la mémorisation, plutôt que le seul temps passé.",4]]);
// CINQUIÈME
atelier("5e","maths","Organiser un séjour collectif",25,
"Scénario de calcul : 28 participants, transport 196 €, billets à 12 € chacun avec remise de 15 %, puis goûter à 3,50 € par personne. Le groupe dispose de 650 €.",
[
["Calcule le tarif individuel après remise et le total des billets.","12 × (1 − 0,15) = 10,20 €. Pour 28 personnes : 28 × 10,20 = 285,60 €.",3],
["Calcule les dépenses totales et compare-les au budget.","Goûter : 28 × 3,50 = 98 €. Total : 196 + 285,60 + 98 = 579,60 €. Reste : 650 − 579,60 = 70,40 €.",3],
["Quel est le coût moyen par participant ? Si le transport reste fixe, explique pourquoi les dépenses totales ne sont pas proportionnelles au nombre de participants.","579,60 ÷ 28 = 20,70 € par personne. Le transport est un coût fixe de 196 € : le coût total ne double pas quand le nombre de participants double. Les billets et goûters seuls sont proportionnels si les tarifs restent constants.",4]]);
atelier("5e","francais","Transformer et interpréter un récit",30,
"Texte original : « Chaque soir, Nora traversait le vieux pont. Un jeudi, un bruit étrange retentit sous les planches. Elle s'arrêta et murmura : “Je vais chercher de l'aide.” L'eau montait rapidement. »",
[
["Classe les verbes conjugués de la narration selon leur temps et explique leur valeur.","Traversait et montait : imparfait, habitude et description d'une action en cours. Retentit, s'arrêta, murmura : passé simple, événements du premier plan.",3],
["Réécris la dernière parole au discours indirect en commençant par « Elle murmura que… ».","Elle murmura qu'elle allait chercher de l'aide. Le pronom je devient elle et, dans ce contexte narratif au passé, vais chercher devient allait chercher.",3],
["Rédige un dénouement de 8 à 12 lignes en respectant les temps du récit et en introduisant un dialogue.","Exemple : Nora recula. Un pêcheur attendait sur la rive. « Le pont n'est plus sûr ! » cria-t-elle. L'homme appela les secours pendant qu'elle guidait les passants. Critères : suite cohérente, dialogue correctement ponctué, temps du récit et accords.",4]]);
atelier("5e","histoire","Comparer les mondes médiévaux",25,
"Repères : Justinien règne sur l'Empire byzantin de 527 à 565. Charlemagne est couronné empereur en 800. L'Hégire, départ de Mahomet de La Mecque vers Médine, date de 622 ; elle marque le début du calendrier musulman.",
[
["Place les trois repères sur une frise, dans l'ordre chronologique.","527–565, 622, 800. Orienter la frise vers les dates croissantes et indiquer les siècles (VIe, VIIe, VIIIe).",3],
["Identifie les ensembles politiques ou religieux concernés et un centre majeur pour chacun.","Empire byzantin : Constantinople ; monde carolingien : notamment Aix-la-Chapelle sous Charlemagne ; débuts de l'islam : La Mecque et Médine.",3],
["Explique pourquoi la Méditerranée médiévale est aussi un espace de contacts.","Des sociétés et pouvoirs différents se côtoient, échangent biens, savoirs et techniques et connaissent également des conflits. Les ports et routes relient les territoires ; un contact n'implique pas l'absence de tensions.",4]]);
atelier("5e","geo","Comprendre l'accès à une ressource",25,
"Scénario d'étude : village A dispose d'un réseau d'eau potable proche des logements ; village B partage un point d'eau éloigné et connaît des interruptions de distribution. Il ne s'agit pas de statistiques réelles.",
[
["Compare l'accès à l'eau dans les deux situations selon la distance et la continuité.","A bénéficie d'un accès proche et a priori plus régulier. B dépend d'un point éloigné et subit des interruptions, ce qui peut augmenter le temps consacré à l'approvisionnement.",3],
["Pourquoi l'existence d'eau dans une région ne garantit-elle pas un accès égal à l'eau potable ?","Il faut des infrastructures, un traitement adapté, une distribution, un entretien et des moyens économiques. La disponibilité physique et l'accessibilité au service sont deux questions distinctes.",3],
["Propose deux actions collectives et précise les informations nécessaires avant de choisir.","Ex. améliorer le réseau ou sécuriser un point d'eau proche. Il faudrait connaître les besoins, la qualité de l'eau, les coûts, les ressources et les capacités d'entretien. Une solution doit être adaptée au contexte.",4]]);
atelier("5e","emc","Solidarité et lutte contre les discriminations",20,
"Une association locale propose une activité ouverte à tous. Un groupe souhaite exclure une personne uniquement parce qu'elle est une fille ou un garçon.",
[
["Identifie le principe qui est mis en cause.","Le principe d'égalité et le refus des discriminations : exclure une personne uniquement en raison de son sexe ne constitue pas un critère pertinent pour une activité ouverte à tous.",3],
["Explique la différence entre traiter les personnes de manière égale et adapter un accueil.","L'égalité garantit les mêmes droits et l'absence d'exclusion arbitraire. Une adaptation peut permettre un accès effectif à des personnes ayant des besoins différents, sans diminuer leurs droits.",3],
["Propose une décision argumentée pour les organisateurs.","Maintenir l'accès à toutes et tous selon des critères objectifs liés à l'activité, rappeler les règles de respect et prévoir des aménagements nécessaires. Écouter les personnes concernées et faire appel à un adulte responsable en cas de difficulté.",4]]);
atelier("5e","anglais","A weekend trip",25,
"Original text: « Last Saturday, we travelled to York by train. We visited the city walls and had lunch in a small café. The weather was cold, but we enjoyed the trip. On Sunday, we stayed at home. »",
[
["Answer in English: Where did they go? How did they travel? What did they do on Sunday?","They went to York. They travelled by train. They stayed at home on Sunday.",3],
["Relève deux verbes réguliers et deux irréguliers au prétérit. Transforme « We visited the city walls » en question.","Réguliers : travelled, visited, stayed ou enjoyed. Irréguliers : had, was. Did we visit the city walls? Après did, la base verbale visit est utilisée.",3],
["Write 5–7 sentences about a past trip or an imagined day, including weather and one opinion.","Example: Last weekend, I went to a park. It was sunny. I played football with my cousins. We had a picnic. I enjoyed the afternoon because it was relaxing. Critères : prétérit, repères temporels et opinion justifiée.",4]]);
atelier("5e","svt","Comprendre les échanges d'une plante",25,
"Situation expérimentale simplifiée, sur papier : deux plantes comparables reçoivent la même quantité d'eau ; l'une est placée à la lumière, l'autre dans une obscurité prolongée. On compare leur développement.",
[
["Quel facteur est modifié ? Quels facteurs faut-il maintenir identiques ?","La lumière varie. Maintenir autant que possible la même espèce, taille initiale, eau, température, substrat et durée d'observation.",3],
["Formule une hypothèse expliquant pourquoi la plante éclairée peut se développer différemment.","La lumière est nécessaire à la photosynthèse : une plante chlorophyllienne produit de la matière organique à partir notamment d'eau et de dioxyde de carbone grâce à l'énergie lumineuse.",3],
["Comment présenter des observations sans inventer des résultats ?","Préparer un tableau avec dates, taille, nombre ou aspect des feuilles ; relever les valeurs réellement observées. Sur papier, indiquer uniquement des résultats attendus comme hypothèses, sans les faire passer pour des mesures.",4]]);
atelier("5e","physique","Analyser un circuit électrique",25,
"Modèle d'exercice : deux lampes sont d'abord placées sur une seule boucle, puis sur deux branches distinctes reliées aux mêmes bornes. Le courant de la branche principale du second montage est 0,50 A et celui d'une branche 0,18 A.",
[
["Nomme chaque type de montage et explique ce qui arrive si une lampe est retirée.","Premier montage : série, ouvrir la boucle interrompt le courant partout. Second : dérivation, l'autre branche peut rester alimentée si son circuit est fermé.",3],
["Calcule l'intensité dans la seconde branche du montage en dérivation.","Loi des nœuds : I = I1 + I2. I2 = 0,50 − 0,18 = 0,32 A.",3],
["Dessine les deux schémas avec des symboles usuels et explique un point de contrôle.","Le schéma série comporte une boucle et les lampes l'une après l'autre ; le schéma dérivation comporte deux branches aux mêmes nœuds. Vérifier la fermeture des boucles et la présence du générateur. Activité sur papier uniquement.",4]]);
atelier("5e","techno","Du besoin au système automatique",25,
"Un dispositif fictif éclaire une entrée lorsque la lumière extérieure est faible et qu'une présence est détectée. Un capteur de luminosité et un capteur de présence transmettent leurs informations à une unité de commande.",
[
["Identifie le besoin et les deux informations d'entrée.","Besoin : éclairer une zone au moment utile. Entrées : luminosité et présence.",3],
["Rédige une règle de décision sous la forme « si… alors… sinon… ».","Si la luminosité est faible ET qu'une présence est détectée, alors allumer ; sinon éteindre. Les deux conditions sont nécessaires dans ce cahier des charges.",3],
["Propose quatre tests, dont un de nuit sans présence, et précise le résultat attendu.","Faible lumière + présence : allumé ; faible lumière + absence : éteint ; forte lumière + présence : éteint ; forte lumière + absence : éteint. Tester chaque combinaison contrôle la logique ET.",4]]);
atelier("5e","arts","Créer une profondeur dans une image",25,
"Matériel : papier et crayon. Réalise un dessin simple d'une rue ou d'un couloir en utilisant des éléments proches et lointains.",
[
["Explique deux moyens de suggérer la profondeur sans construire une perspective précise.","Réduire la taille des objets lointains, superposer les formes ou placer certains éléments plus haut dans l'image selon le point de vue.",3],
["Place une ligne d'horizon et un point de fuite ; utilise des lignes convergentes pour représenter le sol.","Les lignes parallèles dans l'espace qui s'éloignent du spectateur peuvent converger vers le point de fuite. La ligne d'horizon correspond à la hauteur du regard dans cette représentation.",3],
["Compare le résultat à un dessin réalisé sans lignes de construction.","Décrire les différences observables : organisation des directions, cohérence des diminutions de taille et impression d'espace. Justifier un choix personnel plutôt que déclarer simplement que l'un est plus beau.",4]]);
atelier("5e","musique","Identifier une organisation rythmique",20,
"Description écrite : un ensemble suit une pulsation régulière. Un élément produit des événements courts espacés, un autre des événements plus longs. Le tempo est ensuite augmenté, sans changer l'ordre des événements.",
[
["Distingue pulsation, rythme et tempo.","La pulsation est le battement régulier de référence ; le rythme organise durées et silences ; le tempo mesure la vitesse de la pulsation.",3],
["Que change l'augmentation du tempo ? Que peut rester identique ?","La pulsation devient plus rapide et les événements s'enchaînent dans un temps plus court. L'ordre des événements et leurs proportions rythmiques peuvent rester identiques.",3],
["Décris comment comparer deux écoutes réelles proposées par un enseignant sans reproduire les morceaux.","Noter si le tempo paraît stable ou variable, si la pulsation est perceptible et si les événements sont courts ou longs ; donner des exemples chronologiques à partir de l'écoute, sans inventer d'observation.",4]]);
atelier("5e","eps","Lire un parcours d'orientation",20,
"Plan d'exercice : départ S, balises A, B et C. Les distances indiquées sont S–A 150 m, A–B 250 m, B–C 100 m, C–S 200 m. Le parcours encadré doit suivre les chemins autorisés.",
[
["Calcule la distance du parcours S–A–B–C–S.","150 + 250 + 100 + 200 = 700 m.",3],
["Quels repères vérifier avant de suivre une direction ?","Orienter le plan, localiser le départ et les balises, repérer un chemin identifiable et vérifier les limites et consignes de l'activité.",3],
["Propose une fiche d'observation pour apprécier la réussite sans se limiter au temps.","Noter l'ordre des balises, le respect du parcours autorisé, les erreurs de direction et la coopération éventuelle. La sécurité et le respect de l'environnement restent prioritaires.",4]]);
atelier("5e","espagnol","Mi barrio y mis costumbres",25,
"Texto original: « Vivo en un barrio tranquilo. Cerca de mi casa hay una plaza. La biblioteca está al lado de la plaza. Los sábados voy allí porque me gusta leer. Hoy estoy cansado, pero estoy contento. »",
[
["¿Dónde está la biblioteca? ¿Por qué va allí los sábados?","Está al lado de la plaza. Va allí porque le gusta leer.",3],
["Relève deux formes d'estar et une forme de gustar ; explique leur emploi.","Está et estoy : localisation de la bibliothèque et états de la personne. Me gusta : expression d'un goût ; le sujet grammatical est l'activité leer.",3],
["Décris un quartier en cinq phrases : lieu, deux équipements, habitude et goût.","Ex. Vivo en un barrio pequeño. Hay un parque. La escuela está cerca del parque. Los domingos camino allí. Me gusta estar al aire libre. Critères : hay/estar, repères spatiaux, présent.",4]]);
atelier("5e","allemand","Mein Alltag",25,
"Originaltext: « Heute gehe ich in die Schule. Ich habe einen Stift und ein Heft. Nach dem Unterricht spiele ich Fußball. Ich mag Mathe, aber ich mag keine langen Hausaufgaben. »",
[
["Was hat die Person? Was macht sie nach dem Unterricht?","Sie hat einen Stift und ein Heft. Nach dem Unterricht spielt sie Fußball.",3],
["Explique la forme einen Stift et transforme « Ich habe einen Stift » en phrase négative.","Stift est masculin, COD à l'accusatif : einen. Négation d'un nom indéfini : Ich habe keinen Stift.",3],
["Écris quatre phrases sur une journée et utilise un connecteur ou un complément en première position.","Ex. Morgens gehe ich zur Schule. Ich habe ein Buch. Nachmittags spiele ich Tennis. Ich mag Deutsch, aber ich mag keine Tests. Le verbe conjugué occupe la deuxième position dans les déclaratives principales.",4]]);
atelier("5e","hda","Comparer l'art roman et l'art gothique",25,
"Repères : l'architecture romane se développe notamment aux XIe et XIIe siècles. L'architecture gothique apparaît au XIIe siècle et se développe en Europe médiévale. On peut comparer des arcs en plein cintre et des arcs brisés, parmi d'autres caractéristiques.",
[
["Situe ces deux styles dans le temps sans les enfermer dans une date unique.","Le roman se développe avant et pendant les XIe–XIIe siècles ; le gothique apparaît au XIIe et se prolonge au-delà. Les styles coexistent selon les régions et les chantiers.",3],
["Décris les différences que l'on peut rechercher dans les arcs, les ouvertures et la structure.","Dans beaucoup d'édifices romans : arcs en plein cintre et murs massifs ; dans de nombreux édifices gothiques : arcs brisés, voûtes sur croisées d'ogives, grandes baies rendues possibles par des solutions structurelles. Ces indices doivent être observés, pas appliqués mécaniquement.",3],
["Explique le lien entre structure, lumière et fonction religieuse.","La structure permet de répartir les charges et d'ouvrir davantage les murs dans certaines constructions gothiques. Les vitraux éclairent et peuvent transmettre des récits ou des symboles religieux. L'analyse doit relier technique, effet visuel et usage.",4]]);
atelier("5e","emi","Protéger l'identité numérique",20,
"Situation : un groupe de discussion souhaite publier une photo prise pendant un atelier. Deux personnes apparaissent clairement et l'une ne souhaite pas être publiée.",
[
["Quelles informations personnelles l'image peut-elle révéler ?","Elle peut révéler l'apparence, le lieu ou le contexte de participation des personnes, selon ce qui est visible. Il faut éviter d'ajouter des informations identifiantes.",3],
["Comment agir si une personne refuse la publication ?","Ne pas publier l'image dans cette forme. Respecter le refus et demander quelles alternatives sont acceptables, par exemple choisir une autre photographie ne montrant pas cette personne.",3],
["Propose une règle de groupe pour prévenir la situation.","Demander l'accord des personnes concernées selon le cadre de l'activité, vérifier ce qui apparaît à l'image, ne pas publier de données privées et retirer ou signaler un contenu diffusé sans accord. En cas de doute, consulter l'adulte responsable.",4]]);
atelier("5e","evars","L'accord et le respect dans les relations",20,
"Situation : une personne accepte de participer à une activité au début, puis souhaite s'arrêter. Un camarade lui dit qu'elle n'a plus le droit de changer d'avis.",
[
["Explique pourquoi la personne peut exprimer un nouveau choix.","Un accord libre peut être retiré. Le consentement n'est pas définitif et ne doit pas être obtenu par pression.",3],
["Propose une réaction respectueuse.","Arrêter la sollicitation, écouter sans exiger d'explication et laisser la personne choisir une autre activité ou prendre du recul.",3],
["Distingue encouragement et pression à partir de deux exemples.","Encourager : proposer une aide sans imposer de poursuite. Faire pression : insister après un refus, culpabiliser ou menacer d'exclusion. En cas de difficulté durable, demander l'aide d'un adulte de confiance.",4]]);
atelier("5e","methode","Décoder une consigne complexe",20,
"Consigne de travail : « Compare les deux documents, relève un point commun et une différence, puis explique l'intérêt de chacun pour répondre à la question. »",
[
["Repère les verbes d'action et explique chacun.","Comparer : étudier ressemblances et différences selon des critères communs. Relever : extraire précisément un élément. Expliquer : montrer pourquoi ou comment un élément est utile.",3],
["Propose un plan de réponse en trois étapes.","1. Présenter un critère commun et le point commun. 2. Exposer une différence précise avec les références aux documents. 3. Expliquer l'utilité de chaque document pour la question.",3],
["Rédige une grille de relecture permettant de vérifier si la consigne est entièrement respectée.","Vérifier la présence de deux documents, d'un critère commun, d'une ressemblance, d'une différence et d'une explication pour chacun ; numéroter ou structurer clairement et ne pas inventer d'information.",4]]);
// QUATRIÈME
atelier("4e","maths","Vérifier une construction et un tarif",30,
"Scénario : un espace rectangulaire mesure 8 m sur 6 m. Pour couvrir le sol, un prestataire demande 60 € de déplacement et 15 € par m² ; un second demande 17 € par m² sans frais fixes.",
[
["Calcule l'aire et la diagonale du rectangle en justifiant la propriété utilisée.","A = 8 × 6 = 48 m². Dans le triangle rectangle formé par deux côtés et la diagonale d, Pythagore donne d² = 8² + 6² = 100 ; d = 10 m.",3],
["Calcule les deux prix pour 48 m² et choisis le moins cher.","A : 60 + 15 × 48 = 780 €. B : 17 × 48 = 816 €. Le premier est moins cher de 36 €.",3],
["Exprime les tarifs en fonction d'une aire x et résous l'égalité. Explique quand chaque offre est avantageuse.","A(x)=60+15x ; B(x)=17x. 60+15x=17x donne 60=2x puis x=30. Les prix sont égaux à 30 m². Pour x<30, B est moins cher ; pour x>30, A est moins cher.",4]]);
atelier("4e","francais","Le récit fantastique : entre réel et doute",30,
"Texte original : « À minuit, le miroir du salon me renvoya une image différente. Derrière mon reflet, je distinguais une silhouette qui n'était pas dans la pièce. Je me retournai : rien. Peut-être étais-je simplement fatigué. »",
[
["Relève deux éléments réalistes et un élément inquiétant. Explique leur opposition.","Salon, miroir, minuit ou reflet sont des éléments ordinaires. La silhouette visible dans le miroir mais absente de la pièce produit l'inquiétude et contraste avec ce cadre réaliste.",3],
["Relève une proposition relative et une expression de doute. Explique leur rôle.","« qui n'était pas dans la pièce » est relative, complète silhouette. « Peut-être » marque le doute et maintient l'hésitation entre une interprétation rationnelle et surnaturelle.",3],
["Rédige une suite de 10 à 15 lignes qui maintient l'hésitation jusqu'à la fin.","Exemple : le narrateur allume, ne trouve rien, croit entendre un bruit puis découvre une lumière venant de la fenêtre. La dernière observation reste ambiguë. Critères : point de vue interne, rythme, indices inquiétants, explication possible mais non certaine, langue cohérente.",4]]);
atelier("4e","histoire","Révolution et nouveaux principes",25,
"Repères historiques : les États généraux s'ouvrent en mai 1789 ; les privilèges sont abolis en août ; la Déclaration des droits de l'homme et du citoyen est adoptée le 26 août 1789 ; la République est proclamée en septembre 1792.",
[
["Remets les événements dans l'ordre et distingue 1789 de 1792.","États généraux, abolition des privilèges, Déclaration, proclamation de la République. 1789 ouvre les transformations révolutionnaires ; la République est proclamée en 1792.",3],
["Explique comment l'égalité en droits rompt avec certains principes de l'Ancien Régime.","La société d'ordres reposait sur des statuts et privilèges différents. L'égalité juridique proclamée remet en cause ces privilèges et affirme des droits communs.",3],
["Rédige un paragraphe nuancé : pourquoi ces principes ne garantissent-ils pas une égalité politique immédiate ?","La proclamation d'un principe n'est pas son application complète. Les droits politiques restent soumis à des conditions et les femmes sont exclues de la citoyenneté politique active ; l'esclavage colonial subsiste au début de la Révolution. Les transformations institutionnelles sont progressives et conflictuelles.",4]]);
atelier("4e","geo","Les réseaux de la mondialisation",25,
"Chaîne logistique pédagogique : des composants fabriqués dans plusieurs pays sont assemblés, transportés vers un port, puis acheminés par navire et distribués vers des magasins.",
[
["Identifie trois types d'espaces ou d'acteurs intervenant dans cette chaîne.","Usines de composants et d'assemblage, ports et transporteurs, plateformes logistiques et distributeurs. Chaque acteur réalise une fonction distincte.",3],
["Pourquoi les ports et les métropoles jouent-ils un rôle important dans ces échanges ?","Ils concentrent des infrastructures, des services, des connexions et des fonctions de commandement. Ils organisent les flux de marchandises, d'informations et de capitaux.",3],
["Propose un croquis de la chaîne de circulation et explique deux limites de cette organisation.","Représenter les sites de production et le port par des points, les flux par des flèches et les lieux de consommation par un autre figuré. Limites possibles : dépendance à des fournisseurs ou infrastructures, émissions du transport, conditions de travail. Relier chacune au fonctionnement de la chaîne.",4]]);
atelier("4e","emc","Liberté d'expression et débat public",20,
"Situation : lors d'un débat, un participant critique une idée proposée par un autre. Un second participant attaque personnellement son interlocuteur et diffuse une information privée.",
[
["Distingue critiquer une opinion et attaquer une personne.","Critiquer une opinion consiste à examiner ses arguments et à proposer une objection. Attaquer la personne vise son identité ou sa vie privée et détourne le débat du fond.",3],
["Propose deux règles permettant un débat respectueux.","S'appuyer sur des faits ou arguments, écouter et répondre à l'idée sans insulte ; ne pas diffuser d'informations privées ; respecter les règles communes.",3],
["Rédige une intervention de modération qui préserve l'expression des opinions.","Ex. « Tu peux expliquer pourquoi tu n'es pas d'accord avec cette proposition. En revanche, nous ne partageons pas d'informations privées et nous évitons les attaques personnelles. Revenons aux arguments. » L'objectif est un débat possible sans intimidation.",4]]);
atelier("4e","anglais","An unexpected event",25,
"Original text: « While I was waiting for the bus, my friend called me. She was walking home when she saw a lost dog. We decided to ask an adult for help. Later, the owner found the dog. »",
[
["Answer: What was the narrator doing? What did the friend see?","The narrator was waiting for the bus. The friend saw a lost dog.",3],
["Relève deux formes au past continuous et deux au simple past ; explique l'alternance.","Was waiting, was walking : actions en cours. Called, saw, decided, found : événements délimités. While et when organisent les relations temporelles.",3],
["Write a six-sentence story using when and while, then give one piece of advice with should.","Example: I was reading when my phone rang. My friend was cycling while I was at home. He told me about a problem. I called an adult. We waited together. You should ask for help when you need it. Critères : cohérence, formes -ing et auxiliaires, should + base verbale.",4]]);
atelier("4e","svt","Comprendre les limites des plaques",25,
"Repères scientifiques : les plaques lithosphériques se déplacent les unes par rapport aux autres. Les séismes et volcans sont souvent concentrés près de leurs limites. Une dorsale est une zone de divergence ; une zone de subduction est une zone de convergence.",
[
["Distingue divergence et convergence à partir du mouvement des plaques.","Divergence : plaques qui s'écartent ; convergence : plaques qui se rapprochent. En subduction, une plaque plonge sous une autre.",3],
["Pourquoi cartographier séismes et volcans aide-t-il à repérer les limites des plaques ?","Leur répartition non uniforme révèle des zones d'activité liées aux mouvements. L'alignement d'événements constitue un indice, à croiser avec d'autres données géologiques.",3],
["Réalise deux schémas légendés (dorsale et subduction) et explique un mécanisme à l'aide des flèches.","Dorsale : flèches opposées et création de lithosphère océanique. Subduction : flèches convergentes et plongement d'une plaque. Indiquer le sens des mouvements, sans représenter les plaques comme des objets immobiles.",4]]);
atelier("4e","physique","Calculer et interpréter des mesures électriques",25,
"Modèle d'un conducteur ohmique : R = 150 Ω. Les tensions fournies pour l'exercice sont 3 V, 6 V et 9 V. Aucun montage réel n'est demandé.",
[
["Calcule l'intensité correspondant à chaque tension en ampères et en milliampères.","I = U/R : 3/150 = 0,02 A = 20 mA ; 6/150 = 0,04 A = 40 mA ; 9/150 = 0,06 A = 60 mA.",3],
["Présente les résultats sous forme de tableau et explique la relation de proportionnalité.","Colonnes U (V) : 3, 6, 9. I (A) : 0,02, 0,04, 0,06. Le rapport U/I = 150 Ω est constant ; la tension et l'intensité sont proportionnelles dans ce modèle ohmique.",3],
["Si l'intensité vaut 0,05 A, calcule la tension, puis la puissance reçue.","U = R×I = 150×0,05 = 7,5 V. P = U×I = 7,5×0,05 = 0,375 W. Vérifier la cohérence : 7,5 V se situe entre 6 et 9 V.",4]]);
atelier("4e","techno","Tester un programme à seuil",25,
"Spécification d'un système pédagogique : un indicateur affiche « réviser » si le score est inférieur à 10 sur 20, sinon il affiche « acquis ». Le score doit appartenir à l'intervalle de 0 à 20.",
[
["Écris le pseudo-code de la décision, en traitant aussi les scores invalides.","Si score < 0 ou score > 20 : afficher erreur. Sinon, si score < 10 : afficher réviser. Sinon : afficher acquis.",3],
["Prépare un tableau de tests pour −1, 0, 9, 10, 20 et 21.","−1 erreur ; 0 réviser ; 9 réviser ; 10 acquis ; 20 acquis ; 21 erreur. Les valeurs 10 et 20 sont des limites importantes.",3],
["Explique pourquoi tester uniquement 5 et 15 est insuffisant.","Ces deux tests vérifient les cas courants mais pas l'égalité au seuil, les bornes ou les entrées invalides. Les tests limites permettent de repérer une confusion entre < et ≤ ou une absence de validation.",4]]);
atelier("4e","arts","Image, cadrage et point de vue",25,
"À partir d'une scène ordinaire (table, chaise, fenêtre), réalise trois croquis : plan large, gros plan et vue en plongée. Ne photographie pas de personne sans autorisation.",
[
["Décris ce que le plan large permet de montrer.","Il situe les objets dans leur environnement et indique leurs relations spatiales. Les détails d'un objet peuvent être moins perceptibles.",3],
["Explique l'effet produit par le gros plan ou la plongée.","Un gros plan isole un détail et attire l'attention. Une plongée adopte un point de vue situé au-dessus du sujet, modifiant la perception de l'espace et des formes.",3],
["Choisis un des cadrages pour raconter une histoire et justifie deux choix visuels.","Ex. un gros plan sur une chaise vide suggère l'absence ; un contraste lumineux peut renforcer cette idée. La réponse doit relier le cadrage, la composition et l'intention, sans imposer une interprétation unique.",4]]);
atelier("4e","musique","Comparer deux descriptions d'écoute",20,
"Description A : une seule ligne sonore domine, accompagnée discrètement. Description B : plusieurs lignes sont entendues simultanément, chacune conserve une certaine indépendance. Les deux descriptions sont pédagogiques.",
[
["Explique la différence de texture entre A et B.","A correspond à une mélodie dominante accompagnée. B évoque plusieurs lignes simultanées ; selon leur organisation, on peut parler de texture polyphonique.",3],
["Quels paramètres supplémentaires faudrait-il relever lors d'une écoute ?","Timbres, tempo, intensités, organisation des sections, variations et rôle des différentes lignes. Il faut relever des éléments réellement entendus.",3],
["Rédige une réponse comparative structurée, sans identifier une œuvre qui n'est pas fournie.","A présente un premier plan clair et un accompagnement ; B répartit l'attention entre plusieurs lignes. Cette différence modifie la densité perçue. L'absence d'enregistrement empêche de préciser les instruments ou le contexte.",4]]);
atelier("4e","eps","Améliorer une prestation collective",20,
"Situation d'observation : un groupe présente un enchaînement. Premier essai : départs décalés et transitions hésitantes. Deuxième essai : les départs sont mieux synchronisés, mais la fin reste imprécise.",
[
["Identifie deux critères observables et décris l'évolution.","Synchronisation des départs : amélioration au deuxième essai. Fluidité des transitions ou précision de la fin : encore à travailler. Décrire sans jugement sur les personnes.",3],
["Propose une méthode de travail collectif ciblée.","Isoler la transition finale, définir un repère commun et répéter la séquence dans le cadre prévu par le professeur. Comparer les essais avec les mêmes critères.",3],
["Conçois une mini-grille d'observation à trois critères et niveaux.","Ex. synchronisation, continuité, respect des consignes ; pour chaque critère : à reprendre, en cours, maîtrisé. Ajouter une observation précise et un objectif. La grille évalue la prestation, pas la valeur de l'élève.",4]]);
atelier("4e","espagnol","Un recuerdo de viaje",25,
"Texto original: « El verano pasado visité Sevilla con mi familia. Hacía mucho calor y las calles estaban llenas de gente. Una tarde entramos en un museo. Me gustó la visita porque aprendí cosas nuevas. »",
[
["¿Adónde fue la persona? ¿Qué hizo una tarde? ¿Por qué le gustó la visita?","Fue a Sevilla. Una tarde entró en un museo. Le gustó porque aprendió cosas nuevas.",3],
["Repère deux formes d'pretérito indefinido et deux d'imperfecto. Explique leur rôle.","Visité, entramos, gustó ou aprendí : événements délimités. Hacía, estaban : description du contexte et des états en cours.",3],
["Rédige cinq phrases sur un souvenir réel ou imaginaire en alternant les deux temps.","Ex. El año pasado fui a Granada. Hacía sol. Las calles estaban tranquilas. Visité un museo. Aprendí mucho. Critères : repères temporels et choix cohérent des temps.",4]]);
atelier("4e","allemand","Verabredungen und Regeln",25,
"Originaltext: « Morgen möchte ich mit Lina ins Kino gehen. Ich muss zuerst meine Hausaufgaben machen. Wenn ich fertig bin, können wir uns treffen, weil der Film um sechs beginnt. »",
[
["Was möchte die Person machen? Was muss sie zuerst machen?","Sie möchte mit Lina ins Kino gehen. Sie muss zuerst ihre Hausaufgaben machen.",3],
["Relève deux verbes modaux et explique la place de l'infinitif. Quel ordre observe-t-on après weil ?","Möchte, muss ou können. Dans la principale, le modal conjugué occupe la deuxième position et l'infinitif est généralement en fin de phrase. Après weil, beginnt est à la fin de la subordonnée.",3],
["Écris trois phrases : un projet avec möchten, une obligation avec müssen et une justification avec weil.","Ex. Ich möchte Fußball spielen. Ich muss zuerst lernen. Ich bleibe zu Hause, weil ich morgen einen Test habe. Critères : conjugaison, infinitif en fin de principale et verbe final dans la subordonnée.",4]]);
atelier("4e","hda","Observer les recherches impressionnistes",25,
"Repère historique : la première exposition du groupe qui sera appelé impressionniste se tient en 1874 à Paris. Les artistes explorent notamment la lumière, les variations atmosphériques et des scènes de la vie moderne. Pour une observation, utilise une reproduction autorisée choisie par l'enseignant ou une source muséale.",
[
["Situe le mouvement dans son contexte chronologique et cite deux thèmes ou préoccupations.","Seconde moitié du XIXe siècle ; lumière changeante, paysage, vie urbaine, loisirs et scènes ordinaires, selon les artistes et œuvres.",3],
["Quels éléments visuels faut-il observer pour étudier un tableau de ce courant ?","Touches de peinture, contrastes colorés, lumière, cadrage, composition et sujet. Il faut décrire les éléments réellement visibles, sans présumer une technique identique chez tous les artistes.",3],
["Explique pourquoi l'étude d'une œuvre associe description, contexte et interprétation.","La description fournit des preuves visuelles, le contexte situe les choix artistiques et l'interprétation relie ces choix à un effet. Une affirmation sur l'intention de l'artiste demande des sources ; on peut proposer une hypothèse argumentée.",4]]);
atelier("4e","emi","Vérifier un message viral",25,
"Situation : un message très partagé montre une photographie et affirme qu'elle a été prise la veille dans une ville précise, sans donner de crédit ni de lien vers une source originale.",
[
["Quelles informations manquent pour vérifier cette affirmation ?","Auteur ou organisme, date et lieu d'origine, contexte de prise de vue et source originale. Le nombre de partages n'établit pas l'authenticité.",3],
["Décris une démarche de vérification en trois étapes.","Rechercher la première publication et la date ; comparer les éléments visibles avec des sources fiables indépendantes ; rechercher l'image inversée ou consulter une source locale identifiable. Signaler les incertitudes.",3],
["Explique pourquoi une plateforme peut recommander un contenu sans qu'il soit fiable.","Les algorithmes de recommandation peuvent privilégier des signaux d'intérêt ou d'engagement. La visibilité ne prouve pas l'exactitude ; les preuves et la source doivent être examinées séparément.",4]]);
atelier("4e","evars","Vie privée et échanges numériques",20,
"Situation : une capture d'écran d'une conversation privée est transférée à un groupe sans accord. Une personne impliquée demande que le partage cesse.",
[
["Pourquoi ce partage pose-t-il un problème de respect de l'intimité ?","Une conversation destinée à un contexte limité peut contenir des informations personnelles. La diffusion non acceptée élargit l'accès et peut porter atteinte à la confiance ou au bien-être.",3],
["Propose une réaction responsable si tu reçois la capture.","Ne pas la retransmettre, ne pas participer aux commentaires humiliants et respecter la demande de la personne. Demander l'aide d'un adulte de confiance en cas de difficulté.",3],
["Rédige trois règles de groupe qui favorisent des relations numériques respectueuses.","Ex. demander l'accord avant de publier des contenus personnels ; respecter les refus ; ne pas exercer de pression ni diffuser de moqueries. Expliquer comment faire appel à une personne responsable si une règle est enfreinte.",4]]);
atelier("4e","methode","Construire une synthèse à partir de notes",25,
"Notes : « réseau de transports : relie les quartiers ; équipements : collège, bibliothèque, services ; inégalités d'accès : horaires, distance, coût ; amélioration : transports accessibles et horaires adaptés ». Sujet : expliquer ce qui facilite ou limite l'accès aux services.",
[
["Classe les notes en deux grandes idées et propose un titre pour chacune.","I. Des réseaux qui relient les habitants aux équipements. II. Des obstacles d'accès et des solutions possibles.",3],
["Rédige une phrase d'introduction répondant à la question.","L'accès aux services dépend à la fois de l'organisation du territoire et des conditions concrètes de déplacement.",3],
["Rédige une synthèse de 6 à 8 lignes à partir des notes, sans ajouter de chiffres inventés.","Les réseaux relient les quartiers aux équipements tels que le collège et la bibliothèque. Cependant, tous les habitants n'y accèdent pas dans les mêmes conditions : distance, horaires et coût influencent les déplacements. Des transports accessibles et adaptés aux besoins peuvent améliorer ces conditions. Critères : idées organisées, lien logique, fidélité aux notes.",4]]);
// TROISIÈME
atelier("3e","maths","Comparer des abonnements et interpréter des fonctions",30,
"Scénario : une salle propose un tarif A de 18 € fixes puis 4 € par séance ; un tarif B de 7 € par séance sans frais fixes. On note x le nombre entier positif ou nul de séances.",
[
["Exprime A(x) et B(x) et calcule les deux prix pour 4 puis 8 séances.","A(x)=18+4x, B(x)=7x. A(4)=34 €, B(4)=28 €. A(8)=50 €, B(8)=56 €. B est moins cher pour 4 séances et A pour 8.",3],
["Résous l'équation A(x)=B(x) et indique pour quel nombre entier de séances A devient strictement moins cher.","18+4x=7x, donc 18=3x et x=6. Les offres valent toutes deux 42 € à 6 séances. Si x>6, A est moins cher ; dès 7 séances entières.",3],
["Trace les représentations graphiques sur un repère adapté et explique le sens des coefficients et du point d'intersection.","A est affine, ordonnée à l'origine 18, pente 4. B est linéaire, ordonnée 0, pente 7. Placer par exemple (0;18) et (6;42) pour A, (0;0) et (6;42) pour B. Leur intersection (6;42) représente le seuil d'égalité des tarifs.",4]]);
atelier("3e","francais","Analyse et rédaction argumentée",35,
"Texte original : « Au journal du collège, Maya relisait son article. Elle avait trouvé beaucoup de messages contradictoires. Publier était facile ; vérifier demandait du temps. Elle décida de chercher le document original avant d'écrire. »",
[
["Explique le contraste entre publier et vérifier, en citant un passage. Quel regard le texte porte-t-il sur l'information ?","« Publier était facile ; vérifier demandait du temps » oppose la facilité de diffusion à l'effort de vérification. Le texte valorise la prudence et la recherche d'une source avant de publier.",3],
["Réécris les deux premières phrases au pluriel avec « Maya et Sam ». Justifie l'accord de trouvé.","Au journal du collège, Maya et Sam relisaient leur article (ou leurs articles). Ils avaient trouvé beaucoup de messages contradictoires. Le participe trouvé reste invariable avec avoir car le COD suit le verbe.",3],
["Sujet de réflexion : faut-il prendre du temps avant de partager une information ? Rédige une introduction, deux arguments illustrés et une conclusion.","Ex. La rapidité des échanges rend la vérification importante. D'abord, une information non vérifiée peut répandre une erreur : une photographie ancienne peut être présentée comme récente. Ensuite, vérifier les sources permet de distinguer les faits des commentaires. Cependant, toutes les informations ne demandent pas le même temps de recherche. Il faut ajuster la vérification à l'importance de l'affirmation. Critères : thèse, arguments distincts et exemples, nuance, conclusion et expression.",4]]);
atelier("3e","histoire","Comprendre la reconstruction démocratique en France",30,
"Repères historiques : le droit de vote et l'éligibilité des femmes sont reconnus en 1944. Les ordonnances d'octobre 1945 organisent la Sécurité sociale. La Constitution de 1946 institue la IVe République ; celle de 1958 fonde la Ve République.",
[
["Classe ces repères et explique l'intérêt de chacun pour l'histoire politique ou sociale.","1944 : élargissement des droits politiques des femmes ; 1945 : construction d'un système de protection sociale ; 1946 : IVe République ; 1958 : nouveau cadre institutionnel de la Ve République.",3],
["Explique la différence entre un droit politique et un droit social à l'aide de deux repères.","Le vote permet la participation à la vie politique ; la protection sociale organise des garanties face à certains risques. Ces droits sont distincts et contribuent à des formes différentes de citoyenneté et de solidarité.",3],
["Rédige un développement construit d'une quinzaine de lignes sur les transformations de la République entre la Libération et 1958. Donne au moins trois repères.","Une réponse contextualise la Libération, explique l'élargissement de la citoyenneté en 1944, la protection sociale en 1945, la reconstruction des institutions en 1946 puis la transition de 1958. Elle distingue continuités républicaines et changement constitutionnel. Les dates, exemples et liens logiques doivent être exacts.",4]]);
atelier("3e","geo","Analyser les mobilités et l'aménagement",30,
"Document pédagogique : un pôle urbain concentre gare, hôpital et emplois. Une couronne de communes accueille des logements ; de nombreux habitants se déplacent vers le pôle. Une ligne ferroviaire relie plusieurs communes, mais certaines disposent seulement d'une desserte routière.",
[
["Décris l'organisation de cet espace et identifie deux types de flux.","Pôle central concentrant emplois et équipements ; communes de couronne liées par des déplacements. Flux domicile-travail et flux vers les services, notamment santé et transports.",3],
["Explique pourquoi l'accessibilité varie selon les communes.","La proximité des équipements, la fréquence et le type de transport et la distance influencent l'accès. Une commune reliée au rail peut être mieux desservie, mais on doit aussi tenir compte des horaires, coûts et besoins.",3],
["Réalise un croquis structuré avec pôle, couronne, réseau et flux, puis propose une action d'aménagement argumentée.","Légende hiérarchisée : pôle, couronne, axes, déplacements. Une action possible est de renforcer la connexion des communes aux équipements, par une desserte intégrée ou des services de proximité. Justifier en fonction d'un obstacle identifié ; pas de chiffres inventés.",4]]);
atelier("3e","emc","Citoyenneté, institutions et décision",25,
"Situation : un groupe d'élèves souhaite proposer une amélioration des espaces publics de la commune. Il hésite entre transmettre une demande à la mairie, débattre avec des habitants et participer à une démarche associative.",
[
["Distingue représentation politique et engagement associatif.","La représentation politique repose sur des institutions et mandats définis par les règles démocratiques. Une association permet un engagement collectif autour d'un objet commun, sans se substituer automatiquement aux institutions.",3],
["Explique comment formuler une proposition utile aux acteurs locaux.","Identifier le besoin, recueillir des observations, proposer plusieurs solutions, préciser les contraintes et présenter une demande argumentée à l'autorité compétente.",3],
["Rédige une courte proposition citoyenne et explique comment prendre en compte des avis opposés.","Ex. améliorer l'accessibilité d'un équipement : décrire les obstacles, proposer une consultation et étudier des solutions avec les personnes concernées. Écouter les arguments adverses, vérifier les faits et décider dans le cadre des compétences et règles démocratiques.",4]]);
atelier("3e","anglais","Express an opinion on everyday choices",30,
"Original text: « Our school is discussing ways to reduce waste. Some students want reusable bottles, while others think the school should improve recycling first. I believe both actions can help, but we need clear information and practical solutions. »",
[
["Identify the two suggestions and explain the writer's opinion in English.","Some students suggest reusable bottles; others want better recycling. The writer thinks both can help, provided there is clear information and practical action.",3],
["Rewrite « The school should improve recycling » using the passive voice, and explain the meaning of should.","Recycling should be improved by the school. Should expresses advice or recommendation rather than certainty. Passive structure: modal + be + past participle.",3],
["Write 8–10 sentences presenting a proposal, a reason, an example and a counterargument. Use if and however.","Example: I think reusable bottles are useful because they may reduce single-use packaging. If the school provides refill points, students will have a practical alternative. However, recycling remains important. Both measures can be combined. Critères : opinion, arguments, exemple, nuance, cohérence grammaticale.",4]]);
atelier("3e","svt","ADN, environnement et phénotype",30,
"Situation expérimentale simplifiée : des plants d'une même variété sont cultivés dans deux conditions de lumière différentes. Les différences de croissance observées peuvent résulter des conditions du milieu. On ne dispose ici d'aucune analyse génétique.",
[
["Définis gène, allèle et phénotype.","Un gène est une portion d'ADN impliquée dans une fonction ou un caractère ; un allèle est une version d'un gène ; le phénotype désigne les caractères observables d'un individu.",3],
["Pourquoi les différences de taille ne prouvent-elles pas l'existence d'allèles différents ?","L'environnement, ici la lumière, peut modifier la croissance et donc le phénotype. Sans information génétique et contrôle des autres facteurs, les différences ne prouvent pas une origine génétique.",3],
["Propose un protocole comparatif et les données à relever, puis indique la limite de la conclusion.","Utiliser plusieurs plants comparables, modifier uniquement la lumière autant que possible, mesurer régulièrement la croissance et comparer les groupes. Les résultats renseignent sur l'effet de la condition testée ; ils ne permettent pas, seuls, de déterminer les allèles.",4]]);
atelier("3e","physique","Calculer une consommation et raisonner sur l'énergie",30,
"Scénario de calcul à puissance constante : appareil A, 1 200 W, fonctionne 20 minutes par jour ; appareil B, 90 W, fonctionne 4 heures par jour. Étude sur 30 jours. Tarif d'exercice : 0,25 €/kWh (valeur donnée, pas un tarif réel annoncé).",
[
["Convertis les puissances en kW et les durées quotidiennes en heures.","A : 1,2 kW et 20/60 = 1/3 h. B : 0,090 kW et 4 h.",3],
["Calcule l'énergie quotidienne puis mensuelle des deux appareils.","A : 1,2×1/3 = 0,4 kWh/j ; 12 kWh/mois. B : 0,09×4 = 0,36 kWh/j ; 10,8 kWh/mois. Total 22,8 kWh.",3],
["Estime le coût total et explique pourquoi la puissance seule ne suffit pas pour comparer la consommation.","22,8×0,25 = 5,70 €. L'énergie dépend du produit puissance × durée. Les deux appareils ont des durées très différentes, donc comparer seulement leurs puissances serait trompeur.",4]]);
atelier("3e","techno","Concevoir, programmer et tester un service",30,
"Projet sur papier : une borne de prêt de matériel doit vérifier qu'un objet est disponible, enregistrer le prêt si l'utilisateur est autorisé, puis mettre à jour le stock. Le système doit éviter de collecter des données inutiles.",
[
["Identifie les entrées, la règle de décision et les sorties.","Entrées : disponibilité et autorisation. Décision : autoriser le prêt seulement si les deux conditions sont satisfaites. Sorties : confirmation ou refus, mise à jour du stock si prêt accepté.",3],
["Rédige le pseudo-code et quatre cas de test.","Si stock>0 ET autorisé : stock=stock−1 et confirmation ; sinon refus sans modification. Cas : disponible/autorisé accepté ; disponible/non autorisé refusé ; indisponible/autorisé refusé ; indisponible/non autorisé refusé.",3],
["Propose deux exigences de protection des données et un indicateur de test de fiabilité.","Limiter les données aux informations nécessaires et restreindre les accès selon les rôles. Vérifier qu'aucun prêt refusé ne modifie le stock et que les prêts acceptés diminuent le stock exactement d'une unité. Utiliser des données de test, pas des données personnelles réelles.",4]]);
atelier("3e","arts","Concevoir une œuvre pour un lieu",30,
"Projet sur papier : concevoir une installation temporaire destinée à un espace scolaire (hall, bibliothèque ou cour). Elle doit dialoguer avec le lieu sans gêner la circulation. Aucun montage réel non encadré n'est demandé.",
[
["Choisis un lieu et formule une intention artistique précise.","Ex. dans la bibliothèque, rendre visible la diversité des parcours de lecture par des formes suspendues représentées sur le croquis. L'intention doit se relier au lieu et au public.",3],
["Réalise un croquis légendé avec matériaux envisagés, position et point de vue du spectateur.","Indiquer l'échelle approximative, les matériaux, l'implantation et le cheminement. Les contraintes d'accessibilité, de sécurité et d'autorisation restent des critères du projet.",3],
["Rédige un court commentaire critique : effet recherché, deux choix plastiques et une limite.","Ex. des formes de tailles variées invitent à changer de point de vue ; les contrastes guident le regard. Le lieu impose des limites de taille et de circulation. La justification relie clairement intention et choix.",4]]);
atelier("3e","musique","Interpréter une œuvre dans son contexte",25,
"Analyse sur papier, sans reproduction sonore : une œuvre destinée à une scène de théâtre peut accompagner une action, installer une atmosphère ou créer un contraste. Une écoute associée à un événement commémoratif peut également prendre un sens particulier selon le cadre d'utilisation.",
[
["Explique deux fonctions possibles de la musique dans un spectacle.","Soutenir une atmosphère ou une action, mettre en évidence une transition, créer un contraste ou accompagner l'expression d'un personnage. Le rôle dépend de l'œuvre et du contexte.",3],
["Distingue ce qu'on peut observer à l'écoute et ce qu'on doit documenter.","À l'écoute : timbres, tempo, intensités, organisation, contrastes. À documenter : auteur, date, commande, contexte historique, destination et réception. Ne pas inventer ce qui n'est pas fourni.",3],
["Construis un plan d'analyse comparée de deux œuvres choisies par le professeur.","1. Présenter les œuvres à partir de sources autorisées. 2. Comparer les paramètres et l'organisation réellement observés. 3. Relier les différences aux fonctions et contextes documentés. 4. Conclure en répondant à une question commune.",4]]);
atelier("3e","eps","Analyser un projet tactique",25,
"Situation pédagogique : dans un jeu collectif, une équipe réussit 6 actions sur 15, puis 10 sur 15 après avoir modifié sa répartition de l'espace. Les règles, rôles et conditions de jeu restent ceux fixés par le professeur.",
[
["Calcule les deux taux de réussite et leur différence en points de pourcentage.","6/15=40 %. 10/15≈66,7 %. L'augmentation est d'environ 26,7 points de pourcentage, pas de 26,7 % du résultat initial.",3],
["Propose une explication tactique et précise pourquoi elle reste une hypothèse.","Une meilleure occupation de l'espace peut créer plus d'options et de coordination. Mais les adversaires, le hasard ou la difficulté des actions peuvent contribuer ; il faut d'autres observations comparables.",3],
["Construis un projet de réinvestissement avec un objectif et deux indicateurs.","Ex. améliorer la disponibilité des partenaires et maintenir une coopération équilibrée. Indicateurs : actions réussies sur tentatives et nombre d'options de passe disponibles. Observer sans dévaloriser les personnes et respecter les consignes.",4]]);
atelier("3e","espagnol","Debatir sobre un proyecto escolar",30,
"Texto original: « En mi opinión, la escuela debería ofrecer más actividades culturales. Si hubiera una biblioteca más grande, muchos estudiantes podrían leer y trabajar mejor. Sin embargo, también necesitamos espacios tranquilos. »",
[
["¿Qué propone la persona y qué necesidad adicional menciona?","Propone más actividades culturales y una biblioteca más grande; también menciona la necesidad de espacios tranquilos.",3],
["Relève deux conditionnels et explique la construction « si hubiera… podrían… ».","Debería et podrían sont au conditionnel. Si hubiera (imparfait du subjonctif) exprime une hypothèse ; podrían exprime la conséquence hypothétique.",3],
["Rédige cinq à huit phrases argumentées proposant une amélioration du collège, avec une opinion, un conditionnel, un connecteur et une nuance.","Ex. En mi opinión, sería útil organizar talleres. Los estudiantes podrían aprender juntos porque compartirían sus ideas. Si hubiera más tiempo, participarían más personas. Sin embargo, hay que respetar los horarios. Critères : argumentation, conditionnel, cohérence des temps.",4]]);
atelier("3e","allemand","Meinung, Zukunft und Begründung",30,
"Originaltext: « Unsere Schule plant ein neues Projekt. Ich finde, dass wir mehr Bücher gemeinsam lesen sollten. Wenn wir Zeit haben, werden wir eine Ausstellung machen. Einige Schüler möchten lieber einen Film besprechen. »",
[
["Was schlägt die Person vor? Was möchten einige andere Schüler?","Sie schlägt vor, mehr Bücher gemeinsam zu lesen. Einige andere Schüler möchten lieber einen Film besprechen.",3],
["Explique la place du verbe dans la subordonnée introduite par dass, puis repère une forme du futur.","Dans dass wir mehr Bücher gemeinsam lesen sollten, le verbe conjugué sollten vient à la fin. Werden wir eine Ausstellung machen est un futur avec werden conjugué et infinitif machen.",3],
["Rédige quatre à six phrases pour proposer une activité, justifier ton avis et mentionner un autre choix.","Ex. Ich finde, dass ein Theaterprojekt interessant ist. Wir können zusammenarbeiten, weil wir verschiedene Ideen haben. Nächsten Monat werden wir darüber sprechen. Manche Schüler möchten lieber Sport machen. Critères : opinion, connecteurs, ordre des mots, prise en compte d'une alternative.",4]]);
atelier("3e","hda","Art et mémoire : construire une analyse",25,
"Repère : un monument commémoratif, une œuvre de musée ou une installation publique peut participer à la transmission d'une mémoire collective. Les monuments aux morts réalisés après la Première Guerre mondiale illustrent cet usage de l'art dans l'espace public.",
[
["Distingue œuvre d'art et document historique sans les opposer systématiquement.","Une œuvre possède des choix plastiques et une fonction artistique ; elle peut aussi être une source historique sur sa production, son époque ou sa réception. Son interprétation nécessite de distinguer observation et contexte.",3],
["Quels éléments relever devant un monument commémoratif ?","Lieu, matériaux, dimensions, symboles, inscriptions, date, personnes ou événements commémorés et organisation de l'espace. Vérifier l'identification grâce à des sources.",3],
["Rédige un plan d'analyse répondant à « Comment une œuvre transmet-elle une mémoire ? ».","Présenter et contextualiser l'œuvre, décrire ses formes et inscriptions, interpréter leurs effets sur le public, puis analyser la fonction de mémoire. La conclusion relie les choix artistiques au contexte documenté, sans attribuer d'intention non vérifiée.",4]]);
atelier("3e","emi","Utiliser des sources et vérifier une réponse d'IA",25,
"Situation : un outil génère une réponse contenant un chiffre, une citation et un titre d'article. Il ne donne pas de lien vers les sources et l'élève souhaite utiliser ce texte dans un exposé.",
[
["Repère trois éléments qu'il faut vérifier.","Le chiffre (origine, date, méthode), la citation (texte exact, auteur et contexte), le titre d'article (existence réelle et publication). Une réponse générée peut comporter des erreurs.",3],
["Décris une démarche de recherche et de citation responsable.","Rechercher des sources originales ou institutionnelles identifiables, comparer les affirmations indépendamment et noter titre, organisme, date et lien. Citer les sources effectivement consultées, pas des références générées non vérifiées.",3],
["Explique comment utiliser l'IA sans lui déléguer entièrement le travail.","S'en servir pour proposer un plan ou des questions, puis vérifier les faits, reformuler avec ses propres mots et suivre les consignes de l'enseignant sur la déclaration de l'aide utilisée. Ne pas entrer d'informations personnelles.",4]]);
atelier("3e","evars","Respect, consentement et soutien",20,
"Situation : une personne reçoit des sollicitations insistantes alors qu'elle a déjà refusé. Un proche remarque qu'elle semble mal à l'aise et veut l'aider.",
[
["Qu'est-ce qui distingue un accord libre d'une réponse obtenue sous pression ?","Un accord libre est exprimé sans menace, culpabilisation ni contrainte et peut être retiré. Une réponse obtenue par pression ne manifeste pas nécessairement une volonté libre.",3],
["Propose une façon respectueuse pour le proche d'apporter son soutien.","Écouter sans juger, ne pas forcer la personne à raconter, respecter sa vie privée et proposer de l'accompagner vers un adulte ou professionnel de confiance si nécessaire.",3],
["Explique pourquoi le silence, une relation préalable ou un ancien accord ne suffisent pas à présumer le consentement.","L'accord porte sur une situation donnée et peut changer. Le silence ne permet pas de présumer une volonté claire. Une relation ou un accord antérieur ne remplace pas le respect des limites exprimées maintenant.",4]]);
atelier("3e","methode","Corriger un brevet blanc et planifier ses révisions",25,
"Après un entraînement, un élève constate trois difficultés : en mathématiques, il a oublié de justifier une propriété ; en français, il a mal géré le temps de rédaction ; en histoire-géographie, il a cité un document sans l'expliquer. Ce diagnostic est un exemple pédagogique.",
[
["Classe chaque difficulté : connaissance, méthode, lecture de consigne, gestion du temps ou rédaction.","Mathématiques : méthode de justification ; français : gestion du temps et éventuellement préparation de rédaction ; histoire-géographie : méthode d'analyse et rédaction. Les catégories peuvent se combiner si la cause est expliquée.",3],
["Construis trois objectifs vérifiables pour les prochaines séances.","Maths : justifier correctement deux propriétés avec leurs hypothèses. Français : rédiger un texte dans un temps fixé en gardant un temps de relecture. HG : expliquer deux citations de documents à l'aide de connaissances.",3],
["Explique comment vérifier les progrès sans consulter le corrigé pendant l'exercice.","Réaliser de nouvelles questions comparables en autonomie, puis comparer aux corrections et aux critères. Noter les erreurs restantes et programmer une nouvelle vérification espacée. Le score seul ne permet pas d'identifier les causes.",4]]);
