// Programmes livrés par défaut, au format d'échange de la tour (« Programme » → étape 3).
// Rédigés à partir des attendus du programme officiel (cycle 2), reformulés pour les parents.
// Chaque chapitre : une compétence, une description pour le parent, des exercices courts (une carte = un exercice),
// chacun avec sa réponse pour le parent (jamais montrée à l'enfant).
export const FORMAT = 'ecole-a-la-maison/programme';

export const PROGRAMMES = {
 "CP": {
  "format": FORMAT,
  "version": 1,
  "niveau": "CP",
  "matieres": [
   {
    "matiere": "francais",
    "chapitres": [
     {
      "id": "voyelles",
      "theme": "Lire",
      "periode": 1,
      "titre": "Les voyelles",
      "description": "Reconnaître les voyelles a, e, i, o, u, y et le son qu'elles font.\nMontrez la lettre, dites son nom puis son son. Faites-les chercher dans un livre ou sur une boîte de céréales.",
      "exercices": [
       {
        "texte": "Montrez la lettre a : il dit son son.",
        "reponse": "« a » comme dans « ami »."
       },
       {
        "texte": "Montrez la lettre i : il dit son son.",
        "reponse": "« i » comme dans « lit »."
       },
       {
        "texte": "Montrez la lettre o : il dit son son.",
        "reponse": "« o » comme dans « moto »."
       },
       {
        "texte": "Montrez la lettre u : il dit son son.",
        "reponse": "« u » comme dans « lune » (pas « ou »)."
       },
       {
        "texte": "Montrez la lettre e : il dit son son.",
        "reponse": "« e » comme dans « le » (pas « é »)."
       },
       {
        "texte": "Dites « i » : il trouve la lettre dans un livre.",
        "reponse": "Il montre un i (minuscule avec un point, ou I majuscule)."
       },
       {
        "texte": "Il entoure tous les « a » d'une ligne de texte.",
        "reponse": "Comptez les « a » avant lui et vérifiez qu'il n'en oublie aucun (A majuscules comprises)."
       }
      ]
     },
     {
      "id": "consonnes-longues",
      "theme": "Lire",
      "periode": 1,
      "titre": "Les sons qui chantent : l, m, r, s, f, v, ch, n",
      "description": "Ces consonnes se prolongent (« lllll », « mmmmm ») : ce sont les plus faciles pour commencer à lire.\nFaites tenir le son longtemps, puis accrochez une voyelle : « mmmm-a » → « ma ».",
      "exercices": [
       {
        "texte": "Il tient le son « lll » puis lit « la ».",
        "reponse": "« lllll-a » → « la », sans dire « èl-a »."
       },
       {
        "texte": "Il lit : ma, mi, mo, mu.",
        "reponse": "ma, mi, mo, mu (« mu » se lit comme dans « mur »)."
       },
       {
        "texte": "Il lit : ra, ri, ro, ru.",
        "reponse": "ra, ri, ro, ru."
       },
       {
        "texte": "Il lit : sa, si, so, su.",
        "reponse": "sa, si, so, su (le s fait « sss »)."
       },
       {
        "texte": "Il lit : fa, fi, fo, fu.",
        "reponse": "fa, fi, fo, fu."
       },
       {
        "texte": "Il lit : cha, chi, cho, chu.",
        "reponse": "cha, chi, cho, chu (« ch » fait « chhh »)."
       },
       {
        "texte": "Il lit : na, ni, no, nu.",
        "reponse": "na, ni, no, nu."
       },
       {
        "texte": "Dites un mot : il dit s'il entend « m » (moto, vélo, ami).",
        "reponse": "moto : oui · vélo : non · ami : oui."
       }
      ]
     },
     {
      "id": "syllabes",
      "theme": "Lire",
      "periode": 1,
      "titre": "Lire des syllabes simples",
      "description": "Assembler une consonne et une voyelle pour lire une syllabe, puis deux syllabes pour lire un mot.\nÉcrivez les syllabes en gros. S'il bloque, faites glisser le doigt sous les lettres en disant les sons.",
      "exercices": [
       {
        "texte": "Il lit : la, le, li, lo, lu.",
        "reponse": "la, le, li, lo, lu (« le » comme dans « le chat »)."
       },
       {
        "texte": "Il lit : pa, pi, po, pu.",
        "reponse": "pa, pi, po, pu."
       },
       {
        "texte": "Il lit : ta, ti, to, tu.",
        "reponse": "ta, ti, to, tu."
       },
       {
        "texte": "Il lit : ba, bi, bo, bu.",
        "reponse": "ba, bi, bo, bu."
       },
       {
        "texte": "Il lit : da, di, do, du.",
        "reponse": "da, di, do, du."
       },
       {
        "texte": "Il lit les mots : papa, mamie, lama.",
        "reponse": "pa-pa, ma-mie, la-ma."
       },
       {
        "texte": "Il lit les mots : moto, vélo, tulipe.",
        "reponse": "mo-to, vé-lo, tu-li-pe (le e final ne se prononce pas)."
       }
      ]
     },
     {
      "id": "sons-complexes",
      "theme": "Lire",
      "periode": 2,
      "titre": "Les sons à deux lettres : ou, on, an, in, oi",
      "description": "Certains sons s'écrivent avec deux lettres. On les apprend un par un, avec un mot repère (ou comme « loup »).\nÉcrivez le mot repère sur une carte qu'il garde sous les yeux.",
      "exercices": [
       {
        "texte": "Il lit : mou, fou, sou, loup.",
        "reponse": "« ou » partout ; le p de « loup » ne se prononce pas."
       },
       {
        "texte": "Il lit : bon, son, mouton, ballon.",
        "reponse": "« on » partout : bon, son, mou-ton, bal-lon."
       },
       {
        "texte": "Il lit : maman, banane, enfant.",
        "reponse": "ma-man (« an »), ba-na-ne (« a » puis « a »), en-fant (« en » = « an »)."
       },
       {
        "texte": "Il lit : lapin, sapin, matin.",
        "reponse": "« in » à la fin : la-pin, sa-pin, ma-tin."
       },
       {
        "texte": "Il lit : roi, moi, toit, poisson.",
        "reponse": "« oi » fait « wa » : roi, moi, toit, pois-son."
       },
       {
        "texte": "Dites « camion » : il dit le son à deux lettres qu'il entend.",
        "reponse": "« on » (à la fin de ca-mi-on)."
       },
       {
        "texte": "Il trouve trois mots avec « ou » dans une page.",
        "reponse": "Par exemple : loup, tout, nous, jour. Vérifiez qu'il y a bien « ou » écrit."
       }
      ]
     },
     {
      "id": "phrases",
      "theme": "Lire",
      "periode": 3,
      "titre": "Lire une phrase et la comprendre",
      "description": "Lire une petite phrase à voix haute, puis dire ce qu'elle raconte. Comprendre compte autant que déchiffrer.\nAprès la lecture, posez une seule question : qui ? quoi ? où ?",
      "exercices": [
       {
        "texte": "Il lit : « Le chat dort. » Qui dort ?",
        "reponse": "Le chat."
       },
       {
        "texte": "Il lit : « Papa lave la moto. » Que fait papa ?",
        "reponse": "Il lave la moto."
       },
       {
        "texte": "Il lit : « Lina a un ballon rouge. » De quelle couleur est le ballon ?",
        "reponse": "Rouge."
       },
       {
        "texte": "Il lit une phrase et la mime.",
        "reponse": "Son mime doit correspondre à l'action de la phrase : c'est la preuve qu'il a compris."
       },
       {
        "texte": "Il lit une phrase de son livre préféré à voix haute.",
        "reponse": "Lecture sans syllabe sautée ; aidez sur les mots difficiles."
       },
       {
        "texte": "Il remet dans l'ordre : « dort / le / chat ».",
        "reponse": "« Le chat dort. »"
       }
      ]
     },
     {
      "id": "ecrire-lettres",
      "theme": "Écrire",
      "periode": 1,
      "titre": "Écrire les lettres en attaché",
      "description": "Former les lettres en écriture cursive (attachée), dans le bon sens et sur la ligne.\nCommencez sur une ardoise ou en grand, puis sur un cahier à lignes. Vérifiez le point de départ de chaque lettre.",
      "exercices": [
       {
        "texte": "Il écrit une ligne de « e » attachés.",
        "reponse": "Boucles régulières, toutes de la même taille, reliées entre elles, sur la ligne."
       },
       {
        "texte": "Il écrit une ligne de « l ».",
        "reponse": "Grandes boucles qui montent deux fois plus haut que le e."
       },
       {
        "texte": "Il écrit une ligne de « a » et de « o ».",
        "reponse": "Le rond tourne dans le sens inverse des aiguilles d'une montre ; le a a sa petite barre à droite."
       },
       {
        "texte": "Il écrit son prénom en attaché.",
        "reponse": "Majuscule au début, lettres attachées, bien sur la ligne."
       },
       {
        "texte": "Il écrit « maman » en attaché.",
        "reponse": "maman : 5 lettres, toutes attachées."
       },
       {
        "texte": "Il recopie « Le chat dort. » en attaché.",
        "reponse": "Le chat dort. (majuscule au début, point à la fin)."
       }
      ]
     },
     {
      "id": "dictee-mots",
      "theme": "Écrire",
      "periode": 2,
      "titre": "Écrire des mots sous la dictée",
      "description": "Écrire un mot simple en écoutant ses sons, sans modèle.\nDites le mot lentement. S'il se trompe, faites-lui relire ce qu'il a écrit : souvent il trouve l'erreur seul.",
      "exercices": [
       {
        "texte": "Dictez « papa ».",
        "reponse": "papa"
       },
       {
        "texte": "Dictez « moto ».",
        "reponse": "moto"
       },
       {
        "texte": "Dictez « vélo ».",
        "reponse": "vélo (avec l'accent sur le é)."
       },
       {
        "texte": "Dictez « lune ».",
        "reponse": "lune"
       },
       {
        "texte": "Dictez « salade ».",
        "reponse": "salade"
       },
       {
        "texte": "Dictez « mouton ».",
        "reponse": "mouton"
       },
       {
        "texte": "Dictez « lapin ».",
        "reponse": "lapin"
       }
      ]
     },
     {
      "id": "copier-phrase",
      "theme": "Écrire",
      "periode": 3,
      "titre": "Copier et écrire une petite phrase",
      "description": "Recopier une phrase sans erreur, puis en inventer une. Penser à la majuscule au début et au point à la fin.\nAccordez-lui du temps : la copie soignée vaut mieux que la vitesse.",
      "exercices": [
       {
        "texte": "Il recopie : « Je vais à l'école. »",
        "reponse": "Je vais à l'école. (accent sur à et é, apostrophe, point)."
       },
       {
        "texte": "Il recopie : « Le soleil brille. »",
        "reponse": "Le soleil brille."
       },
       {
        "texte": "Il écrit une phrase sur son animal préféré.",
        "reponse": "Une phrase avec une majuscule et un point, par ex. « J'aime le chat. »"
       },
       {
        "texte": "Il entoure la majuscule et le point d'une phrase.",
        "reponse": "La première lettre de la phrase et le point à la fin."
       },
       {
        "texte": "Dictez : « Le chat dort. »",
        "reponse": "Le chat dort."
       }
      ]
     },
     {
      "id": "vocabulaire",
      "theme": "Comprendre la langue",
      "periode": 4,
      "titre": "Les mots : ranger, trier, comprendre",
      "description": "Enrichir le vocabulaire : ranger les mots par familles, trouver le contraire, ranger dans l'ordre alphabétique des premières lettres.",
      "exercices": [
       {
        "texte": "Il donne 3 noms de fruits.",
        "reponse": "Par exemple : pomme, banane, fraise."
       },
       {
        "texte": "Il dit le contraire de « grand ».",
        "reponse": "petit"
       },
       {
        "texte": "Il dit le contraire de « chaud ».",
        "reponse": "froid"
       },
       {
        "texte": "Il range dans l'ordre de l'alphabet : chat, ami, bol.",
        "reponse": "ami, bol, chat."
       },
       {
        "texte": "Il trouve l'intrus : pomme, poire, chaise.",
        "reponse": "chaise (ce n'est pas un fruit)."
       },
       {
        "texte": "Il explique ce que veut dire « heureux ».",
        "reponse": "Être content, joyeux, se sentir bien."
       }
      ]
     },
     {
      "id": "oral",
      "theme": "Oral",
      "periode": 4,
      "titre": "Raconter et réciter",
      "description": "S'exprimer clairement : raconter une histoire dans l'ordre, réciter une comptine, poser une question.\nÉcoutez sans corriger tout de suite ; reformulez ensuite la bonne phrase.",
      "exercices": [
       {
        "texte": "Il raconte sa journée en 3 phrases.",
        "reponse": "Trois phrases dans l'ordre (le matin, puis l'après-midi, puis le soir)."
       },
       {
        "texte": "Il raconte une histoire lue hier, dans l'ordre.",
        "reponse": "Le début, ce qui se passe, la fin, avec les bons personnages."
       },
       {
        "texte": "Il récite une comptine apprise.",
        "reponse": "Sans oubli ni aide."
       },
       {
        "texte": "Il décrit une image d'un livre.",
        "reponse": "Il dit qui, où et ce qui se passe."
       },
       {
        "texte": "Il pose une question sur une histoire.",
        "reponse": "Une vraie question (qui ? pourquoi ? où ?) avec le ton qui monte."
       }
      ]
     }
    ]
   },
   {
    "matiere": "maths",
    "chapitres": [
     {
      "id": "nombres-10",
      "theme": "Nombres",
      "periode": 1,
      "titre": "Les nombres jusqu'à 10",
      "description": "Compter, lire, écrire et comparer les nombres jusqu'à 10.\nUtilisez des objets (bouchons, pâtes) : il compte en touchant chaque objet une seule fois.",
      "exercices": [
       {
        "texte": "Il compte 7 pâtes.",
        "reponse": "7 (il touche chaque pâte une seule fois)."
       },
       {
        "texte": "Il écrit les nombres de 0 à 10.",
        "reponse": "0 1 2 3 4 5 6 7 8 9 10 (attention aux chiffres à l'envers, 3 et 7 surtout)."
       },
       {
        "texte": "Montrez 6 doigts : il dit combien.",
        "reponse": "6"
       },
       {
        "texte": "Il compare 4 et 9 : lequel est le plus grand ?",
        "reponse": "9"
       },
       {
        "texte": "Il compte à rebours de 10 à 0.",
        "reponse": "10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0."
       },
       {
        "texte": "Il range : 5, 2, 8, 1.",
        "reponse": "1, 2, 5, 8."
       }
      ]
     },
     {
      "id": "additionner-10",
      "theme": "Calcul",
      "periode": 1,
      "titre": "Additionner jusqu'à 10",
      "description": "Ajouter deux petits nombres, d'abord avec des objets ou les doigts, puis de tête.",
      "exercices": [
       {
        "texte": "3 + 4",
        "reponse": "7"
       },
       {
        "texte": "5 + 2",
        "reponse": "7"
       },
       {
        "texte": "6 + 3",
        "reponse": "9"
       },
       {
        "texte": "2 + 7",
        "reponse": "9"
       },
       {
        "texte": "4 + 4",
        "reponse": "8"
       },
       {
        "texte": "1 + 8",
        "reponse": "9"
       },
       {
        "texte": "5 + 5",
        "reponse": "10"
       }
      ]
     },
     {
      "id": "complements-10",
      "theme": "Calcul",
      "periode": 2,
      "titre": "Compléments à 10",
      "description": "Trouver ce qui manque pour aller jusqu'à 10. C'est la base du calcul mental.\nUtilisez les dix doigts : il montre 3 doigts, combien en reste-t-il de baissés ?",
      "exercices": [
       {
        "texte": "1 + 9",
        "reponse": "10"
       },
       {
        "texte": "2 + 8",
        "reponse": "10"
       },
       {
        "texte": "3 + 7",
        "reponse": "10"
       },
       {
        "texte": "4 + 6",
        "reponse": "10"
       },
       {
        "texte": "5 + 5",
        "reponse": "10"
       },
       {
        "texte": "6 + 4",
        "reponse": "10"
       },
       {
        "texte": "7 + 3",
        "reponse": "10"
       },
       {
        "texte": "8 + 2",
        "reponse": "10"
       },
       {
        "texte": "9 + 1",
        "reponse": "10"
       }
      ]
     },
     {
      "id": "doubles",
      "theme": "Calcul",
      "periode": 2,
      "titre": "Doubles jusqu'à 10",
      "description": "Connaître par cœur les doubles (2 + 2, 3 + 3…). Ils aident à calculer vite.",
      "exercices": [
       {
        "texte": "1 + 1",
        "reponse": "2"
       },
       {
        "texte": "2 + 2",
        "reponse": "4"
       },
       {
        "texte": "3 + 3",
        "reponse": "6"
       },
       {
        "texte": "4 + 4",
        "reponse": "8"
       },
       {
        "texte": "5 + 5",
        "reponse": "10"
       },
       {
        "texte": "6 + 6",
        "reponse": "12"
       },
       {
        "texte": "7 + 7",
        "reponse": "14"
       },
       {
        "texte": "8 + 8",
        "reponse": "16"
       },
       {
        "texte": "9 + 9",
        "reponse": "18"
       },
       {
        "texte": "10 + 10",
        "reponse": "20"
       }
      ]
     },
     {
      "id": "soustraire-10",
      "theme": "Calcul",
      "periode": 2,
      "titre": "Soustraire jusqu'à 10",
      "description": "Enlever : « j'ai 8 bonbons, j'en mange 3 ». Commencez avec des objets qu'on retire vraiment.",
      "exercices": [
       {
        "texte": "5 − 2",
        "reponse": "3"
       },
       {
        "texte": "7 − 3",
        "reponse": "4"
       },
       {
        "texte": "9 − 4",
        "reponse": "5"
       },
       {
        "texte": "10 − 6",
        "reponse": "4"
       },
       {
        "texte": "8 − 8",
        "reponse": "0"
       },
       {
        "texte": "6 − 1",
        "reponse": "5"
       },
       {
        "texte": "J'ai 8 billes, j'en perds 3. Combien m'en reste-t-il ?",
        "reponse": "5 billes (8 − 3 = 5)."
       }
      ]
     },
     {
      "id": "nombres-100",
      "theme": "Nombres",
      "periode": 3,
      "titre": "Lire et écrire les nombres jusqu'à 100",
      "description": "Comprendre les dizaines et les unités : 34, c'est 3 paquets de dix et 4 unités.\nFaites des paquets de 10 avec des bâtonnets ou des pâtes.",
      "exercices": [
       {
        "texte": "Écrivez 27 : il le lit.",
        "reponse": "vingt-sept"
       },
       {
        "texte": "Écrivez 54 : il le lit.",
        "reponse": "cinquante-quatre"
       },
       {
        "texte": "Dictez « quarante-trois » : il l'écrit.",
        "reponse": "43"
       },
       {
        "texte": "Dans 68, combien de dizaines ?",
        "reponse": "6 dizaines (et 8 unités)."
       },
       {
        "texte": "Il compte de 10 en 10 jusqu'à 100.",
        "reponse": "10, 20, 30, 40, 50, 60, 70, 80, 90, 100."
       },
       {
        "texte": "Il compte de 70 à 85.",
        "reponse": "70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85."
       },
       {
        "texte": "Il compare 39 et 41.",
        "reponse": "41 est plus grand (39 < 41)."
       }
      ]
     },
     {
      "id": "additionner-20",
      "theme": "Calcul",
      "periode": 3,
      "titre": "Additionner jusqu'à 20",
      "description": "Passer la dizaine : 8 + 5, c'est 8 + 2 + 3. Les compléments à 10 servent ici.",
      "exercices": [
       {
        "texte": "8 + 5",
        "reponse": "13"
       },
       {
        "texte": "9 + 4",
        "reponse": "13"
       },
       {
        "texte": "7 + 6",
        "reponse": "13"
       },
       {
        "texte": "10 + 7",
        "reponse": "17"
       },
       {
        "texte": "6 + 6",
        "reponse": "12"
       },
       {
        "texte": "9 + 9",
        "reponse": "18"
       },
       {
        "texte": "12 + 5",
        "reponse": "17"
       }
      ]
     },
     {
      "id": "problemes",
      "theme": "Problèmes",
      "periode": 4,
      "titre": "Résoudre de petits problèmes",
      "description": "Comprendre une histoire avec des nombres et trouver si on ajoute ou on enlève.\nLisez le problème à voix haute ; il peut dessiner pour s'aider.",
      "exercices": [
       {
        "texte": "Lina a 4 billes, on lui en donne 3. Combien en a-t-elle ?",
        "reponse": "7 billes (4 + 3 = 7)."
       },
       {
        "texte": "Il y a 10 oiseaux, 4 s'envolent. Combien en reste-t-il ?",
        "reponse": "6 oiseaux (10 − 4 = 6)."
       },
       {
        "texte": "Adam a 6 ans, son frère a 3 ans de plus. Quel âge a-t-il ?",
        "reponse": "9 ans (6 + 3 = 9)."
       },
       {
        "texte": "J'ai 2 boîtes de 5 crayons. Combien de crayons ?",
        "reponse": "10 crayons (5 + 5 = 10)."
       },
       {
        "texte": "Il invente un problème avec 5 et 2.",
        "reponse": "Par ex. « J'ai 5 bonbons, j'en mange 2 : il m'en reste 3. » Vérifiez qu'il sait le résoudre."
       }
      ]
     },
     {
      "id": "formes",
      "theme": "Espace et géométrie",
      "periode": 2,
      "titre": "Les formes : carré, rectangle, triangle, cercle",
      "description": "Reconnaître et nommer les formes simples, dans les objets de la maison.",
      "exercices": [
       {
        "texte": "Il trouve un objet rond dans la pièce.",
        "reponse": "Une assiette, une horloge, un bouton… tout ce qui a la forme d'un cercle."
       },
       {
        "texte": "Il dessine un carré.",
        "reponse": "4 côtés de la même longueur, 4 coins droits."
       },
       {
        "texte": "Il dessine un triangle.",
        "reponse": "3 côtés droits, 3 coins."
       },
       {
        "texte": "Il dit combien de côtés a un rectangle.",
        "reponse": "4 côtés (2 longs et 2 courts)."
       },
       {
        "texte": "Il trouve un rectangle dans la cuisine.",
        "reponse": "Une porte de placard, une tablette de chocolat, la table…"
       }
      ]
     },
     {
      "id": "se-reperer",
      "theme": "Espace et géométrie",
      "periode": 3,
      "titre": "Se repérer : devant, derrière, à gauche, à droite",
      "description": "Utiliser les mots de position et repérer sa droite et sa gauche.",
      "exercices": [
       {
        "texte": "Il lève la main droite.",
        "reponse": "La main avec laquelle la plupart des gens écrivent ; vérifiez que ce n'est pas la gauche."
       },
       {
        "texte": "Il pose le livre à gauche de la tasse.",
        "reponse": "Le livre est du côté de sa main gauche par rapport à la tasse."
       },
       {
        "texte": "Il se met derrière la chaise.",
        "reponse": "La chaise est entre vous et lui."
       },
       {
        "texte": "Il dit ce qui est au-dessus de la table.",
        "reponse": "Ce qui est plus haut que la table (lampe, plafond…), pas « sur » la table."
       },
       {
        "texte": "Il suit un chemin : 3 pas devant, 2 à droite.",
        "reponse": "3 pas en avant, puis il tourne à droite et fait 2 pas."
       }
      ]
     },
     {
      "id": "mesures",
      "theme": "Grandeurs et mesures",
      "periode": 4,
      "titre": "Mesurer et comparer : longueurs et monnaie",
      "description": "Comparer des longueurs, mesurer avec une règle en centimètres, reconnaître les pièces et billets.",
      "exercices": [
       {
        "texte": "Il range 3 crayons du plus court au plus long.",
        "reponse": "Vérifiez en les alignant au même bout."
       },
       {
        "texte": "Il mesure un crayon avec la règle.",
        "reponse": "Il commence au 0 de la règle, pas au bord ; résultat en cm."
       },
       {
        "texte": "Il trace un trait de 5 cm.",
        "reponse": "Du 0 au 5 de la règle."
       },
       {
        "texte": "Il fait 5 € avec des pièces de 1 € et 2 €.",
        "reponse": "Par ex. 2 € + 2 € + 1 €, ou 2 € + 1 € + 1 € + 1 €."
       },
       {
        "texte": "Il dit combien font 2 billets de 10 €.",
        "reponse": "20 €"
       }
      ]
     },
     {
      "id": "temps-heure",
      "theme": "Grandeurs et mesures",
      "periode": 5,
      "titre": "Les jours, les mois et l'heure juste",
      "description": "Connaître les jours de la semaine, les mois, et lire l'heure juste (8 h, 9 h…).",
      "exercices": [
       {
        "texte": "Il récite les jours de la semaine.",
        "reponse": "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche."
       },
       {
        "texte": "Quel jour était-on hier ?",
        "reponse": "Le jour d'avant aujourd'hui (si on est jeudi : mercredi)."
       },
       {
        "texte": "Il récite les mois de l'année.",
        "reponse": "janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre."
       },
       {
        "texte": "Montrez une horloge à 3 h : il lit l'heure.",
        "reponse": "3 heures (petite aiguille sur le 3, grande sur le 12)."
       },
       {
        "texte": "Montrez une horloge à 8 h : il lit l'heure.",
        "reponse": "8 heures (petite aiguille sur le 8, grande sur le 12)."
       }
      ]
     }
    ]
   },
   {
    "matiere": "qlm",
    "chapitres": [
     {
      "id": "vivant",
      "theme": "Le vivant",
      "periode": 1,
      "titre": "Le vivant et le non-vivant",
      "description": "Savoir ce qui est vivant (naît, grandit, se nourrit, meurt) et ce qui ne l'est pas.",
      "exercices": [
       {
        "texte": "Il dit si un caillou est vivant.",
        "reponse": "Non : il ne naît pas, ne grandit pas, ne se nourrit pas."
       },
       {
        "texte": "Il dit si un arbre est vivant, et pourquoi.",
        "reponse": "Oui : il naît d'une graine, grandit, se nourrit (eau, lumière) et meurt un jour."
       },
       {
        "texte": "Il trie : chat, chaise, fleur, voiture.",
        "reponse": "Vivants : chat, fleur · Non vivants : chaise, voiture."
       },
       {
        "texte": "Il dit ce dont une plante a besoin pour vivre.",
        "reponse": "De l'eau, de la lumière, de l'air (et de la terre pour la plupart)."
       }
      ]
     },
     {
      "id": "corps",
      "theme": "Le vivant",
      "periode": 2,
      "titre": "Mon corps et ma santé",
      "description": "Nommer les parties du corps, les cinq sens, et les bons gestes : se laver les mains, dormir, manger varié.",
      "exercices": [
       {
        "texte": "Il montre et nomme 5 parties du corps.",
        "reponse": "Par ex. tête, bras, main, jambe, pied."
       },
       {
        "texte": "Il cite les cinq sens.",
        "reponse": "la vue, l'ouïe, l'odorat, le goût, le toucher."
       },
       {
        "texte": "Avec quoi sent-on une odeur ?",
        "reponse": "Avec le nez (c'est l'odorat)."
       },
       {
        "texte": "Il explique quand se laver les mains.",
        "reponse": "Avant de manger, après les toilettes, en rentrant dehors, après s'être mouché."
       },
       {
        "texte": "Il compose un repas équilibré.",
        "reponse": "Un légume, un féculent (pâtes, riz, pain), une viande/poisson/œuf, un produit laitier, un fruit, de l'eau."
       }
      ]
     },
     {
      "id": "animaux",
      "theme": "Le vivant",
      "periode": 3,
      "titre": "Les animaux : comment ils naissent et se nourrissent",
      "description": "Observer que certains animaux naissent d'un œuf, d'autres du ventre de leur mère ; ce qu'ils mangent.",
      "exercices": [
       {
        "texte": "La poule naît-elle d'un œuf ?",
        "reponse": "Oui."
       },
       {
        "texte": "Il cite un animal qui mange de l'herbe.",
        "reponse": "Par ex. la vache, le mouton, le lapin, le cheval."
       },
       {
        "texte": "Il cite un animal qui mange d'autres animaux.",
        "reponse": "Par ex. le lion, le loup, le renard, le chat."
       },
       {
        "texte": "Il dessine le cycle : œuf, poussin, poule.",
        "reponse": "Trois dessins dans l'ordre œuf → poussin → poule, avec des flèches."
       }
      ]
     },
     {
      "id": "plantes",
      "theme": "Le vivant",
      "periode": 4,
      "titre": "Faire pousser une plante",
      "description": "Semer une graine (lentille, haricot) et observer chaque jour. Noter ce qui change.",
      "exercices": [
       {
        "texte": "Il sème une lentille dans du coton.",
        "reponse": "Coton humide, lentille posée dessus, à la lumière ; arroser un peu chaque jour."
       },
       {
        "texte": "Il dessine sa plante après 3 jours.",
        "reponse": "On voit une petite racine blanche et souvent une petite tige."
       },
       {
        "texte": "Il nomme : racine, tige, feuille.",
        "reponse": "Racine : en bas, dans la terre · Tige : la partie qui monte · Feuille : la partie verte."
       },
       {
        "texte": "Il dit ce qui se passe sans eau.",
        "reponse": "La plante se dessèche, se fane, puis meurt."
       }
      ]
     },
     {
      "id": "matiere-eau",
      "theme": "La matière",
      "periode": 3,
      "titre": "L'eau : liquide, glace, vapeur",
      "description": "Observer l'eau sous ses trois formes à la maison : le glaçon qui fond, la vapeur de la casserole.",
      "exercices": [
       {
        "texte": "Il met un glaçon dans un bol et observe.",
        "reponse": "Le glaçon fond : la glace (solide) devient de l'eau (liquide)."
       },
       {
        "texte": "Il explique d'où vient la buée sur la vitre.",
        "reponse": "La vapeur d'eau de l'air chaud redevient de petites gouttes d'eau sur la vitre froide."
       },
       {
        "texte": "Il dit ce qui fond au soleil : beurre ou caillou ?",
        "reponse": "Le beurre."
       }
      ]
     },
     {
      "id": "temps-passe",
      "theme": "Le temps",
      "periode": 2,
      "titre": "Se repérer dans le temps : jour, semaine, saisons",
      "description": "Situer des événements : avant, après, hier, demain ; les quatre saisons ; sa propre histoire.",
      "exercices": [
       {
        "texte": "Il cite les quatre saisons.",
        "reponse": "le printemps, l'été, l'automne, l'hiver."
       },
       {
        "texte": "Dans quelle saison fait-il le plus froid ?",
        "reponse": "L'hiver."
       },
       {
        "texte": "Il range : bébé, enfant, adulte.",
        "reponse": "bébé, enfant, adulte."
       },
       {
        "texte": "Il raconte ce qu'il a fait hier.",
        "reponse": "Des faits d'hier, dans l'ordre, avec des verbes au passé."
       },
       {
        "texte": "Il fait une frise de sa journée.",
        "reponse": "Dessins dans l'ordre : réveil, repas, activités, coucher."
       }
      ]
     },
     {
      "id": "espace",
      "theme": "L'espace",
      "periode": 4,
      "titre": "Se repérer dans l'espace : maison, quartier, plan",
      "description": "Lire un plan simple, décrire le chemin de la maison à un lieu proche.",
      "exercices": [
       {
        "texte": "Il dessine le plan de sa chambre.",
        "reponse": "Vue de dessus : le lit, la porte, la fenêtre aux bonnes places."
       },
       {
        "texte": "Il décrit le chemin jusqu'à la boulangerie.",
        "reponse": "Les étapes dans l'ordre avec « à droite, à gauche, tout droit »."
       },
       {
        "texte": "Il trouve sa rue sur un plan.",
        "reponse": "Aidez-le avec un repère connu (l'école, un parc)."
       },
       {
        "texte": "Il cite une ville et un pays.",
        "reponse": "Par ex. Paris (ville) et la France (pays)."
       }
      ]
     }
    ]
   },
   {
    "matiere": "lv",
    "chapitres": [
     {
      "id": "saluer",
      "theme": "Anglais",
      "periode": 1,
      "titre": "Se saluer et se présenter",
      "description": "Dire bonjour, au revoir, son prénom et son âge en anglais. À l'oral seulement au CP.",
      "exercices": [
       {
        "texte": "Il dit « Hello! » et « Goodbye! ».",
        "reponse": "Hello = bonjour · Goodbye = au revoir."
       },
       {
        "texte": "Il répond à « What's your name? ».",
        "reponse": "« My name is … » (son prénom)."
       },
       {
        "texte": "Il répond à « How old are you? ».",
        "reponse": "« I'm six » (ou son âge : seven = 7)."
       },
       {
        "texte": "Il dit « Thank you ».",
        "reponse": "Thank you = merci (« th » : la langue entre les dents)."
       }
      ]
     },
     {
      "id": "compter-anglais",
      "theme": "Anglais",
      "periode": 2,
      "titre": "Compter jusqu'à 10 en anglais",
      "description": "Compter de one à ten avec une comptine ou sur les doigts.",
      "exercices": [
       {
        "texte": "Il compte de 1 à 5 en anglais.",
        "reponse": "one, two, three, four, five."
       },
       {
        "texte": "Il compte de 1 à 10 en anglais.",
        "reponse": "one, two, three, four, five, six, seven, eight, nine, ten."
       },
       {
        "texte": "Montrez 7 doigts : il dit le nombre en anglais.",
        "reponse": "seven"
       }
      ]
     },
     {
      "id": "couleurs-anglais",
      "theme": "Anglais",
      "periode": 3,
      "titre": "Les couleurs en anglais",
      "description": "Nommer les couleurs principales : red, blue, green, yellow…",
      "exercices": [
       {
        "texte": "Il dit « red » en montrant un objet rouge.",
        "reponse": "red = rouge."
       },
       {
        "texte": "Il nomme 4 couleurs en anglais.",
        "reponse": "Par ex. red (rouge), blue (bleu), green (vert), yellow (jaune)."
       },
       {
        "texte": "Dites « blue » : il montre un objet bleu.",
        "reponse": "blue = bleu."
       }
      ]
     },
     {
      "id": "animaux-anglais",
      "theme": "Anglais",
      "periode": 4,
      "titre": "Les animaux et la famille en anglais",
      "description": "Quelques mots du quotidien : cat, dog, mum, dad…",
      "exercices": [
       {
        "texte": "Il dit « cat » et « dog ».",
        "reponse": "cat = chat · dog = chien."
       },
       {
        "texte": "Il nomme 3 animaux en anglais.",
        "reponse": "Par ex. cat (chat), dog (chien), bird (oiseau), fish (poisson)."
       },
       {
        "texte": "Il dit « mum » et « dad ».",
        "reponse": "mum = maman · dad = papa."
       },
       {
        "texte": "Il chante une comptine en anglais.",
        "reponse": "Par ex. « Twinkle, Twinkle, Little Star » ou « Head, Shoulders, Knees and Toes »."
       }
      ]
     }
    ]
   },
   {
    "matiere": "artsplast",
    "chapitres": [
     {
      "id": "dessiner",
      "theme": "Arts plastiques",
      "periode": 1,
      "titre": "Dessiner et observer",
      "description": "Dessiner ce qu'on voit, varier les outils (crayon, feutre, craie), essayer des traits différents.",
      "exercices": [
       {
        "texte": "Il dessine un fruit posé devant lui.",
        "reponse": "Il regarde le fruit pendant qu'il dessine : forme, couleur, tache, queue."
       },
       {
        "texte": "Il remplit une feuille de traits différents.",
        "reponse": "Droits, courbes, zigzags, pointillés, spirales : au moins 4 sortes."
       },
       {
        "texte": "Il dessine sa famille.",
        "reponse": "Toutes les personnes de la maison, reconnaissables (taille, cheveux…)."
       }
      ]
     },
     {
      "id": "couleurs",
      "theme": "Arts plastiques",
      "periode": 2,
      "titre": "Les couleurs et les mélanges",
      "description": "Mélanger les couleurs primaires (rouge, jaune, bleu) pour en obtenir d'autres.",
      "exercices": [
       {
        "texte": "Il mélange jaune et bleu : quelle couleur ?",
        "reponse": "Vert."
       },
       {
        "texte": "Il mélange rouge et jaune.",
        "reponse": "Orange."
       },
       {
        "texte": "Il peint un arc-en-ciel.",
        "reponse": "Dans l'ordre : rouge, orange, jaune, vert, bleu, indigo, violet."
       }
      ]
     },
     {
      "id": "volume",
      "theme": "Arts plastiques",
      "periode": 3,
      "titre": "Construire en volume",
      "description": "Fabriquer avec de la pâte à modeler, du carton, des objets de récupération.",
      "exercices": [
       {
        "texte": "Il modèle un animal en pâte à modeler.",
        "reponse": "L'animal est reconnaissable (pattes, tête, queue)."
       },
       {
        "texte": "Il construit une maison avec des boîtes.",
        "reponse": "Elle tient debout toute seule, avec une porte et un toit."
       },
       {
        "texte": "Il fait un collage avec des papiers déchirés.",
        "reponse": "Les morceaux sont collés à plat et forment une image."
       }
      ]
     },
     {
      "id": "oeuvres",
      "theme": "Arts plastiques",
      "periode": 4,
      "titre": "Regarder une œuvre d'art",
      "description": "Observer un tableau (livre, musée, internet) et dire ce qu'on voit et ce qu'on ressent.",
      "exercices": [
       {
        "texte": "Il décrit un tableau en 3 phrases.",
        "reponse": "Ce qu'il voit, les couleurs, ce qu'il ressent."
       },
       {
        "texte": "Il dit ce qu'il aime dans une œuvre.",
        "reponse": "Une raison précise (« j'aime le bleu de la mer »), pas seulement « c'est beau »."
       },
       {
        "texte": "Il dessine « à la manière » d'un peintre.",
        "reponse": "On reconnaît le style (ex. points de couleur, formes géométriques)."
       }
      ]
     }
    ]
   },
   {
    "matiere": "musique",
    "chapitres": [
     {
      "id": "chanter",
      "theme": "Éducation musicale",
      "periode": 1,
      "titre": "Chanter des comptines et des chansons",
      "description": "Apprendre une chanson par cœur, chanter juste et en rythme.",
      "exercices": [
       {
        "texte": "Il chante une comptine en entier.",
        "reponse": "Du début à la fin, sans aide."
       },
       {
        "texte": "Il apprend une nouvelle chanson.",
        "reponse": "Il chante au moins le refrain sans aide le lendemain."
       },
       {
        "texte": "Il chante en tapant le rythme dans les mains.",
        "reponse": "Les mains tapent en même temps que les syllabes ou le temps."
       }
      ]
     },
     {
      "id": "ecouter",
      "theme": "Éducation musicale",
      "periode": 2,
      "titre": "Écouter et reconnaître",
      "description": "Écouter un morceau, dire si c'est fort ou doux, rapide ou lent, reconnaître un instrument.",
      "exercices": [
       {
        "texte": "Il dit si un morceau est rapide ou lent.",
        "reponse": "Selon le morceau : rapide (ça donne envie de bouger vite) ou lent (calme)."
       },
       {
        "texte": "Il reconnaît le son d'un piano.",
        "reponse": "Notes nettes, frappées, qui s'éteignent doucement."
       },
       {
        "texte": "Il dit ce qu'un morceau lui fait ressentir.",
        "reponse": "Une émotion nommée (joie, calme, peur…), toutes les réponses sont justes."
       }
      ]
     },
     {
      "id": "rythme",
      "theme": "Éducation musicale",
      "periode": 3,
      "titre": "Reproduire un rythme",
      "description": "Taper dans les mains un rythme simple et le reproduire.",
      "exercices": [
       {
        "texte": "Tapez 3 coups : il reproduit.",
        "reponse": "3 coups, au même rythme."
       },
       {
        "texte": "Tapez un rythme long-court-court : il reproduit.",
        "reponse": "Un coup long, puis deux coups rapides."
       },
       {
        "texte": "Il invente un rythme.",
        "reponse": "Il peut le refaire deux fois pareil."
       }
      ]
     }
    ]
   },
   {
    "matiere": "eps",
    "chapitres": [
     {
      "id": "courir",
      "theme": "EPS",
      "periode": 1,
      "titre": "Courir, sauter, lancer",
      "description": "Courir vite ou longtemps, sauter loin, lancer loin ou précis. Dehors ou dans un parc.",
      "exercices": [
       {
        "texte": "Il court jusqu'à un arbre et revient.",
        "reponse": "Il ne s'arrête pas et touche l'arbre avant de revenir."
       },
       {
        "texte": "Il saute à pieds joints le plus loin possible.",
        "reponse": "Les deux pieds partent et retombent ensemble."
       },
       {
        "texte": "Il lance une balle dans un carton.",
        "reponse": "Au moins 3 réussites sur 5."
       },
       {
        "texte": "Il court 3 minutes sans s'arrêter.",
        "reponse": "À son rythme, sans marcher."
       }
      ]
     },
     {
      "id": "equilibre",
      "theme": "EPS",
      "periode": 2,
      "titre": "Équilibre et adresse",
      "description": "Tenir sur un pied, marcher sur une ligne, attraper une balle.",
      "exercices": [
       {
        "texte": "Il tient 10 secondes sur un pied.",
        "reponse": "Sans poser l'autre pied ; essayer les deux pieds."
       },
       {
        "texte": "Il marche sur une ligne sans tomber.",
        "reponse": "Un pied devant l'autre, sans sortir de la ligne."
       },
       {
        "texte": "Il attrape une balle lancée doucement.",
        "reponse": "Avec les deux mains, sans la bloquer contre le ventre."
       }
      ]
     },
     {
      "id": "danser",
      "theme": "EPS",
      "periode": 3,
      "titre": "Danser et s'exprimer avec son corps",
      "description": "Bouger en rythme sur une musique, inventer des gestes.",
      "exercices": [
       {
        "texte": "Il danse sur une chanson.",
        "reponse": "Il suit le rythme de la musique."
       },
       {
        "texte": "Il invente 3 gestes et les enchaîne.",
        "reponse": "Il refait les 3 gestes dans le même ordre."
       },
       {
        "texte": "Il mime un animal.",
        "reponse": "On devine l'animal sans qu'il parle."
       }
      ]
     },
     {
      "id": "jeux",
      "theme": "EPS",
      "periode": 4,
      "titre": "Jeux collectifs et règles",
      "description": "Respecter une règle de jeu, jouer avec les autres, accepter de perdre.",
      "exercices": [
       {
        "texte": "Il joue à « 1, 2, 3, soleil » en respectant la règle.",
        "reponse": "Il s'immobilise quand on se retourne."
       },
       {
        "texte": "Il explique la règle d'un jeu.",
        "reponse": "Le but, comment on joue, comment on gagne."
       },
       {
        "texte": "Il fait une partie de ballon à deux.",
        "reponse": "Il passe le ballon à l'autre et respecte les règles."
       }
      ]
     }
    ]
   },
   {
    "matiere": "emc",
    "chapitres": [
     {
      "id": "regles",
      "theme": "Vivre ensemble",
      "periode": 1,
      "titre": "Les règles de la maison et de la classe",
      "description": "Comprendre à quoi servent les règles et les respecter.",
      "exercices": [
       {
        "texte": "Il cite 3 règles de la maison.",
        "reponse": "Par ex. se laver les mains avant de manger, ranger ses jouets, parler poliment."
       },
       {
        "texte": "Il explique pourquoi on lève la main pour parler.",
        "reponse": "Pour parler chacun son tour et que tout le monde s'entende."
       },
       {
        "texte": "Il dit ce qui se passe sans règles dans un jeu.",
        "reponse": "Ça devient injuste, on se dispute, le jeu ne marche plus."
       }
      ]
     },
     {
      "id": "emotions",
      "theme": "Vivre ensemble",
      "periode": 2,
      "titre": "Dire ce que je ressens",
      "description": "Nommer ses émotions (joie, colère, peur, tristesse) et celles des autres.",
      "exercices": [
       {
        "texte": "Il nomme 4 émotions.",
        "reponse": "la joie, la tristesse, la colère, la peur."
       },
       {
        "texte": "Il raconte un moment où il a eu peur.",
        "reponse": "Un vrai souvenir ; écoutez sans juger."
       },
       {
        "texte": "Il dit comment calmer sa colère.",
        "reponse": "Respirer lentement, s'éloigner un moment, dire ce qui ne va pas avec des mots."
       }
      ]
     },
     {
      "id": "respect",
      "theme": "Vivre ensemble",
      "periode": 3,
      "titre": "Respecter les autres",
      "description": "Politesse, partage, aider quelqu'un, accepter les différences.",
      "exercices": [
       {
        "texte": "Il dit 3 mots de politesse.",
        "reponse": "bonjour, s'il te plaît, merci (aussi : pardon, au revoir)."
       },
       {
        "texte": "Il raconte une fois où il a aidé quelqu'un.",
        "reponse": "Un exemple concret (porter, prêter, consoler…)."
       },
       {
        "texte": "Il explique pourquoi on ne se moque pas.",
        "reponse": "Parce que ça fait de la peine et qu'on doit respecter les autres."
       }
      ]
     },
     {
      "id": "symboles",
      "theme": "Vivre ensemble",
      "periode": 4,
      "titre": "Les symboles de la France",
      "description": "Reconnaître le drapeau, la devise « Liberté, Égalité, Fraternité », Marianne.",
      "exercices": [
       {
        "texte": "Il dessine le drapeau français.",
        "reponse": "Trois bandes verticales : bleu (côté du mât), blanc, rouge."
       },
       {
        "texte": "Il récite la devise de la France.",
        "reponse": "Liberté, Égalité, Fraternité."
       },
       {
        "texte": "Il reconnaît Marianne sur une pièce ou un timbre.",
        "reponse": "Une femme de profil avec un bonnet : c'est Marianne, symbole de la République."
       }
      ]
     }
    ]
   }
  ]
 }
};
