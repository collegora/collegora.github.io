// Sujets originaux d’entraînement au format session 2027, sans affiliation institutionnelle.
const DNB_SOURCE="https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2623228N";
const EXAMS=[
 {
  "id": "mat-a",
  "title": "Mathématiques — sujet A",
  "duration": "2 h",
  "scale": "20 points",
  "intro": "Partie 1 : 20 min sans calculatrice. Partie 2 : 1 h 40, calculatrice autorisée. Justifier les réponses de la partie 2. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "Partie 1 — Automatismes",
    "duration": "20 min · sans calculatrice",
    "points": 6,
    "items": [
     {
      "q": "Calculer −7 + 12.",
      "pts": 0.5,
      "a": "5."
     },
     {
      "q": "Calculer 3/4 + 1/8.",
      "pts": 0.5,
      "a": "6/8 + 1/8 = 7/8."
     },
     {
      "q": "Donner 15 % de 80.",
      "pts": 0.5,
      "a": "12."
     },
     {
      "q": "Écrire 0,00032 en notation scientifique.",
      "pts": 0.5,
      "a": "3,2 × 10⁻⁴."
     },
     {
      "q": "Développer 3(x − 4).",
      "pts": 0.5,
      "a": "3x − 12."
     },
     {
      "q": "Résoudre 2x + 5 = 17.",
      "pts": 0.5,
      "a": "x = 6."
     },
     {
      "q": "Convertir 2,5 km en mètres.",
      "pts": 0.5,
      "a": "2 500 m."
     },
     {
      "q": "Donner la médiane de 2 ; 5 ; 6 ; 10 ; 12.",
      "pts": 0.5,
      "a": "6."
     },
     {
      "q": "Un dé équilibré à six faces est lancé. Probabilité d'obtenir un nombre pair ?",
      "pts": 0.5,
      "a": "3/6 = 1/2."
     },
     {
      "q": "Calculer 5² − 3².",
      "pts": 0.5,
      "a": "25 − 9 = 16."
     },
     {
      "q": "Si f(x) = 4x − 1, calculer f(3).",
      "pts": 0.5,
      "a": "11."
     },
     {
      "q": "Aire d'un triangle de base 8 cm et de hauteur 5 cm ?",
      "pts": 0.5,
      "a": "20 cm²."
     }
    ],
    "mediaKey": "exam:mat-a:0"
   },
   {
    "title": "Partie 2 — Exercice 1 : aménager un jardin",
    "points": 3,
    "document": "Un jardin rectangulaire ABCD mesure AB = 12 m et BC = 9 m. Une allée sera tracée le long de la diagonale AC. Le gazon couvre 75 % de la surface. Les sacs de graines permettent chacun de couvrir 20 m².",
    "items": [
     {
      "q": "Calculer AC et justifier.",
      "pts": 1,
      "a": "ABC rectangle en B : AC² = 12² + 9² = 225 ; AC = 15 m."
     },
     {
      "q": "Calculer l'aire engazonnée.",
      "pts": 1,
      "a": "12 × 9 × 0,75 = 81 m²."
     },
     {
      "q": "Déterminer le nombre minimal de sacs à acheter.",
      "pts": 1,
      "a": "81/20 = 4,05 ; il faut 5 sacs entiers."
     }
    ],
    "mediaKey": "exam:mat-a:1"
   },
   {
    "title": "Exercice 2 : tarifs de transport",
    "points": 3,
    "document": "Offre A : 2,40 € par trajet. Offre B : abonnement de 12 € puis 1,20 € par trajet. On note x le nombre entier de trajets.",
    "items": [
     {
      "q": "Exprimer les coûts A(x) et B(x).",
      "pts": 1,
      "a": "A(x)=2,4x ; B(x)=12+1,2x."
     },
     {
      "q": "Déterminer le nombre de trajets pour lequel les offres sont au même prix.",
      "pts": 1,
      "a": "2,4x=12+1,2x ; 1,2x=12 ; x=10."
     },
     {
      "q": "Quelle offre choisir pour 18 trajets ? Chiffrer l'économie.",
      "pts": 1,
      "a": "A=43,20 €, B=33,60 € ; B économise 9,60 €."
     }
    ],
    "mediaKey": "exam:mat-a:2"
   },
   {
    "title": "Exercice 3 : enquête de lecture",
    "points": 3,
    "document": "Nombre de livres lus en un mois : 0, 1, 2, 3, 4. Effectifs respectifs : 3, 7, 9, 6, 5.",
    "items": [
     {
      "q": "Calculer l'effectif total et la moyenne.",
      "pts": 1,
      "a": "30 personnes ; (0×3+1×7+2×9+3×6+4×5)/30=63/30=2,1."
     },
     {
      "q": "Déterminer la médiane.",
      "pts": 1,
      "a": "Les 15e et 16e valeurs appartiennent au groupe 2 ; médiane 2."
     },
     {
      "q": "Probabilité qu'une personne tirée au hasard ait lu au moins 3 livres.",
      "pts": 1,
      "a": "(6+5)/30=11/30."
     }
    ],
    "mediaKey": "exam:mat-a:3"
   },
   {
    "title": "Exercice 4 : citerne et programme",
    "points": 3,
    "document": "Une citerne cylindrique a un rayon intérieur de 0,5 m et une hauteur de 1,6 m. V = πr²h. 1 m³ = 1 000 L. Une pompe débite 18 L/min. Programme : mettre volume à 0 ; mettre minutes à 0 ; répéter jusqu'à volume ≥ 500 : ajouter 18 à volume ; ajouter 1 à minutes.",
    "items": [
     {
      "q": "Calculer le volume en litres, arrondi à l'unité.",
      "pts": 1,
      "a": "π × 0,5² × 1,6=0,4π m³ ≈ 1 257 L."
     },
     {
      "q": "Déterminer le nombre de répétitions du programme et le volume final.",
      "pts": 1,
      "a": "27×18=486 ; 28×18=504. 28 répétitions, 504 L."
     },
     {
      "q": "Combien de minutes entières au maximum peut-elle pomper sans débordement à partir d'une citerne vide ?",
      "pts": 1,
      "a": "1 256,637…/18 ≈ 69,81 ; 69 minutes entières."
     }
    ],
    "mediaKey": "exam:mat-a:4"
   },
   {
    "title": "Qualité de la rédaction",
    "points": 2,
    "items": [
     {
      "q": "Évaluation transversale de la partie 2 : présenter les calculs, unités, justifications et conclusions.",
      "pts": 2,
      "a": "1 point : démarche lisible et notations correctes ; 1 point : justification et conclusions en contexte. Ne pas compter deux fois une même erreur.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:mat-a:5"
   }
  ]
 },
 {
  "id": "mat-b",
  "title": "Mathématiques — sujet B",
  "duration": "2 h",
  "scale": "20 points",
  "intro": "Partie 1 : 20 min sans calculatrice. Partie 2 : 1 h 40, calculatrice autorisée. Justifier les réponses de la partie 2.",
  "parts": [
   {
    "title": "Partie 1 — Automatismes",
    "points": 6,
    "duration": "20 min",
    "items": [
     {
      "q": "Calculer −4 × (−6).",
      "pts": 0.5,
      "a": "24."
     },
     {
      "q": "Simplifier 42/56.",
      "pts": 0.5,
      "a": "3/4."
     },
     {
      "q": "Augmenter 50 de 20 %.",
      "pts": 0.5,
      "a": "60."
     },
     {
      "q": "Calculer 10³ × 10⁻⁵.",
      "pts": 0.5,
      "a": "10⁻²."
     },
     {
      "q": "Factoriser 7x + 21.",
      "pts": 0.5,
      "a": "7(x+3)."
     },
     {
      "q": "Résoudre x/3 = 7.",
      "pts": 0.5,
      "a": "21."
     },
     {
      "q": "Convertir 450 cL en L.",
      "pts": 0.5,
      "a": "4,5 L."
     },
     {
      "q": "Étendue de 4 ; 8 ; 9 ; 13 ?",
      "pts": 0.5,
      "a": "9."
     },
     {
      "q": "Calculer √81.",
      "pts": 0.5,
      "a": "9."
     },
     {
      "q": "Donner l'image de −2 par g(x)=x²+1.",
      "pts": 0.5,
      "a": "5."
     },
     {
      "q": "Un sac contient trois jetons rouges et deux bleus. Probabilité de bleu ?",
      "pts": 0.5,
      "a": "2/5."
     },
     {
      "q": "Un angle droit mesure combien de degrés ?",
      "pts": 0.5,
      "a": "90°."
     }
    ],
    "mediaKey": "exam:mat-b:0"
   },
   {
    "title": "Partie 2 — Exercice 1 : maquette",
    "points": 3,
    "document": "Triangle ABC : AB=8 cm, AC=10 cm, BC=6 cm. M appartient à [AB], AM=4,8 cm. N appartient à [AC], MN est parallèle à BC.",
    "items": [
     {
      "q": "Montrer que ABC est rectangle.",
      "pts": 1,
      "a": "8²+6²=100=10² ; réciproque de Pythagore, angle B droit."
     },
     {
      "q": "Calculer AN.",
      "pts": 1,
      "a": "Thalès : AN/10=4,8/8=0,6 ; AN=6 cm."
     },
     {
      "q": "Calculer MN puis l'aire du triangle AMN.",
      "pts": 1,
      "a": "MN=6×0,6=3,6 cm ; AMN rectangle en M ; aire=4,8×3,6/2=8,64 cm²."
     }
    ],
    "mediaKey": "exam:mat-b:1"
   },
   {
    "title": "Exercice 2 : étude énergétique",
    "points": 3,
    "document": "Un appareil consomme 0,8 kWh chaque jour. Le prix retenu pour l'exercice est 0,25 €/kWh. Un nouveau modèle réduit de 35 % la consommation. On considère une année de 365 jours.",
    "items": [
     {
      "q": "Calculer la consommation annuelle de l'ancien appareil.",
      "pts": 1,
      "a": "0,8×365=292 kWh."
     },
     {
      "q": "Calculer celle du nouveau modèle.",
      "pts": 1,
      "a": "292×0,65=189,8 kWh."
     },
     {
      "q": "Économie annuelle à ce tarif ?",
      "pts": 1,
      "a": "(292−189,8)×0,25=25,55 €."
     }
    ],
    "mediaKey": "exam:mat-b:2"
   },
   {
    "title": "Exercice 3 : deux expressions",
    "points": 3,
    "document": "On considère A(x)=(x+5)(x−2) et B(x)=x²+3x−10.",
    "items": [
     {
      "q": "Développer A(x).",
      "pts": 1,
      "a": "x²−2x+5x−10=x²+3x−10."
     },
     {
      "q": "Résoudre A(x)=0.",
      "pts": 1,
      "a": "Produit nul : x+5=0 ou x−2=0 ; x=−5 ou x=2."
     },
     {
      "q": "Calculer B(−3) et interpréter.",
      "pts": 1,
      "a": "9−9−10=−10 ; l'image de −3 est −10."
     }
    ],
    "mediaKey": "exam:mat-b:3"
   },
   {
    "title": "Exercice 4 : parcours et probabilité",
    "points": 3,
    "document": "Une course comporte 3,6 km parcourus en 24 min. On distribue au hasard une carte parmi 8 cartes bleues, 5 vertes et 7 jaunes, puis, indépendamment, on lance une pièce équilibrée.",
    "items": [
     {
      "q": "Calculer la vitesse moyenne en km/h.",
      "pts": 1,
      "a": "24/60=0,4 h ; 3,6/0,4=9 km/h."
     },
     {
      "q": "Probabilité d'une carte verte ?",
      "pts": 1,
      "a": "5/20=1/4."
     },
     {
      "q": "Probabilité d'une carte verte et de pile ?",
      "pts": 1,
      "a": "Indépendance : 1/4×1/2=1/8."
     }
    ],
    "mediaKey": "exam:mat-b:4"
   },
   {
    "title": "Qualité de la rédaction",
    "points": 2,
    "items": [
     {
      "q": "Évaluation transversale : présentation, unités et justifications.",
      "pts": 2,
      "a": "1 point pour la lisibilité et les notations ; 1 point pour les justifications et conclusions en contexte.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:mat-b:5"
   }
  ]
 },
 {
  "id": "fra-a",
  "title": "Français — sujet A",
  "duration": "3 h",
  "scale": "100 points (note ramenée sur 20)",
  "intro": "Grammaire et compréhension : 1 h 10. Dictée : 20 min. Rédaction : 1 h 30. Texte inédit écrit pour COLLÉGORA, sans auteur réel attribué. Répondre par des phrases et citer le texte lorsque demandé.",
  "parts": [
   {
    "title": "Travail sur le texte : compréhension et compétences linguistiques",
    "duration": "1 h 10",
    "points": 50,
    "document": "Le carnet abandonné — récit original\n\n[1] Le dernier vendredi de juin, Lina quitta le collège plus tard que d'habitude. La cour s'était vidée ; un ballon oublié roulait doucement contre le mur. Elle avait promis de rendre les clés de la salle où les élèves préparaient leur exposition sur le quartier. Depuis trois mois, chacun avait interrogé un habitant, retrouvé une photographie ou dessiné une rue. Lina, elle, n'avait presque rien présenté : elle pensait que sa propre histoire n'intéresserait personne.\n\n[2] En refermant la porte, elle aperçut sous une chaise un petit carnet bleu. Les pages, cornées, portaient des dates et des noms de rues. Au milieu, quelques mots l'arrêtèrent : « Ici, autrefois, on se retrouvait pour réparer les vélos. » La phrase n'avait rien d'extraordinaire. Pourtant, elle imagina les mains tachées de graisse, les conversations, les disputes aussi, puis les rires qui devaient suivre.\n\n[3] Elle ouvrit la fenêtre. La rue était la même que le matin : les autobus, la boulangerie, les passants pressés. Mais quelque chose avait changé dans son regard. Derrière chaque façade, elle devinait désormais des voix, des souvenirs, des aventures minuscules. Elle se demanda pourquoi elle attendait toujours qu'un événement exceptionnel arrive pour commencer à écrire.\n\n[4] Le lendemain, elle revint devant la boulangerie avec des feuilles et un crayon. Elle demanda au commerçant s'il accepterait de raconter ses premiers jours dans le quartier. Il hésita, puis sortit une vieille photographie qu'il conservait dans un tiroir. Ce n'était pas un document spectaculaire : on y voyait trois personnes assises devant une vitrine. Mais le boulanger lui expliqua que ces personnes lui avaient donné du courage lorsqu'il avait ouvert sa boutique.\n\n[5] À la rentrée, Lina déposa son carnet sur la table de la salle. Elle n'avait pas trouvé de trésor, ni découvert un secret dont parleraient les journaux. Elle avait seulement appris à écouter. Et, lorsqu'un élève lui demanda s'il pouvait emprunter ses notes, elle lui répondit qu'il ferait mieux d'ajouter les siennes. Le carnet bleu ne lui appartenait plus tout à fait : il était devenu un point de départ.",
    "items": [
     {
      "q": "Situer l'action du premier paragraphe et présenter le projet des élèves.",
      "pts": 4,
      "a": "Dernier vendredi de juin, au collège après la sortie ; exposition sur le quartier, témoignages, photographies ou dessins. 2 pts lieu/moment, 2 projet."
     },
     {
      "q": "Pourquoi Lina a-t-elle peu contribué au projet ? Citer un passage.",
      "pts": 4,
      "a": "Elle juge sa propre histoire insignifiante ; « elle pensait que sa propre histoire n'intéresserait personne ». 2 explication, 2 citation."
     },
     {
      "q": "Décrire le contenu du carnet et l'effet qu'il produit.",
      "pts": 5,
      "a": "Dates, noms de rues et souvenir de l'atelier de vélos (2) ; imagination des habitants et de leur vie quotidienne (3)."
     },
     {
      "q": "Expliquer le contraste dans le paragraphe 3 : la rue n'a pas changé, mais le regard de Lina oui.",
      "pts": 5,
      "a": "Les objets restent les mêmes (2) ; Lina les perçoit comme traces de vies et de souvenirs, et trouve un sujet d'écriture dans l'ordinaire (3)."
     },
     {
      "q": "Quel rôle le boulanger joue-t-il dans l'évolution de Lina ?",
      "pts": 4,
      "a": "Il accepte de raconter un souvenir et montre une photographie (2) ; il confirme que des gestes simples peuvent être importants (2)."
     },
     {
      "q": "Interpréter les deux dernières phrases à l'aide de l'ensemble du récit.",
      "pts": 6,
      "a": "Le carnet devient une œuvre collective (2), Lina encourage d'autres voix (2), et l'écoute ouvre un projet continu (2)."
     },
     {
      "q": "Dans « les élèves préparaient leur exposition », identifier le sujet, le verbe conjugué et le COD.",
      "pts": 3,
      "a": "Sujet : les élèves ; verbe : préparaient ; COD : leur exposition. 1 pt chacun."
     },
     {
      "q": "Indiquer le temps de « quitta » et de « roulait » ; expliquer leur emploi dans le récit.",
      "pts": 4,
      "a": "Passé simple : action ponctuelle de premier plan ; imparfait : description/action de fond. 1 pt par élément."
     },
     {
      "q": "Dans « qu'il conservait dans un tiroir », donner la nature de la proposition, son antécédent et sa fonction.",
      "pts": 3,
      "a": "Subordonnée relative ; antécédent photographie ; complément de l'antécédent. 1 pt chacun."
     },
     {
      "q": "Donner le procédé d'écriture de « Derrière chaque façade, elle devinait désormais des voix, des souvenirs, des aventures minuscules » et en expliquer l'effet.",
      "pts": 2,
      "a": "Énumération (1) suggérant la richesse cachée de la vie quotidienne (1)."
     },
     {
      "q": "Réécrivez le passage suivant en remplaçant Lina par Lina et Zoé : « Elle ouvrit la fenêtre. […] Elle se demanda pourquoi elle attendait toujours qu’un événement exceptionnel arrive pour commencer à écrire. […] Le lendemain, elle revint devant la boulangerie avec des feuilles et un crayon. Elle demanda au commerçant s’il accepterait de raconter ses premiers jours dans le quartier. »",
      "pts": 10,
      "a": "Elles ouvrirent la fenêtre. […] Elles se demandèrent pourquoi elles attendaient toujours qu’un événement exceptionnel arrive pour commencer à écrire. […] Le lendemain, elles revinrent devant la boulangerie avec des feuilles et un crayon. Elles demandèrent au commerçant s’il accepterait de raconter ses premiers jours dans le quartier. Dix formes modifiées : cinq pronoms et cinq verbes, 1 point chacun. Les autres formes sont conservées. Les erreurs de recopie indépendantes sont appréciées séparément, sans note négative."
     }
    ],
    "mediaKey": "exam:fra-a:0"
   },
   {
    "title": "Dictée (texte réservé à la personne qui dicte)",
    "duration": "20 min",
    "points": 10,
    "items": [
     {
      "q": "Écrire le texte lu par un accompagnant. Le texte et les indications de correction sont dans le corrigé, à ne pas consulter auparavant.",
      "pts": 10,
      "a": "Le matin, les rues étaient encore silencieuses. Quelques fenêtres ouvertes laissaient entrer la lumière, et les premiers passants traversaient la place. Lina avait rangé les photographies qu'elle avait retrouvées la veille. Elle les avait glissées entre deux feuilles pour ne pas les abîmer. Les histoires recueillies lui semblaient différentes, mais toutes racontaient une manière d'habiter le même quartier. Elle savait désormais que les souvenirs ne disparaissaient pas toujours : il suffisait parfois que quelqu'un prenne le temps de les écouter.\nLecture intégrale, dictée par groupes de sens avec ponctuation, puis relecture. Barème d'entraînement : départ 10 ; retirer 1 point par erreur grammaticale, 0,5 par erreur lexicale, dans la limite de 10 et sans double pénalisation d'une même erreur répétée."
     }
    ],
    "mediaKey": "exam:fra-a:1"
   },
   {
    "title": "Rédaction — un seul sujet au choix",
    "duration": "1 h 30",
    "points": 40,
    "document": "Rédiger un texte organisé d'au moins une soixantaine de lignes. Relire, corriger la syntaxe et les accords.",
    "items": [
     {
      "q": "Sujet d'imagination : quelques semaines après le récit, Lina rencontre une personne qui refuse de raconter son souvenir. Imagine la rencontre, le dialogue et une évolution crédible. OU sujet de réflexion : les histoires des gens ordinaires méritent-elles autant d'être racontées que celles des personnes célèbres ? Développer une argumentation illustrée.",
      "pts": 40,
      "a": "Barème indicatif : respect du sujet et développement cohérent 15 ; organisation et progression 10 ; richesse et précision de l'expression 5 ; maîtrise de la langue 10. Imagination : situation, réticence motivée, dialogue identifiable, dénouement nuancé (elle respecte le refus ou gagne la confiance sans pression). Réflexion : thèse, deux ou trois arguments, exemples (mémoire familiale, savoir-faire, histoire locale), nuance possible sur la valeur des sources ; conclusion. Il n'existe pas de rédaction unique attendue."
     }
    ],
    "mediaKey": "exam:fra-a:2"
   }
  ]
 },
 {
  "id": "fra-b",
  "title": "Français — sujet B",
  "duration": "3 h",
  "scale": "100 points (note ramenée sur 20)",
  "intro": "Grammaire et compréhension : 1 h 10. Dictée : 20 min. Rédaction : 1 h 30. Texte inédit, rédigé pour cet entraînement. Répondre par des phrases et citer le texte si demandé.",
  "parts": [
   {
    "title": "Travail sur le texte : compréhension et compétences linguistiques",
    "duration": "1 h 10",
    "points": 50,
    "document": "La bibliothèque du samedi — récit original\n\n[1] Le samedi matin, Émile accompagnait sa grand-mère à la bibliothèque du village. Il aurait préféré retrouver ses amis sur le terrain de sport, mais elle lui avait demandé de l’aider à rapporter les livres. Depuis quelques semaines, ses mains tremblaient lorsqu’elle portait un sac trop lourd. Émile avait accepté, sans entrain, et il marchait quelques pas devant elle.\n\n[2] En entrant, il remarqua que plusieurs étagères avaient été déplacées. Une table occupait maintenant le centre de la salle. Des habitants y déposaient des objets modestes : des cartes postales, des tickets de train, de vieux cahiers. Une bénévole notait les informations que leurs propriétaires lui confiaient. La bibliothèque préparait une exposition sur les voyages et les départs.\n\n[3] Sa grand-mère sortit une enveloppe de son sac. À l’intérieur se trouvait une lettre tachée d’encre, qu’elle avait reçue lorsqu’elle était adolescente. Son frère aîné venait alors de quitter la région pour chercher du travail. En lisant les premières lignes, Émile découvrit des inquiétudes et des espoirs qu’il n’avait jamais imaginés chez cet homme qu’il connaissait aujourd’hui surtout pour ses plaisanteries. Il observa le papier comme s’il tenait entre ses doigts une porte entrouverte sur le passé.\n\n[4] La bénévole demanda s’il pouvait transcrire quelques phrases sur une fiche afin que les visiteurs puissent les lire facilement. Il s’installa, d’abord maladroitement, puis avec attention. Certains mots étaient difficiles à déchiffrer. Sa grand-mère l’aida à les retrouver, et, de fil en aiguille, lui raconta comment elle avait attendu près de la boîte aux lettres pendant des semaines. Elle aurait voulu que son frère revienne plus vite, expliqua-t-elle, mais Émile comprenait désormais qu’il avait fallu du courage pour partir.\n\n[5] À midi, le téléphone d’Émile vibra : ses amis l’attendaient. Il rangea les cahiers et promit de revenir la semaine suivante. Sur le chemin du retour, il ne pressait plus le pas. Il se rendit compte qu’aider quelqu’un ne signifiait pas forcément renoncer à ce qui nous plaisait. On pouvait aussi découvrir, dans le temps que l’on donnait, un plaisir auquel on n’avait pas pensé.",
    "items": [
     {
      "q": "Présenter la situation initiale : où, quand, avec qui, pour quelle raison ?",
      "pts": 4,
      "a": "À la bibliothèque du village, le samedi matin, avec sa grand-mère, pour l'aider à rapporter des livres lourds. 1 pt par élément."
     },
     {
      "q": "Quels sentiments Émile éprouve-t-il au début ? Relever deux indices.",
      "pts": 4,
      "a": "Il est réticent/peu motivé (2). « aurait préféré retrouver ses amis », « sans entrain » ou « marchait quelques pas devant elle » (1 par indice)."
     },
     {
      "q": "Décrire le projet de la bibliothèque et expliquer le rôle des habitants.",
      "pts": 4,
      "a": "Exposition sur les voyages et départs (2) ; les habitants apportent des objets et expliquent leur histoire (2)."
     },
     {
      "q": "Pourquoi la lettre modifie-t-elle l'image qu'Émile a de son grand-oncle ?",
      "pts": 5,
      "a": "Il découvre son inquiétude, ses espoirs et les difficultés du départ (3) ; il connaissait seulement une image présente et plaisante de lui (2)."
     },
     {
      "q": "Identifier et expliquer la comparaison « comme s'il tenait entre ses doigts une porte entrouverte sur le passé ».",
      "pts": 4,
      "a": "Comparaison explicite avec « comme si » (1), la lettre est assimilée à un passage vers une époque inconnue (2), elle permet de découvrir un passé familial (1)."
     },
     {
      "q": "Montrer l'évolution d'Émile entre le premier et le dernier paragraphe, avec deux exemples précis.",
      "pts": 6,
      "a": "Au début : obligation et distance (2). À la fin : promesse de revenir, allure ralentie (2). Il découvre le plaisir de l'entraide et de la transmission (2)."
     },
     {
      "q": "Dans « Une bénévole notait les informations », identifier le sujet, le verbe et le COD.",
      "pts": 3,
      "a": "Une bénévole (sujet), notait (verbe), les informations (COD)."
     },
     {
      "q": "Donner les temps de « remarqua » et « occupait » et expliquer leurs valeurs.",
      "pts": 4,
      "a": "Passé simple : action ponctuelle de premier plan. Imparfait : description de fond. 1 pt par élément."
     },
     {
      "q": "Dans « qu'il n'avait jamais imaginés », identifier le participe passé et justifier son accord.",
      "pts": 3,
      "a": "« imaginés » (1). Employé avec avoir, il s'accorde avec le COD placé avant (1), « que » reprend les inquiétudes et les espoirs (masculin pluriel) (1)."
     },
     {
      "q": "Trouver un synonyme de « sans entrain » et expliquer ce qu'il révèle du personnage.",
      "pts": 3,
      "a": "Sans enthousiasme, à contrecœur (1) ; il accepte d'aider mais préférerait pratiquer une activité avec ses amis (2)."
     },
     {
      "q": "Réécrivez les passages suivants en remplaçant Émile par Émile et son amie : « Il observa le papier comme s’il tenait entre ses doigts une porte entrouverte sur le passé. […] Il s’installa, d’abord maladroitement, puis avec attention. […] Il rangea les cahiers et promit de revenir la semaine suivante. »",
      "pts": 10,
      "a": "Ils observèrent le papier comme s’ils tenaient entre leurs doigts une porte entrouverte sur le passé. […] Ils s’installèrent, d’abord maladroitement, puis avec attention. […] Ils rangèrent les cahiers et promirent de revenir la semaine suivante. Dix formes modifiées : quatre pronoms sujets, cinq verbes et un possessif ; 1 point chacun. Les autres formes sont conservées. Les erreurs de recopie indépendantes sont appréciées séparément, sans note négative."
     }
    ],
    "mediaKey": "exam:fra-b:0"
   },
   {
    "title": "Dictée (texte réservé à la personne qui dicte)",
    "duration": "20 min",
    "points": 10,
    "items": [
     {
      "q": "Écrire le texte lu par un accompagnant. Ne pas consulter le corrigé avant la dictée.",
      "pts": 10,
      "a": "La salle était presque vide lorsque les premiers visiteurs sont arrivés. Des lettres anciennes, soigneusement pliées, attendaient d'être ouvertes. Les enfants qui avaient préparé l'exposition se tenaient près des tables. Ils avaient recopié les témoignages et choisi les photographies que les habitants leur avaient confiées. Peu à peu, les conversations ont animé la bibliothèque. Chacun racontait un souvenir dont il croyait avoir oublié les détails. Les histoires se répondaient et semblaient rapprocher des personnes qui, jusque-là, ne se connaissaient pas.\nLire le texte intégralement, puis dicter par groupes de sens avant la relecture. Barème indicatif : départ 10 ; retirer 1 point par erreur grammaticale et 0,5 par erreur lexicale sans double pénalisation des erreurs répétées, minimum 0."
     }
    ],
    "mediaKey": "exam:fra-b:1"
   },
   {
    "title": "Rédaction — un seul sujet au choix",
    "duration": "1 h 30",
    "points": 40,
    "document": "Rédiger un texte organisé d'au moins une soixantaine de lignes. Utiliser un brouillon, structurer puis relire.",
    "items": [
     {
      "q": "Imagination : Émile revient à la bibliothèque avec un objet qu'il a retrouvé chez lui. Raconter la rencontre qui suit et ce que cet objet révèle. OU réflexion : donner du temps aux autres permet-il de s'enrichir personnellement ? Argumenter avec des exemples.",
      "pts": 40,
      "a": "Barème indicatif : traitement du sujet et développement 15, organisation 10, précision du vocabulaire et richesse 5, maîtrise de la langue 10. Imagination : objet crédible, récit construit, dialogue et évolution du regard ; point de vue cohérent. Réflexion : prise de position claire, arguments développés (solidarité, transmission, compétences, limites du temps disponible), exemples concrets, nuance et conclusion. Aucun traitement unique n'est attendu."
     }
    ],
    "mediaKey": "exam:fra-b:2"
   }
  ]
 },
 {
  "id": "hg-a",
  "title": "Histoire-géographie et EMC — sujet A",
  "duration": "2 h",
  "scale": "Histoire-géographie /40 ; EMC /20",
  "intro": "Deux notes distinctes. Documents pédagogiques originaux, non reproductions de documents historiques. Les situations d'EMC sont construites pour travailler les compétences.",
  "parts": [
   {
    "title": "Histoire — analyser des documents",
    "points": 15,
    "document": "Document 1 — Synthèse historique originale : En 1944, la Libération de la France permet le rétablissement de la République. Le Gouvernement provisoire de la République française mène des réformes politiques et sociales. Le droit de vote et l'éligibilité des femmes sont reconnus par l'ordonnance du 21 avril 1944 ; les femmes votent pour la première fois aux municipales d'avril 1945. Les ordonnances d'octobre 1945 organisent la Sécurité sociale. En 1946, une nouvelle Constitution fonde la IVe République.\nDocument 2 — Préambule de la Constitution de 1946 (synthèse) : l'égalité des droits entre les femmes et les hommes et des droits économiques et sociaux, notamment la protection de la santé et la sécurité matérielle, sont reconnus. Source de référence : Conseil constitutionnel, Préambule du 27 octobre 1946.",
    "items": [
     {
      "q": "Identifier la période et le contexte politique du document 1.",
      "pts": 3,
      "a": "1944–1946, Libération et rétablissement républicain. 1 point période, 2 contexte."
     },
     {
      "q": "Citer deux réformes et expliquer leurs objectifs.",
      "pts": 4,
      "a": "Droit de vote/éligibilité des femmes : égalité civique ; Sécurité sociale : protection contre les risques sociaux. 1 par réforme, 1 par objectif."
     },
     {
      "q": "Mettre en relation les deux documents.",
      "pts": 3,
      "a": "Les réformes concrètes (1944–45) prolongent des principes d'égalité et de protection reconnus en 1946 ; deux liens explicites."
     },
     {
      "q": "Expliquer ce que signifie reconstruire la République après la guerre.",
      "pts": 3,
      "a": "Restaurer les institutions démocratiques, les libertés et le suffrage, reconstruire une société solidaire ; 1 point par idée pertinente."
     },
     {
      "q": "Qualité de la langue et des citations.",
      "pts": 2,
      "a": "Réponses en phrases, vocabulaire précis, références aux documents.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:hg-a:0"
   },
   {
    "title": "Géographie — développement construit et repères",
    "points": 25,
    "document": "Sujet : les aires d’attraction des villes et les espaces de faible densité en France. Pour le croquis, utiliser le fond de carte de la France métropolitaine fourni en annexe et le remettre avec la copie.",
    "map": true,
    "items": [
     {
      "q": "En une trentaine de lignes minimum, expliquer comment les espaces urbains structurent le territoire français et comment les espaces de faible densité s'insèrent dans ses dynamiques. Définir les notions et utiliser des exemples.",
      "pts": 18,
      "a": "Attendus : définition d'une aire d'attraction (pôle et couronne liée par les déplacements domicile-travail) ; métropolisation (Paris, Lyon ou Toulouse) ; périurbanisation, mobilités quotidiennes et enjeux d'étalement ; espaces peu denses (Massif central ou Alpes), activités agricoles, tourisme, patrimoine, services et accessibilité ; nuance : diversité des dynamiques. Barème indicatif : définitions 4, organisation 3, explication des dynamiques urbaines 4, espaces peu denses 3, exemples 2, langue 2."
     },
     {
      "q": "Sur le croquis : placer Paris, Lyon, Marseille, la mer Méditerranée et l'océan Atlantique ; indiquer approximativement le Massif central ; écrire un titre et réaliser une légende.",
      "pts": 7,
      "a": "Paris au nord du centre, Lyon au sud-est, Marseille sur le littoral méditerranéen ; mer Méditerranée au sud-est, Atlantique à l'ouest, Massif central au centre-sud (1 pt chacun) ; titre et légende cohérents 1 pt."
     }
    ],
    "mediaKey": "exam:hg-a:1"
   },
   {
    "title": "Enseignement moral et civique — note indépendante",
    "points": 20,
    "document": "Situation pédagogique : au collège, une élève partage une photographie d'un camarade sans son accord dans un groupe de messagerie. Des commentaires humiliants se multiplient. Un autre élève hésite à alerter un adulte. Le règlement intérieur demande le respect d'autrui. Le 3018 est le numéro national d'aide aux jeunes victimes de harcèlement et de violences numériques.",
    "items": [
     {
      "q": "Identifier deux droits ou valeurs mis en jeu.",
      "pts": 4,
      "a": "Dignité, respect de la vie privée et de l'image, égalité, protection contre les violences. 2 pts par notion expliquée."
     },
     {
      "q": "Expliquer pourquoi le témoin peut agir sans participer aux humiliations.",
      "pts": 4,
      "a": "Ne pas relayer, soutenir la victime, alerter un adulte ; expliquer la responsabilité et la solidarité."
     },
     {
      "q": "Proposer trois démarches concrètes et sûres.",
      "pts": 6,
      "a": "Conserver les éléments utiles sans les diffuser, prévenir un adulte/CPE/direction, utiliser le signalement de la plateforme ou le 3018, soutenir la victime. 2 par démarche pertinente."
     },
     {
      "q": "Rédiger un court message de sensibilisation destiné à la classe.",
      "pts": 4,
      "a": "Message respectueux, concret, non culpabilisant, rappelant un droit et une action."
     },
     {
      "q": "Qualité de l'expression écrite.",
      "pts": 2,
      "a": "Phrases structurées, vocabulaire civique précis.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:hg-a:2"
   }
  ]
 },
 {
  "id": "hg-b",
  "title": "Histoire-géographie et EMC — sujet B",
  "duration": "2 h",
  "scale": "Histoire-géographie /40 ; EMC /20",
  "intro": "Deux notes indépendantes. Les documents sont des synthèses pédagogiques originales ; le cas d'EMC est une situation construite.",
  "parts": [
   {
    "title": "Géographie — analyser des documents",
    "points": 15,
    "document": "Document 1 — Synthèse : Le territoire de l'Union européenne est traversé par de nombreux réseaux de transport. Les grandes métropoles concentrent des activités de commandement, des universités et des services spécialisés. Les axes ferroviaires, routiers, fluviaux et maritimes relient ces pôles. Les régions périphériques ou montagneuses peuvent rencontrer des difficultés d'accessibilité. Les politiques européennes de cohésion soutiennent des projets qui cherchent à réduire certains écarts territoriaux.\nDocument 2 — Exemple de coopération territoriale : l'Eurodistrict Strasbourg-Ortenau est un espace de coopération entre territoires français et allemands. Le tramway de Strasbourg traverse le Rhin et dessert Kehl depuis 2017 ; il facilite des déplacements transfrontaliers. La coopération porte aussi sur les mobilités, la culture et les échanges entre habitants. Source de référence : Eurodistrict Strasbourg-Ortenau (www.eurodistrict.eu/fr/node/55), rubrique Mobilité.",
    "items": [
     {
      "q": "Relever trois types de réseaux qui structurent le territoire européen.",
      "pts": 3,
      "a": "Réseaux ferroviaires, routiers, fluviaux ou maritimes : 1 pt chacun, trois attendus."
     },
     {
      "q": "Expliquer pourquoi les grandes métropoles sont des pôles majeurs.",
      "pts": 4,
      "a": "Concentration d'emplois/services, activités de commandement, universités et connexion aux réseaux ; expliquer deux fonctions (2 pts chacune)."
     },
     {
      "q": "Présenter le territoire de coopération évoqué et donner un exemple de réalisation.",
      "pts": 3,
      "a": "Strasbourg-Ortenau, espace transfrontalier France-Allemagne (2) ; tramway vers Kehl (1)."
     },
     {
      "q": "Expliquer comment les réseaux et la coopération illustrent une intégration qui reste inégale.",
      "pts": 3,
      "a": "Connecter les territoires et faciliter les mobilités (1), inégalités d'accès pour certains territoires périphériques (1), rôle de la cohésion/coopération (1)."
     },
     {
      "q": "Qualité des phrases, vocabulaire et références aux documents.",
      "pts": 2,
      "a": "Réponses structurées et précises, références explicites.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:hg-b:0"
   },
   {
    "title": "Histoire — développement construit et repères chronologiques",
    "points": 25,
    "document": "Sujet : La guerre froide et la construction européenne de 1945 à 1991. Utiliser des exemples précis et situer les événements chronologiquement.",
    "items": [
     {
      "q": "En une trentaine de lignes minimum, expliquer comment l'Europe est divisée durant la guerre froide et comment la coopération européenne se développe à l'Ouest. Présenter les acteurs, les tensions et les étapes de la construction européenne.",
      "pts": 18,
      "a": "Éléments attendus : après 1945, deux blocs dominés par États-Unis et URSS (3) ; division de l'Allemagne, crise de Berlin et mur de 1961 (3) ; OTAN et pacte de Varsovie, rivalité politique et idéologique (3) ; CECA en 1951 puis CEE par les traités de Rome en 1957, coopération et paix entre États membres (4) ; 1989, chute du mur, puis fin de l'URSS en 1991 (2). Organisation du développement 1, langue 2."
     },
     {
      "q": "Reproduire une frise 1945–1991 et y placer : fin de la Seconde Guerre mondiale en Europe ; création de la CECA ; traités de Rome ; construction du mur de Berlin ; chute du mur ; dissolution de l'URSS. Donner les dates et un titre.",
      "pts": 7,
      "a": "1945, 1951, 1957, 1961, 1989, 1991 (1 pt chacun) ; titre et ordre chronologique cohérents (1 pt)."
     }
    ],
    "mediaKey": "exam:hg-b:1"
   },
   {
    "title": "Enseignement moral et civique — note indépendante",
    "points": 20,
    "document": "Situation pédagogique : le conseil de la vie collégienne souhaite proposer une action pour améliorer les espaces communs. Certains préfèrent un coin lecture, d'autres du matériel pour la cour. Une élève suggère un sondage anonyme ; un camarade affirme que seules les personnes ayant proposé un projet devraient voter. Le collège doit également garantir l'accessibilité et le respect de tous.",
    "items": [
     {
      "q": "Identifier deux principes démocratiques mobilisés.",
      "pts": 4,
      "a": "Égalité, participation, débat argumenté, respect des opinions, décision collective ; 2 pts par principe expliqué."
     },
     {
      "q": "Expliquer pourquoi exclure du vote les élèves qui n'ont pas proposé de projet pose problème.",
      "pts": 4,
      "a": "La décision concerne l'ensemble des élèves (2) ; tous doivent pouvoir participer dans des conditions équitables, indépendamment de leur proposition (2)."
     },
     {
      "q": "Proposer trois étapes permettant de choisir un projet de manière démocratique.",
      "pts": 6,
      "a": "Informer tous les élèves, recueillir leurs avis sur les projets accessibles, débattre respectueusement, organiser un vote selon des règles connues, publier les résultats ; 2 par étape pertinente."
     },
     {
      "q": "Écrire un court message qui explique aux élèves l'objectif et les règles de la consultation.",
      "pts": 4,
      "a": "Message clair : objectif commun (1), règles équitables (1), respect des avis (1), invitation à participer (1)."
     },
     {
      "q": "Qualité de l'expression.",
      "pts": 2,
      "a": "Phrases claires, vocabulaire civique précis.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:hg-b:2"
   }
  ]
 },
 {
  "id": "sci-pc",
  "title": "Sciences — physique-chimie",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Module indépendant. En conditions de brevet blanc, choisir deux disciplines scientifiques et traiter les deux en 1 h. Les chiffres sont des données d'exercice.",
  "parts": [
   {
    "title": "Une lampe rechargeable",
    "points": 10,
    "document": "Une lampe fonctionne sous 5 V avec une intensité de 0,40 A. Sa batterie fournit 12 Wh. On suppose la puissance constante et l'énergie intégralement utilisable. Le courant traverse une DEL ; des élèves comparent la consommation de deux lampes. P = U × I ; E = P × t. La seconde lampe consomme 3 W.",
    "items": [
     {
      "q": "Identifier la grandeur U, I et leurs unités.",
      "pts": 2,
      "a": "U : tension en volts ; I : intensité en ampères. 0,5 pt par élément."
     },
     {
      "q": "Calculer la puissance de la première lampe.",
      "pts": 2,
      "a": "P=5×0,40=2 W, formule et unité."
     },
     {
      "q": "Calculer la durée de fonctionnement théorique.",
      "pts": 2,
      "a": "t=12/2=6 h."
     },
     {
      "q": "Comparer la durée des deux lampes avec la même batterie.",
      "pts": 2,
      "a": "Seconde : 12/3=4 h ; première dure 2 h de plus."
     },
     {
      "q": "Proposer un protocole pour vérifier la durée réelle, en précisant deux conditions à contrôler.",
      "pts": 1,
      "a": "Charger les deux batteries dans les mêmes conditions ; allumer les lampes au même réglage, mesurer la durée jusqu'à extinction, répéter si possible."
     },
     {
      "q": "Qualité de l'expression scientifique.",
      "pts": 1,
      "a": "Unités, calculs et explications lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc:0"
   }
  ]
 },
 {
  "id": "sci-pc-b",
  "title": "Sciences — physique-chimie B",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Jeu de mesures construit pour l'exercice. Choisir deux disciplines de sciences pour une épreuve complète d'une heure.",
  "parts": [
   {
    "title": "Étudier un matériau",
    "points": 10,
    "document": "Un élève mesure la masse d'un solide : 78 g. En le plongeant dans une éprouvette contenant 50 mL d'eau, le niveau monte à 60 mL. Tableau de masses volumiques (g/cm³) : aluminium 2,7 ; fer 7,8 ; cuivre 8,9. On admet 1 mL = 1 cm³ et ρ = m/V.",
    "items": [
     {
      "q": "Déterminer le volume du solide et justifier.",
      "pts": 2,
      "a": "60−50=10 mL=10 cm³ ; c'est l'augmentation du volume d'eau déplacée."
     },
     {
      "q": "Calculer sa masse volumique.",
      "pts": 2,
      "a": "ρ=78/10=7,8 g/cm³."
     },
     {
      "q": "Identifier le matériau compatible et préciser la limite de cette identification.",
      "pts": 2,
      "a": "Fer (1) ; une même masse volumique ou des incertitudes peuvent empêcher de conclure avec certitude (1)."
     },
     {
      "q": "Le même matériau a un volume de 25 cm³. Calculer sa masse.",
      "pts": 2,
      "a": "m=ρ×V=7,8×25=195 g."
     },
     {
      "q": "Citer une précaution pour mesurer correctement le volume.",
      "pts": 1,
      "a": "Lire le bas du ménisque à hauteur des yeux, immerger totalement l'objet sans éclaboussure ni bulle."
     },
     {
      "q": "Rédaction scientifique",
      "pts": 1,
      "a": "Calculs, unités et conclusion lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc-b:0"
   }
  ]
 },
 {
  "id": "sci-svt",
  "title": "Sciences — SVT",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Module indépendant. Les valeurs sont un jeu de données pédagogique construit, et ne constituent pas une mesure publiée.",
  "parts": [
   {
    "title": "Le sol et les végétaux",
    "points": 10,
    "document": "Trois lots de 20 graines identiques, même lumière et même température : A reçoit de l'eau régulièrement, B ne reçoit aucune eau, C reçoit un excès d'eau permanent. Après 10 jours, le nombre de graines germées est A : 18 ; B : 0 ; C : 6. Les graines ont besoin d'eau et de dioxygène pour la germination, à une température compatible.",
    "items": [
     {
      "q": "Identifier la variable modifiée et deux paramètres gardés constants.",
      "pts": 2,
      "a": "Quantité d'eau ; température et lumière (ou nombre/type de graines)."
     },
     {
      "q": "Calculer les pourcentages de germination dans chaque lot.",
      "pts": 2,
      "a": "A=90 %, B=0 %, C=30 %."
     },
     {
      "q": "Comparer A et B puis interpréter.",
      "pts": 2,
      "a": "Sans eau, aucune germination observée ; l'eau est nécessaire dans les conditions étudiées."
     },
     {
      "q": "Proposer une hypothèse expliquant C et une vérification expérimentale.",
      "pts": 2,
      "a": "Excès d'eau pouvant limiter l'accès au dioxygène ; comparer des lots identiquement hydratés dont l'aération du substrat diffère, toutes autres conditions égales."
     },
     {
      "q": "Pourquoi utiliser plusieurs graines plutôt qu'une seule ?",
      "pts": 1,
      "a": "Limiter l'influence de la variabilité individuelle ; résultat plus robuste."
     },
     {
      "q": "Qualité de l'argumentation scientifique.",
      "pts": 1,
      "a": "Distinguer observation, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt:0"
   }
  ]
 },
 {
  "id": "sci-svt-b",
  "title": "Sciences — SVT B",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Données simulées pour l'entraînement, sans valeur médicale individuelle.",
  "parts": [
   {
    "title": "Écosystème et diversité",
    "points": 10,
    "document": "Dans un jardin, deux parcelles de même superficie sont étudiées pendant quatre semaines. Parcelle A : une seule espèce végétale, 3 groupes d'insectes observés et 25 individus. Parcelle B : huit espèces végétales, 7 groupes d'insectes observés et 61 individus. Les observations sont faites aux mêmes heures et pendant une durée identique.",
    "items": [
     {
      "q": "Identifier les deux indicateurs de diversité des insectes mesurés.",
      "pts": 2,
      "a": "Nombre de groupes différents et nombre total d'individus observés (1 chacun)."
     },
     {
      "q": "Calculer la différence de nombre d'individus entre B et A.",
      "pts": 1,
      "a": "61−25=36."
     },
     {
      "q": "Comparer la diversité des deux parcelles.",
      "pts": 2,
      "a": "B présente davantage de groupes (7 contre 3) et davantage d'individus (61 contre 25)."
     },
     {
      "q": "Proposer une hypothèse expliquant ces différences.",
      "pts": 2,
      "a": "Une végétation diversifiée peut fournir davantage de ressources alimentaires et d'abris différents (2)."
     },
     {
      "q": "Proposer deux améliorations pour vérifier l'hypothèse.",
      "pts": 2,
      "a": "Multiplier les parcelles comparables, observer sur davantage de périodes, contrôler arrosage/sol/exposition (1 chacune)."
     },
     {
      "q": "Rédaction scientifique.",
      "pts": 1,
      "a": "Distinguer observations, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt-b:0"
   }
  ]
 },
 {
  "id": "sci-tech",
  "title": "Sciences — technologie",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Module indépendant. Système étudié : arrosage automatique d'une serre.",
  "parts": [
   {
    "title": "Arrosage piloté",
    "points": 10,
    "document": "Le système possède un capteur d'humidité, un microcontrôleur, une pompe et une alimentation. Algorithme : mesurer l'humidité H ; si H est inférieure à 35 %, allumer la pompe 10 secondes ; sinon arrêter la pompe ; attendre 60 secondes puis répéter. Mesures successives : 42 %, 31 %, 35 %, 28 %, 40 %.",
    "items": [
     {
      "q": "Identifier le capteur et l'actionneur, et leur rôle.",
      "pts": 2,
      "a": "Capteur d'humidité : acquérir l'information ; pompe : agir sur le système en déplaçant l'eau."
     },
     {
      "q": "Indiquer pour chaque mesure si la pompe fonctionne.",
      "pts": 2,
      "a": "42 non ; 31 oui ; 35 non (strictement inférieur) ; 28 oui ; 40 non."
     },
     {
      "q": "Calculer le temps total de fonctionnement pour ces cinq mesures.",
      "pts": 1,
      "a": "2×10=20 secondes."
     },
     {
      "q": "Proposer une modification pour éviter d'arroser si la réserve est vide.",
      "pts": 2,
      "a": "Ajouter un capteur de niveau ; condition H<35 % ET niveau suffisant ; sinon arrêt."
     },
     {
      "q": "Citer deux critères de choix de la pompe et justifier.",
      "pts": 2,
      "a": "Débit adapté aux besoins, consommation compatible avec l'alimentation, résistance à l'eau, prix ou durabilité ; 1 par critère expliqué."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire de chaîne d'information/énergie et conditions logiques correctement employés.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech:0"
   }
  ]
 },
 {
  "id": "sci-tech-b",
  "title": "Sciences — technologie B",
  "duration": "30 min",
  "scale": "10 points",
  "intro": "Étude technique originale d'un éclairage automatique.",
  "parts": [
   {
    "title": "Éclairage d'un couloir",
    "points": 10,
    "document": "Un capteur de luminosité mesure L, un détecteur signale une présence P. Le microcontrôleur allume une lampe si L < 100 lux ET P = vrai. Sinon elle est éteinte. Les quatre situations testées sont : (80 lux, vrai), (120 lux, vrai), (60 lux, faux), (100 lux, vrai). La lampe consomme 12 W quand elle fonctionne.",
    "items": [
     {
      "q": "Identifier les deux capteurs et l'actionneur.",
      "pts": 2,
      "a": "Capteur de luminosité et détecteur de présence (1 point ensemble) ; lampe (1)."
     },
     {
      "q": "Donner l'état de la lampe pour les quatre situations.",
      "pts": 2,
      "a": "Allumée, éteinte, éteinte, éteinte (strictement inférieur). 0,5 par état."
     },
     {
      "q": "Expliquer l'intérêt de la condition ET.",
      "pts": 2,
      "a": "La lampe ne fonctionne que quand il fait sombre et qu'une présence est détectée ; économie d'énergie et éclairage adapté."
     },
     {
      "q": "Calculer l'énergie consommée en 2 h de fonctionnement, en Wh.",
      "pts": 2,
      "a": "E=P×t=12×2=24 Wh."
     },
     {
      "q": "Proposer une évolution permettant de maintenir l'éclairage 30 secondes après une détection.",
      "pts": 1,
      "a": "Ajouter une temporisation réinitialisée par une nouvelle détection, tout en respectant la condition de luminosité."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire et logique précis.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech-b:0"
   }
  ]
 },
 {
  "id": "oral",
  "title": "Oral — entraînement",
  "duration": "15 min (individuel)",
  "scale": "20 points",
  "intro": "5 minutes d'exposé puis 10 minutes d'entretien. Préparer un projet réellement réalisé dans un parcours éducatif, un enseignement pratique interdisciplinaire ou en histoire des arts. Le candidat choisit son projet ; ce guide ne fournit pas de projet fictif à présenter comme vécu.",
  "parts": [
   {
    "title": "Préparer et s'entraîner",
    "points": 20,
    "document": "Plan conseillé : 30 s introduction et problématique ; 1 min contexte et objectifs ; 2 min démarche, choix et difficultés ; 1 min résultats et apprentissages ; 30 s bilan. Prévoir des supports lisibles, sans lire intégralement les notes.",
    "items": [
     {
      "q": "Exposé et échange : expliquer clairement, structurer les idées, écouter les questions, adapter le vocabulaire.",
      "pts": 8,
      "a": "Grille indicative : clarté 2, organisation 2, vocabulaire 2, interaction 2."
     },
     {
      "q": "Maîtrise du sujet : présenter les connaissances, la démarche personnelle et le recul pris.",
      "pts": 12,
      "a": "Grille indicative : connaissances 4, démarche et contribution personnelle 4, analyse et bilan 4. Questions d'entraînement : Qu'as-tu choisi et pourquoi ? Qu'as-tu appris ? Quelle difficulté as-tu rencontrée ? Comment améliorerais-tu ton travail ?"
     }
    ],
    "mediaKey": "exam:oral:0"
   }
  ]
 },
 {
  "id": "sci-full-pc-svt-a",
  "title": "Sciences — Physique-chimie et SVT — sujet A",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "PHYSIQUE-CHIMIE — Une lampe rechargeable",
    "points": 10,
    "document": "Une lampe fonctionne sous 5 V avec une intensité de 0,40 A. Sa batterie fournit 12 Wh. On suppose la puissance constante et l'énergie intégralement utilisable. Le courant traverse une DEL ; des élèves comparent la consommation de deux lampes. P = U × I ; E = P × t. La seconde lampe consomme 3 W.",
    "items": [
     {
      "q": "Identifier la grandeur U, I et leurs unités.",
      "pts": 2,
      "a": "U : tension en volts ; I : intensité en ampères. 0,5 pt par élément."
     },
     {
      "q": "Calculer la puissance de la première lampe.",
      "pts": 2,
      "a": "P=5×0,40=2 W, formule et unité."
     },
     {
      "q": "Calculer la durée de fonctionnement théorique.",
      "pts": 2,
      "a": "t=12/2=6 h."
     },
     {
      "q": "Comparer la durée des deux lampes avec la même batterie.",
      "pts": 2,
      "a": "Seconde : 12/3=4 h ; première dure 2 h de plus."
     },
     {
      "q": "Proposer un protocole pour vérifier la durée réelle, en précisant deux conditions à contrôler.",
      "pts": 1,
      "a": "Charger les deux batteries dans les mêmes conditions ; allumer les lampes au même réglage, mesurer la durée jusqu'à extinction, répéter si possible."
     },
     {
      "q": "Qualité de l'expression scientifique.",
      "pts": 1,
      "a": "Unités, calculs et explications lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "SVT — Le sol et les végétaux",
    "points": 10,
    "document": "Trois lots de 20 graines identiques, même lumière et même température : A reçoit de l'eau régulièrement, B ne reçoit aucune eau, C reçoit un excès d'eau permanent. Après 10 jours, le nombre de graines germées est A : 18 ; B : 0 ; C : 6. Les graines ont besoin d'eau et de dioxygène pour la germination, à une température compatible.",
    "items": [
     {
      "q": "Identifier la variable modifiée et deux paramètres gardés constants.",
      "pts": 2,
      "a": "Quantité d'eau ; température et lumière (ou nombre/type de graines)."
     },
     {
      "q": "Calculer les pourcentages de germination dans chaque lot.",
      "pts": 2,
      "a": "A=90 %, B=0 %, C=30 %."
     },
     {
      "q": "Comparer A et B puis interpréter.",
      "pts": 2,
      "a": "Sans eau, aucune germination observée ; l'eau est nécessaire dans les conditions étudiées."
     },
     {
      "q": "Proposer une hypothèse expliquant C et une vérification expérimentale.",
      "pts": 2,
      "a": "Excès d'eau pouvant limiter l'accès au dioxygène ; comparer des lots identiquement hydratés dont l'aération du substrat diffère, toutes autres conditions égales."
     },
     {
      "q": "Pourquoi utiliser plusieurs graines plutôt qu'une seule ?",
      "pts": 1,
      "a": "Limiter l'influence de la variabilité individuelle ; résultat plus robuste."
     },
     {
      "q": "Qualité de l'argumentation scientifique.",
      "pts": 1,
      "a": "Distinguer observation, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 },
 {
  "id": "sci-full-pc-tech-a",
  "title": "Sciences — Physique-chimie et Technologie — sujet A",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "PHYSIQUE-CHIMIE — Une lampe rechargeable",
    "points": 10,
    "document": "Une lampe fonctionne sous 5 V avec une intensité de 0,40 A. Sa batterie fournit 12 Wh. On suppose la puissance constante et l'énergie intégralement utilisable. Le courant traverse une DEL ; des élèves comparent la consommation de deux lampes. P = U × I ; E = P × t. La seconde lampe consomme 3 W.",
    "items": [
     {
      "q": "Identifier la grandeur U, I et leurs unités.",
      "pts": 2,
      "a": "U : tension en volts ; I : intensité en ampères. 0,5 pt par élément."
     },
     {
      "q": "Calculer la puissance de la première lampe.",
      "pts": 2,
      "a": "P=5×0,40=2 W, formule et unité."
     },
     {
      "q": "Calculer la durée de fonctionnement théorique.",
      "pts": 2,
      "a": "t=12/2=6 h."
     },
     {
      "q": "Comparer la durée des deux lampes avec la même batterie.",
      "pts": 2,
      "a": "Seconde : 12/3=4 h ; première dure 2 h de plus."
     },
     {
      "q": "Proposer un protocole pour vérifier la durée réelle, en précisant deux conditions à contrôler.",
      "pts": 1,
      "a": "Charger les deux batteries dans les mêmes conditions ; allumer les lampes au même réglage, mesurer la durée jusqu'à extinction, répéter si possible."
     },
     {
      "q": "Qualité de l'expression scientifique.",
      "pts": 1,
      "a": "Unités, calculs et explications lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "TECHNOLOGIE — Arrosage piloté",
    "points": 10,
    "document": "Le système possède un capteur d'humidité, un microcontrôleur, une pompe et une alimentation. Algorithme : mesurer l'humidité H ; si H est inférieure à 35 %, allumer la pompe 10 secondes ; sinon arrêter la pompe ; attendre 60 secondes puis répéter. Mesures successives : 42 %, 31 %, 35 %, 28 %, 40 %.",
    "items": [
     {
      "q": "Identifier le capteur et l'actionneur, et leur rôle.",
      "pts": 2,
      "a": "Capteur d'humidité : acquérir l'information ; pompe : agir sur le système en déplaçant l'eau."
     },
     {
      "q": "Indiquer pour chaque mesure si la pompe fonctionne.",
      "pts": 2,
      "a": "42 non ; 31 oui ; 35 non (strictement inférieur) ; 28 oui ; 40 non."
     },
     {
      "q": "Calculer le temps total de fonctionnement pour ces cinq mesures.",
      "pts": 1,
      "a": "2×10=20 secondes."
     },
     {
      "q": "Proposer une modification pour éviter d'arroser si la réserve est vide.",
      "pts": 2,
      "a": "Ajouter un capteur de niveau ; condition H<35 % ET niveau suffisant ; sinon arrêt."
     },
     {
      "q": "Citer deux critères de choix de la pompe et justifier.",
      "pts": 2,
      "a": "Débit adapté aux besoins, consommation compatible avec l'alimentation, résistance à l'eau, prix ou durabilité ; 1 par critère expliqué."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire de chaîne d'information/énergie et conditions logiques correctement employés.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 },
 {
  "id": "sci-full-svt-tech-a",
  "title": "Sciences — SVT et Technologie — sujet A",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "SVT — Le sol et les végétaux",
    "points": 10,
    "document": "Trois lots de 20 graines identiques, même lumière et même température : A reçoit de l'eau régulièrement, B ne reçoit aucune eau, C reçoit un excès d'eau permanent. Après 10 jours, le nombre de graines germées est A : 18 ; B : 0 ; C : 6. Les graines ont besoin d'eau et de dioxygène pour la germination, à une température compatible.",
    "items": [
     {
      "q": "Identifier la variable modifiée et deux paramètres gardés constants.",
      "pts": 2,
      "a": "Quantité d'eau ; température et lumière (ou nombre/type de graines)."
     },
     {
      "q": "Calculer les pourcentages de germination dans chaque lot.",
      "pts": 2,
      "a": "A=90 %, B=0 %, C=30 %."
     },
     {
      "q": "Comparer A et B puis interpréter.",
      "pts": 2,
      "a": "Sans eau, aucune germination observée ; l'eau est nécessaire dans les conditions étudiées."
     },
     {
      "q": "Proposer une hypothèse expliquant C et une vérification expérimentale.",
      "pts": 2,
      "a": "Excès d'eau pouvant limiter l'accès au dioxygène ; comparer des lots identiquement hydratés dont l'aération du substrat diffère, toutes autres conditions égales."
     },
     {
      "q": "Pourquoi utiliser plusieurs graines plutôt qu'une seule ?",
      "pts": 1,
      "a": "Limiter l'influence de la variabilité individuelle ; résultat plus robuste."
     },
     {
      "q": "Qualité de l'argumentation scientifique.",
      "pts": 1,
      "a": "Distinguer observation, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "TECHNOLOGIE — Arrosage piloté",
    "points": 10,
    "document": "Le système possède un capteur d'humidité, un microcontrôleur, une pompe et une alimentation. Algorithme : mesurer l'humidité H ; si H est inférieure à 35 %, allumer la pompe 10 secondes ; sinon arrêter la pompe ; attendre 60 secondes puis répéter. Mesures successives : 42 %, 31 %, 35 %, 28 %, 40 %.",
    "items": [
     {
      "q": "Identifier le capteur et l'actionneur, et leur rôle.",
      "pts": 2,
      "a": "Capteur d'humidité : acquérir l'information ; pompe : agir sur le système en déplaçant l'eau."
     },
     {
      "q": "Indiquer pour chaque mesure si la pompe fonctionne.",
      "pts": 2,
      "a": "42 non ; 31 oui ; 35 non (strictement inférieur) ; 28 oui ; 40 non."
     },
     {
      "q": "Calculer le temps total de fonctionnement pour ces cinq mesures.",
      "pts": 1,
      "a": "2×10=20 secondes."
     },
     {
      "q": "Proposer une modification pour éviter d'arroser si la réserve est vide.",
      "pts": 2,
      "a": "Ajouter un capteur de niveau ; condition H<35 % ET niveau suffisant ; sinon arrêt."
     },
     {
      "q": "Citer deux critères de choix de la pompe et justifier.",
      "pts": 2,
      "a": "Débit adapté aux besoins, consommation compatible avec l'alimentation, résistance à l'eau, prix ou durabilité ; 1 par critère expliqué."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire de chaîne d'information/énergie et conditions logiques correctement employés.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 },
 {
  "id": "sci-full-pc-svt-b",
  "title": "Sciences — Physique-chimie et SVT — sujet B",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "PHYSIQUE-CHIMIE — Étudier un matériau",
    "points": 10,
    "document": "Un élève mesure la masse d'un solide : 78 g. En le plongeant dans une éprouvette contenant 50 mL d'eau, le niveau monte à 60 mL. Tableau de masses volumiques (g/cm³) : aluminium 2,7 ; fer 7,8 ; cuivre 8,9. On admet 1 mL = 1 cm³ et ρ = m/V.",
    "items": [
     {
      "q": "Déterminer le volume du solide et justifier.",
      "pts": 2,
      "a": "60−50=10 mL=10 cm³ ; c'est l'augmentation du volume d'eau déplacée."
     },
     {
      "q": "Calculer sa masse volumique.",
      "pts": 2,
      "a": "ρ=78/10=7,8 g/cm³."
     },
     {
      "q": "Identifier le matériau compatible et préciser la limite de cette identification.",
      "pts": 2,
      "a": "Fer (1) ; une même masse volumique ou des incertitudes peuvent empêcher de conclure avec certitude (1)."
     },
     {
      "q": "Le même matériau a un volume de 25 cm³. Calculer sa masse.",
      "pts": 2,
      "a": "m=ρ×V=7,8×25=195 g."
     },
     {
      "q": "Citer une précaution pour mesurer correctement le volume.",
      "pts": 1,
      "a": "Lire le bas du ménisque à hauteur des yeux, immerger totalement l'objet sans éclaboussure ni bulle."
     },
     {
      "q": "Rédaction scientifique",
      "pts": 1,
      "a": "Calculs, unités et conclusion lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc-b:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "SVT — Écosystème et diversité",
    "points": 10,
    "document": "Dans un jardin, deux parcelles de même superficie sont étudiées pendant quatre semaines. Parcelle A : une seule espèce végétale, 3 groupes d'insectes observés et 25 individus. Parcelle B : huit espèces végétales, 7 groupes d'insectes observés et 61 individus. Les observations sont faites aux mêmes heures et pendant une durée identique.",
    "items": [
     {
      "q": "Identifier les deux indicateurs de diversité des insectes mesurés.",
      "pts": 2,
      "a": "Nombre de groupes différents et nombre total d'individus observés (1 chacun)."
     },
     {
      "q": "Calculer la différence de nombre d'individus entre B et A.",
      "pts": 1,
      "a": "61−25=36."
     },
     {
      "q": "Comparer la diversité des deux parcelles.",
      "pts": 2,
      "a": "B présente davantage de groupes (7 contre 3) et davantage d'individus (61 contre 25)."
     },
     {
      "q": "Proposer une hypothèse expliquant ces différences.",
      "pts": 2,
      "a": "Une végétation diversifiée peut fournir davantage de ressources alimentaires et d'abris différents (2)."
     },
     {
      "q": "Proposer deux améliorations pour vérifier l'hypothèse.",
      "pts": 2,
      "a": "Multiplier les parcelles comparables, observer sur davantage de périodes, contrôler arrosage/sol/exposition (1 chacune)."
     },
     {
      "q": "Rédaction scientifique.",
      "pts": 1,
      "a": "Distinguer observations, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt-b:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 },
 {
  "id": "sci-full-pc-tech-b",
  "title": "Sciences — Physique-chimie et Technologie — sujet B",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "PHYSIQUE-CHIMIE — Étudier un matériau",
    "points": 10,
    "document": "Un élève mesure la masse d'un solide : 78 g. En le plongeant dans une éprouvette contenant 50 mL d'eau, le niveau monte à 60 mL. Tableau de masses volumiques (g/cm³) : aluminium 2,7 ; fer 7,8 ; cuivre 8,9. On admet 1 mL = 1 cm³ et ρ = m/V.",
    "items": [
     {
      "q": "Déterminer le volume du solide et justifier.",
      "pts": 2,
      "a": "60−50=10 mL=10 cm³ ; c'est l'augmentation du volume d'eau déplacée."
     },
     {
      "q": "Calculer sa masse volumique.",
      "pts": 2,
      "a": "ρ=78/10=7,8 g/cm³."
     },
     {
      "q": "Identifier le matériau compatible et préciser la limite de cette identification.",
      "pts": 2,
      "a": "Fer (1) ; une même masse volumique ou des incertitudes peuvent empêcher de conclure avec certitude (1)."
     },
     {
      "q": "Le même matériau a un volume de 25 cm³. Calculer sa masse.",
      "pts": 2,
      "a": "m=ρ×V=7,8×25=195 g."
     },
     {
      "q": "Citer une précaution pour mesurer correctement le volume.",
      "pts": 1,
      "a": "Lire le bas du ménisque à hauteur des yeux, immerger totalement l'objet sans éclaboussure ni bulle."
     },
     {
      "q": "Rédaction scientifique",
      "pts": 1,
      "a": "Calculs, unités et conclusion lisibles.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-pc-b:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "TECHNOLOGIE — Éclairage d'un couloir",
    "points": 10,
    "document": "Un capteur de luminosité mesure L, un détecteur signale une présence P. Le microcontrôleur allume une lampe si L < 100 lux ET P = vrai. Sinon elle est éteinte. Les quatre situations testées sont : (80 lux, vrai), (120 lux, vrai), (60 lux, faux), (100 lux, vrai). La lampe consomme 12 W quand elle fonctionne.",
    "items": [
     {
      "q": "Identifier les deux capteurs et l'actionneur.",
      "pts": 2,
      "a": "Capteur de luminosité et détecteur de présence (1 point ensemble) ; lampe (1)."
     },
     {
      "q": "Donner l'état de la lampe pour les quatre situations.",
      "pts": 2,
      "a": "Allumée, éteinte, éteinte, éteinte (strictement inférieur). 0,5 par état."
     },
     {
      "q": "Expliquer l'intérêt de la condition ET.",
      "pts": 2,
      "a": "La lampe ne fonctionne que quand il fait sombre et qu'une présence est détectée ; économie d'énergie et éclairage adapté."
     },
     {
      "q": "Calculer l'énergie consommée en 2 h de fonctionnement, en Wh.",
      "pts": 2,
      "a": "E=P×t=12×2=24 Wh."
     },
     {
      "q": "Proposer une évolution permettant de maintenir l'éclairage 30 secondes après une détection.",
      "pts": 1,
      "a": "Ajouter une temporisation réinitialisée par une nouvelle détection, tout en respectant la condition de luminosité."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire et logique précis.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech-b:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 },
 {
  "id": "sci-full-svt-tech-b",
  "title": "Sciences — SVT et Technologie — sujet B",
  "duration": "1 h",
  "scale": "20 points",
  "intro": "Deux disciplines de 30 minutes indicatives, à traiter sur une même copie. Les données numériques sont construites pour cet entraînement.",
  "parts": [
   {
    "title": "SVT — Écosystème et diversité",
    "points": 10,
    "document": "Dans un jardin, deux parcelles de même superficie sont étudiées pendant quatre semaines. Parcelle A : une seule espèce végétale, 3 groupes d'insectes observés et 25 individus. Parcelle B : huit espèces végétales, 7 groupes d'insectes observés et 61 individus. Les observations sont faites aux mêmes heures et pendant une durée identique.",
    "items": [
     {
      "q": "Identifier les deux indicateurs de diversité des insectes mesurés.",
      "pts": 2,
      "a": "Nombre de groupes différents et nombre total d'individus observés (1 chacun)."
     },
     {
      "q": "Calculer la différence de nombre d'individus entre B et A.",
      "pts": 1,
      "a": "61−25=36."
     },
     {
      "q": "Comparer la diversité des deux parcelles.",
      "pts": 2,
      "a": "B présente davantage de groupes (7 contre 3) et davantage d'individus (61 contre 25)."
     },
     {
      "q": "Proposer une hypothèse expliquant ces différences.",
      "pts": 2,
      "a": "Une végétation diversifiée peut fournir davantage de ressources alimentaires et d'abris différents (2)."
     },
     {
      "q": "Proposer deux améliorations pour vérifier l'hypothèse.",
      "pts": 2,
      "a": "Multiplier les parcelles comparables, observer sur davantage de périodes, contrôler arrosage/sol/exposition (1 chacune)."
     },
     {
      "q": "Rédaction scientifique.",
      "pts": 1,
      "a": "Distinguer observations, hypothèse et conclusion.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-svt-b:0",
    "duration": "30 min indicatives"
   },
   {
    "title": "TECHNOLOGIE — Éclairage d'un couloir",
    "points": 10,
    "document": "Un capteur de luminosité mesure L, un détecteur signale une présence P. Le microcontrôleur allume une lampe si L < 100 lux ET P = vrai. Sinon elle est éteinte. Les quatre situations testées sont : (80 lux, vrai), (120 lux, vrai), (60 lux, faux), (100 lux, vrai). La lampe consomme 12 W quand elle fonctionne.",
    "items": [
     {
      "q": "Identifier les deux capteurs et l'actionneur.",
      "pts": 2,
      "a": "Capteur de luminosité et détecteur de présence (1 point ensemble) ; lampe (1)."
     },
     {
      "q": "Donner l'état de la lampe pour les quatre situations.",
      "pts": 2,
      "a": "Allumée, éteinte, éteinte, éteinte (strictement inférieur). 0,5 par état."
     },
     {
      "q": "Expliquer l'intérêt de la condition ET.",
      "pts": 2,
      "a": "La lampe ne fonctionne que quand il fait sombre et qu'une présence est détectée ; économie d'énergie et éclairage adapté."
     },
     {
      "q": "Calculer l'énergie consommée en 2 h de fonctionnement, en Wh.",
      "pts": 2,
      "a": "E=P×t=12×2=24 Wh."
     },
     {
      "q": "Proposer une évolution permettant de maintenir l'éclairage 30 secondes après une détection.",
      "pts": 1,
      "a": "Ajouter une temporisation réinitialisée par une nouvelle détection, tout en respectant la condition de luminosité."
     },
     {
      "q": "Clarté des réponses techniques.",
      "pts": 1,
      "a": "Vocabulaire et logique précis.",
      "rubric": true
     }
    ],
    "mediaKey": "exam:sci-tech-b:0",
    "duration": "30 min indicatives"
   }
  ],
  "combined": true
 }
];
