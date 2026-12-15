// Contenu pédagogique de la DÉMO.
// Structure : cycle → niveau → matière → thème → objectif → exercices.
// Les objectifs du cycle 1 « Langage » suivent l'organisation du programme officiel de maternelle
// (thèmes et repères d'âge : avant 4 ans = PS, à partir de 4 ans = MS, à partir de 5 ans = GS).
// Les intitulés et les exercices sont reformulés pour la démo : ils seront remplacés par
// l'extraction relue des PDF officiels avant la mise en service.

export const CYCLES = [
  { id: 'c1', nom: 'Cycle 1', groupe: 'Maternelle', niveaux: [['PS', 'Petite section'], ['MS', 'Moyenne section'], ['GS', 'Grande section']] },
  { id: 'c2', nom: 'Cycle 2', groupe: 'Primaire', niveaux: [['CP', 'CP'], ['CE1', 'CE1'], ['CE2', 'CE2']] },
  { id: 'c3', nom: 'Cycle 3', groupe: 'Primaire et collège', niveaux: [['CM1', 'CM1'], ['CM2', 'CM2'], ['6e', '6e']] },
  { id: 'c4', nom: 'Cycle 4', groupe: 'Collège', niveaux: [['5e', '5e'], ['4e', '4e'], ['3e', '3e']] }
];

// Les enseignements (« matières ») par cycle, avec leur présentation courte (le « spitch » de chaque enseignement).
// Les intitulés suivent les programmes ; les présentations sont reformulées pour la démo.
export const MATIERES = {
  langage: { nom: 'Langage', long: 'Langage oral et écrit', couleur: '#2F5BEA', cycles: ['c1'], description: 'Parler, écouter, enrichir son vocabulaire, et se préparer à lire et à écrire.' },
  maths: { nom: 'Mathématiques', long: 'Mathématiques', couleur: '#8B5CF6', cycles: ['c1', 'c2', 'c3', 'c4'], description: 'Nombres, calcul, formes et grandeurs : comprendre, compter, raisonner.' },
  physique: { nom: 'Activités physiques', long: 'Agir à travers les activités physiques', couleur: '#16A34A', cycles: ['c1'], description: 'Se déplacer, s\'équilibrer, lancer, coopérer : bouger pour grandir.' },
  arts: { nom: 'Arts', long: 'Agir à travers les activités artistiques', couleur: '#F59E0B', cycles: ['c1'], description: 'Dessiner, chanter, écouter, créer avec ses mains et sa voix.' },
  temps: { nom: 'Temps et espace', long: 'Se repérer dans le temps et l\'espace', couleur: '#0EA5E9', cycles: ['c1'], description: 'Les jours, les saisons, avant et après ; dessus, dessous, devant, derrière.' },
  monde: { nom: 'Découvrir le monde', long: 'Découvrir le monde du vivant, de la matière et des objets', couleur: '#10B981', cycles: ['c1'], description: 'Observer les animaux, les plantes, l\'eau, les objets, et se poser des questions.' },
  evar: { nom: 'Vivre ensemble', long: 'Éducation à la vie affective et relationnelle', couleur: '#EC4899', cycles: ['c1'], description: 'Exprimer ses émotions, respecter les autres et son corps, demander de l\'aide.' },
  francais: { nom: 'Français', long: 'Français', couleur: '#2F5BEA', cycles: ['c2', 'c3', 'c4'], description: 'Lire, écrire, parler, et comprendre la langue.' },
  lv: { nom: 'Langues vivantes', long: 'Langues vivantes', couleur: '#EC4899', cycles: ['c2', 'c3', 'c4'], description: 'Comprendre et parler une autre langue.' },
  qlm: { nom: 'Questionner le monde', long: 'Questionner le monde', couleur: '#10B981', cycles: ['c2'], description: 'Le vivant, la matière, les objets, le temps et l\'espace.' },
  sciences: { nom: 'Sciences et technologie', long: 'Sciences et technologie', couleur: '#10B981', cycles: ['c3'], description: 'Observer, expérimenter, comprendre comment le monde fonctionne.' },
  histgeo: { nom: 'Histoire-géographie', long: 'Histoire et géographie', couleur: '#B45309', cycles: ['c3', 'c4'], description: 'Se repérer dans le temps et sur la carte.' },
  svt: { nom: 'SVT', long: 'Sciences de la vie et de la Terre', couleur: '#16A34A', cycles: ['c4'], description: 'Le vivant, le corps humain, la planète.' },
  physchimie: { nom: 'Physique-chimie', long: 'Physique-chimie', couleur: '#0EA5E9', cycles: ['c4'], description: 'La matière, l\'énergie, les mouvements.' },
  techno: { nom: 'Technologie', long: 'Technologie', couleur: '#64748B', cycles: ['c4'], description: 'Les objets techniques et leur fonctionnement.' },
  artsplast: { nom: 'Arts plastiques', long: 'Arts plastiques', couleur: '#F59E0B', cycles: ['c2', 'c3', 'c4'], description: 'Dessiner, peindre, construire, regarder des œuvres.' },
  musique: { nom: 'Éducation musicale', long: 'Éducation musicale', couleur: '#A855F7', cycles: ['c2', 'c3', 'c4'], description: 'Chanter, écouter, jouer avec les sons.' },
  eps: { nom: 'EPS', long: 'Éducation physique et sportive', couleur: '#16A34A', cycles: ['c2', 'c3', 'c4'], description: 'Courir, sauter, nager, jouer ensemble.' },
  emc: { nom: 'EMC', long: 'Enseignement moral et civique', couleur: '#64748B', cycles: ['c2', 'c3', 'c4'], description: 'Vivre ensemble, respecter les règles, débattre.' }
};

// [id, matière, niveau, thème, titre, [exercices]]
const O = [
  // ---------- Langage, PS ----------
  ['l-ps-1', 'langage', 'PS', 'Enrichir son vocabulaire', 'Trouver un objet nommé par l\'adulte', [
    'Posez 4 objets du quotidien sur la table. Dites : « Donne-moi la cuillère. » L\'enfant vous la tend.',
    'Même jeu avec des objets de la salle de bain : brosse, savon, serviette.',
    'Dans un imagier, demandez : « Montre-moi le chat. »']],
  ['l-ps-2', 'langage', 'PS', 'Enrichir son vocabulaire', 'Trouver l\'intrus dans une petite série', [
    'Montrez une pomme, une banane, une poire et une voiture. Demandez : « Lequel n\'est pas un fruit ? »',
    'Même jeu avec trois animaux et une chaussure.']],
  ['l-ps-3', 'langage', 'PS', 'Développer sa syntaxe', 'Utiliser il, elle, ils, elles', [
    'Montrez une image d\'un garçon qui mange. Demandez : « Qu\'est-ce qu\'il fait ? » L\'enfant répond « Il mange ».',
    'Même chose avec une fille qui court : « Elle court ».',
    'Avec deux enfants qui jouent : « Ils jouent ».']],
  ['l-ps-4', 'langage', 'PS', 'Articuler distinctement', 'Articuler t/k, f/s et m/n', [
    'Montrez l\'image d\'une cour, puis celle d\'une tour. Demandez à l\'enfant de dire chaque mot.',
    'Même jeu avec un cube et un tube.',
    'Faites-lui dire « mou », puis « nous », lentement.']],
  ['l-ps-5', 'langage', 'PS', 'Produire des discours variés', 'Dire ce qu\'on est en train de faire', [
    'Pendant qu\'il range ses jouets, demandez : « Qu\'est-ce que tu fais ? »',
    'Après le goûter, demandez : « Qu\'est-ce que tu as mangé ? »']],
  ['l-ps-6', 'langage', 'PS', 'Se préparer à lire', 'Scander les syllabes de son prénom', [
    'Tapez dans les mains à chaque syllabe de son prénom : A-dam.',
    'Même jeu avec « pa-pa », « ma-man », « cho-co-lat ».']],
  ['l-ps-7', 'langage', 'PS', 'Se préparer à écrire', 'Tracer des traits et des ronds', [
    'Sur une grande feuille, tracez ensemble des traits qui descendent comme la pluie.',
    'Dessinez des ronds comme des ballons, en tournant toujours dans le même sens.']],
  // ---------- Langage, MS ----------
  ['l-ms-1', 'langage', 'MS', 'Enrichir son vocabulaire', 'Trouver un mot qui veut dire la même chose', [
    'Demandez : « Un autre mot pour content ? » (heureux, joyeux).',
    'Même jeu avec « petit » (minuscule) et « rapide » (vite).']],
  ['l-ms-2', 'langage', 'MS', 'Développer sa syntaxe', 'Raconter avec « d\'abord, ensuite, enfin »', [
    'Demandez-lui de raconter comment il s\'habille le matin avec « d\'abord… ensuite… enfin… ».',
    'Même chose pour une recette simple faite ensemble.']],
  ['l-ms-3', 'langage', 'MS', 'Articuler distinctement', 'Articuler f/v, s/z et p/b', [
    'Faites-lui dire « fou » puis « vous ».',
    'Faites-lui dire « poisson » puis « poison ».',
    'Faites-lui dire « pain » puis « bain ».']],
  ['l-ms-4', 'langage', 'MS', 'Produire des discours variés', 'Réciter une comptine en entier', [
    'Choisissez une comptine connue et demandez-lui de la dire sans aide.',
    'Le lendemain, demandez-la de nouveau, sans la rappeler avant.']],
  ['l-ms-5', 'langage', 'MS', 'Se préparer à lire', 'Reconnaître le nom des lettres de son prénom', [
    'Écrivez son prénom en capitales. Montrez chaque lettre : il la nomme.',
    'Mélangez les lettres découpées de son prénom : il les remet dans l\'ordre.']],
  ['l-ms-6', 'langage', 'MS', 'Se préparer à écrire', 'Écrire son prénom en capitales', [
    'Il écrit son prénom en capitales en regardant un modèle.',
    'Il l\'écrit sans modèle.']],
  // ---------- Langage, GS ----------
  ['l-gs-1', 'langage', 'GS', 'Enrichir son vocabulaire', 'Nommer ses émotions', [
    'Montrez des visages (joie, peur, colère, tristesse). Il nomme chaque émotion.',
    'Demandez : « Comment tu te sens quand ton ami part ? »']],
  ['l-gs-2', 'langage', 'GS', 'Développer sa syntaxe', 'Utiliser nous et vous', [
    'Demandez-lui de raconter une sortie en famille en commençant par « Nous… ».',
    'Il pose une question à deux personnes en commençant par « Vous… ».']],
  ['l-gs-3', 'langage', 'GS', 'Articuler distinctement', 'Articuler ch/s et ch/j', [
    'Faites-lui dire « chou » puis « sou ».',
    'Faites-lui dire « chou » puis « joue ».']],
  ['l-gs-4', 'langage', 'GS', 'Se préparer à lire', 'Trouver des mots qui riment', [
    'Dites « bateau » : il trouve un mot qui rime (gâteau, château).',
    'Dites « lapin » : il trouve un mot qui rime (sapin, matin).',
    'Dans une liste de trois mots, il dit lequel ne rime pas.']],
  ['l-gs-5', 'langage', 'GS', 'Se préparer à lire', 'Entendre le premier son d\'un mot', [
    'Dites « moto ». Demandez : « Quel son tu entends au début ? » (mmm).',
    'Il trouve un objet de la maison qui commence par le même son que « sac ».']],
  ['l-gs-6', 'langage', 'GS', 'Se préparer à écrire', 'Écrire son prénom en attaché', [
    'Il écrit son prénom en attaché avec un modèle.',
    'Il l\'écrit sans modèle, en tenant bien son crayon.']],
  // ---------- Mathématiques, cycle 1 ----------
  ['m-ps-1', 'maths', 'PS', 'Les nombres', 'Donner 1, 2 ou 3 objets', [
    'Demandez : « Donne-moi 2 bonbons. »',
    'Demandez : « Donne-moi 3 cubes. »']],
  ['m-ps-2', 'maths', 'PS', 'Les formes', 'Reconnaître un rond', [
    'Parmi des formes découpées, il montre les ronds.',
    'Dans la maison, il trouve un objet rond.']],
  ['m-ps-3', 'maths', 'PS', 'Comparer', 'Dire qui en a le plus', [
    'Faites deux tas de jetons (2 et 5). Demandez : « Où il y en a le plus ? »']],
  ['m-ms-1', 'maths', 'MS', 'Les nombres', 'Compter jusqu\'à 10', [
    'Il compte à voix haute jusqu\'à 10 sans se tromper.',
    'Il compte 7 cuillères posées sur la table.']],
  ['m-ms-2', 'maths', 'MS', 'Les formes', 'Reconnaître carré, rond et triangle', [
    'Il trie des formes découpées en trois tas.']],
  ['m-gs-1', 'maths', 'GS', 'Les nombres', 'Décomposer 5', [
    'Avec 5 jetons dans les deux mains, il dit combien il y en a dans chaque main.',
    'Il trouve deux façons de faire 5 : 4 et 1, 3 et 2.']],
  ['m-gs-2', 'maths', 'GS', 'Les nombres', 'Compter jusqu\'à 30', [
    'Il compte à voix haute jusqu\'à 30.']],
  // ---------- Activités physiques, cycle 1 ----------
  ['p-ps-1', 'physique', 'PS', 'Se déplacer', 'Marcher à reculons', [
    'Il marche à reculons sur 5 pas sans tomber.']],
  ['p-ps-2', 'physique', 'PS', 'Équilibre', 'Tenir sur un pied', [
    'Il tient sur un pied pendant que vous comptez jusqu\'à 3.']],
  ['p-ms-1', 'physique', 'MS', 'Lancer', 'Lancer un ballon vers une cible', [
    'Il lance un ballon dans un carton placé à 2 mètres.']],
  ['p-gs-1', 'physique', 'GS', 'Se déplacer', 'Sauter à pieds joints', [
    'Il saute à pieds joints par-dessus une corde posée au sol, 5 fois de suite.']],
  // ---------- Arts, cycle 1 ----------
  ['a-ps-1', 'arts', 'PS', 'Arts visuels', 'Nommer les couleurs principales', [
    'Il nomme le rouge, le bleu et le jaune sur des feutres.']],
  ['a-ms-1', 'arts', 'MS', 'Univers sonores', 'Chanter une chanson en entier', [
    'Il chante une chanson apprise, du début à la fin.']],
  // ---------- Se repérer dans le temps et l'espace, cycle 1 ----------
  ['t-ps-1', 'temps', 'PS', 'L\'espace', 'Dessus, dessous, dedans', [
    'Il pose le doudou sur la chaise, puis sous la chaise.', 'Il met la balle dans la boîte, puis à côté.']],
  ['t-ms-1', 'temps', 'MS', 'Le temps', 'Les moments de la journée', [
    'Il dit ce qu\'on fait le matin, le midi, le soir.', 'Il remet 3 images d\'une journée dans l\'ordre.']],
  ['t-gs-1', 'temps', 'GS', 'Le temps', 'Les jours de la semaine', [
    'Il récite les 7 jours dans l\'ordre.', 'Il dit quel jour on est, hier et demain.']],
  // ---------- Découvrir le monde, cycle 1 ----------
  ['w-ps-1', 'monde', 'PS', 'Le vivant', 'Nommer les parties du corps', [
    'Il montre et nomme : tête, bras, jambes, ventre.', 'Il montre et nomme : yeux, nez, bouche, oreilles.']],
  ['w-ms-1', 'monde', 'MS', 'La matière', 'Ce qui flotte et ce qui coule', [
    'Dans une bassine, il essaie 5 objets et dit lesquels flottent.']],
  ['w-gs-1', 'monde', 'GS', 'Le vivant', 'Le cycle d\'une plante', [
    'Il fait pousser une graine et dessine les étapes.', 'Il remet dans l\'ordre : graine, pousse, fleur.']],
  ['v-ps-1', 'evar', 'PS', 'Les émotions', 'Dire s\'il est content ou triste', ['Avec une image de visage, il dit : content, triste, en colère.', 'Il dit comment il se sent aujourd\'hui.']],
  ['v-ms-1', 'evar', 'MS', 'Vivre ensemble', 'Attendre son tour', ['Dans un jeu de société, il attend son tour sans s\'énerver.']],
  // ---------- Cycle 2 (démo) ----------
  ['f-cp-1', 'francais', 'CP', 'Lire', 'Lire des syllabes simples', [
    'Écrivez « ma, mi, mo, lu, la ». Il les lit à voix haute.',
    'Il lit les mots « ami », « moto », « lune ».']],
  ['f-cp-2', 'francais', 'CP', 'Écrire', 'Écrire des mots simples sous dictée', [
    'Dictez « papa », « moto », « vélo ». Il les écrit.']],
  ['m-cp-1', 'maths', 'CP', 'Les nombres', 'Additionner jusqu\'à 10', [
    'Demandez « 3 + 4 ». Il répond avec ou sans ses doigts.',
    'Demandez « 5 + 5 ».']],
  ['m-cp-2', 'maths', 'CP', 'Les nombres', 'Lire les nombres jusqu\'à 100', [
    'Écrivez 27, 54, 81. Il les lit.']],
  ['m-cp-3', 'maths', 'CP', 'Calcul', 'Compléments à 10', ['1 + 9', '2 + 8', '3 + 7', '4 + 6', '5 + 5', '6 + 4', '7 + 3', '8 + 2', '9 + 1']],
  ['m-cp-4', 'maths', 'CP', 'Calcul', 'Doubles jusqu\'à 10', ['1 + 1', '2 + 2', '3 + 3', '4 + 4', '5 + 5', '6 + 6', '7 + 7', '8 + 8', '9 + 9', '10 + 10']],
  ['m-ce1-1', 'maths', 'CE1', 'Multiplication', 'Table de 2', ['2 × 1', '2 × 2', '2 × 3', '2 × 4', '2 × 5', '2 × 6', '2 × 7', '2 × 8', '2 × 9', '2 × 10']],
  ['m-ce1-2', 'maths', 'CE1', 'Multiplication', 'Table de 5', ['5 × 1', '5 × 2', '5 × 3', '5 × 4', '5 × 5', '5 × 6', '5 × 7', '5 × 8', '5 × 9', '5 × 10']],
  ['m-ce2-1', 'maths', 'CE2', 'Multiplication', 'Table de 3', ['3 × 1', '3 × 2', '3 × 3', '3 × 4', '3 × 5', '3 × 6', '3 × 7', '3 × 8', '3 × 9', '3 × 10']]
];

// Réponses pour le parent (jamais montrées à l'enfant). Les calculs simples (« 7 × 8 ») sont calculés tout seuls.
export function reponseAuto(t) {
  const m = String(t).match(/^\s*(\d+)\s*([+×x*−-])\s*(\d+)\s*$/); if (!m) return '';
  const a = +m[1], b = +m[3]; return String(m[2] === '+' ? a + b : '×x*'.includes(m[2]) ? a * b : a - b);
}
const REPONSES = {
"Écrivez « ma, mi, mo, lu, la ». Il les lit à voix haute.": "ma, mi, mo, lu, la (« lu » comme dans « lune »).",
"Il lit les mots « ami », « moto », « lune ».": "a-mi, mo-to, lu-ne (le e final ne se prononce pas).",
"Dictez « papa », « moto », « vélo ». Il les écrit.": "papa, moto, vélo (accent sur le é).",
"Demandez « 3 + 4 ». Il répond avec ou sans ses doigts.": "7",
"Demandez « 5 + 5 ».": "10",
"Écrivez 27, 54, 81. Il les lit.": "vingt-sept, cinquante-quatre, quatre-vingt-un.",
"Montrez la lettre a : il dit son son.": "« a » comme dans « ami ».",
"Montrez la lettre i : il dit son son.": "« i » comme dans « lit ».",
"Montrez la lettre o : il dit son son.": "« o » comme dans « moto ».",
"Montrez la lettre u : il dit son son.": "« u » comme dans « lune » (pas « ou »).",
"Montrez la lettre e : il dit son son.": "« e » comme dans « le » (pas « é »).",
"Dites « i » : il trouve la lettre dans un livre.": "Il montre un i (minuscule avec un point, ou I majuscule).",
"Il entoure tous les « a » d'une ligne de texte.": "Comptez les « a » avant lui et vérifiez qu'il n'en oublie aucun (A majuscules comprises).",
"Il tient le son « lll » puis lit « la ».": "« lllll-a » → « la », sans dire « èl-a ».",
"Il lit : ma, mi, mo, mu.": "ma, mi, mo, mu (« mu » se lit comme dans « mur »).",
"Il lit : ra, ri, ro, ru.": "ra, ri, ro, ru.",
"Il lit : sa, si, so, su.": "sa, si, so, su (le s fait « sss »).",
"Il lit : fa, fi, fo, fu.": "fa, fi, fo, fu.",
"Il lit : cha, chi, cho, chu.": "cha, chi, cho, chu (« ch » fait « chhh »).",
"Il lit : na, ni, no, nu.": "na, ni, no, nu.",
"Dites un mot : il dit s'il entend « m » (moto, vélo, ami).": "moto : oui · vélo : non · ami : oui.",
"Il lit : la, le, li, lo, lu.": "la, le, li, lo, lu (« le » comme dans « le chat »).",
"Il lit : pa, pi, po, pu.": "pa, pi, po, pu.",
"Il lit : ta, ti, to, tu.": "ta, ti, to, tu.",
"Il lit : ba, bi, bo, bu.": "ba, bi, bo, bu.",
"Il lit : da, di, do, du.": "da, di, do, du.",
"Il lit les mots : papa, mamie, lama.": "pa-pa, ma-mie, la-ma.",
"Il lit les mots : moto, vélo, tulipe.": "mo-to, vé-lo, tu-li-pe (le e final ne se prononce pas).",
"Il lit : mou, fou, sou, loup.": "« ou » partout ; le p de « loup » ne se prononce pas.",
"Il lit : bon, son, mouton, ballon.": "« on » partout : bon, son, mou-ton, bal-lon.",
"Il lit : maman, banane, enfant.": "ma-man (« an »), ba-na-ne (« a » puis « a »), en-fant (« en » = « an »).",
"Il lit : lapin, sapin, matin.": "« in » à la fin : la-pin, sa-pin, ma-tin.",
"Il lit : roi, moi, toit, poisson.": "« oi » fait « wa » : roi, moi, toit, pois-son.",
"Dites « camion » : il dit le son à deux lettres qu'il entend.": "« on » (à la fin de ca-mi-on).",
"Il trouve trois mots avec « ou » dans une page.": "Par exemple : loup, tout, nous, jour. Vérifiez qu'il y a bien « ou » écrit.",
"Il lit : « Le chat dort. » Qui dort ?": "Le chat.",
"Il lit : « Papa lave la moto. » Que fait papa ?": "Il lave la moto.",
"Il lit : « Lina a un ballon rouge. » De quelle couleur est le ballon ?": "Rouge.",
"Il lit une phrase et la mime.": "Son mime doit correspondre à l'action de la phrase : c'est la preuve qu'il a compris.",
"Il lit une phrase de son livre préféré à voix haute.": "Lecture sans syllabe sautée ; aidez sur les mots difficiles.",
"Il remet dans l'ordre : « dort / le / chat ».": "« Le chat dort. »",
"Il écrit une ligne de « e » attachés.": "Boucles régulières, toutes de la même taille, reliées entre elles, sur la ligne.",
"Il écrit une ligne de « l ».": "Grandes boucles qui montent deux fois plus haut que le e.",
"Il écrit une ligne de « a » et de « o ».": "Le rond tourne dans le sens inverse des aiguilles d'une montre ; le a a sa petite barre à droite.",
"Il écrit son prénom en attaché.": "Majuscule au début, lettres attachées, bien sur la ligne.",
"Il écrit « maman » en attaché.": "maman : 5 lettres, toutes attachées.",
"Il recopie « Le chat dort. » en attaché.": "Le chat dort. (majuscule au début, point à la fin).",
"Dictez « papa ».": "papa",
"Dictez « moto ».": "moto",
"Dictez « vélo ».": "vélo (avec l'accent sur le é).",
"Dictez « lune ».": "lune",
"Dictez « salade ».": "salade",
"Dictez « mouton ».": "mouton",
"Dictez « lapin ».": "lapin",
"Il recopie : « Je vais à l'école. »": "Je vais à l'école. (accent sur à et é, apostrophe, point).",
"Il recopie : « Le soleil brille. »": "Le soleil brille.",
"Il écrit une phrase sur son animal préféré.": "Une phrase avec une majuscule et un point, par ex. « J'aime le chat. »",
"Il entoure la majuscule et le point d'une phrase.": "La première lettre de la phrase et le point à la fin.",
"Dictez : « Le chat dort. »": "Le chat dort.",
"Il donne 3 noms de fruits.": "Par exemple : pomme, banane, fraise.",
"Il dit le contraire de « grand ».": "petit",
"Il dit le contraire de « chaud ».": "froid",
"Il range dans l'ordre de l'alphabet : chat, ami, bol.": "ami, bol, chat.",
"Il trouve l'intrus : pomme, poire, chaise.": "chaise (ce n'est pas un fruit).",
"Il explique ce que veut dire « heureux ».": "Être content, joyeux, se sentir bien.",
"Il raconte sa journée en 3 phrases.": "Trois phrases dans l'ordre (le matin, puis l'après-midi, puis le soir).",
"Il raconte une histoire lue hier, dans l'ordre.": "Le début, ce qui se passe, la fin, avec les bons personnages.",
"Il récite une comptine apprise.": "Sans oubli ni aide.",
"Il décrit une image d'un livre.": "Il dit qui, où et ce qui se passe.",
"Il pose une question sur une histoire.": "Une vraie question (qui ? pourquoi ? où ?) avec le ton qui monte.",
"Il compte 7 pâtes.": "7 (il touche chaque pâte une seule fois).",
"Il écrit les nombres de 0 à 10.": "0 1 2 3 4 5 6 7 8 9 10 (attention aux chiffres à l'envers, 3 et 7 surtout).",
"Montrez 6 doigts : il dit combien.": "6",
"Il compare 4 et 9 : lequel est le plus grand ?": "9",
"Il compte à rebours de 10 à 0.": "10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0.",
"Il range : 5, 2, 8, 1.": "1, 2, 5, 8.",
"J'ai 8 billes, j'en perds 3. Combien m'en reste-t-il ?": "5 billes (8 − 3 = 5).",
"Écrivez 27 : il le lit.": "vingt-sept",
"Écrivez 54 : il le lit.": "cinquante-quatre",
"Dictez « quarante-trois » : il l'écrit.": "43",
"Dans 68, combien de dizaines ?": "6 dizaines (et 8 unités).",
"Il compte de 10 en 10 jusqu'à 100.": "10, 20, 30, 40, 50, 60, 70, 80, 90, 100.",
"Il compte de 70 à 85.": "70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85.",
"Il compare 39 et 41.": "41 est plus grand (39 < 41).",
"Lina a 4 billes, on lui en donne 3. Combien en a-t-elle ?": "7 billes (4 + 3 = 7).",
"Il y a 10 oiseaux, 4 s'envolent. Combien en reste-t-il ?": "6 oiseaux (10 − 4 = 6).",
"Adam a 6 ans, son frère a 3 ans de plus. Quel âge a-t-il ?": "9 ans (6 + 3 = 9).",
"J'ai 2 boîtes de 5 crayons. Combien de crayons ?": "10 crayons (5 + 5 = 10).",
"Il invente un problème avec 5 et 2.": "Par ex. « J'ai 5 bonbons, j'en mange 2 : il m'en reste 3. » Vérifiez qu'il sait le résoudre.",
"Il trouve un objet rond dans la pièce.": "Une assiette, une horloge, un bouton… tout ce qui a la forme d'un cercle.",
"Il dessine un carré.": "4 côtés de la même longueur, 4 coins droits.",
"Il dessine un triangle.": "3 côtés droits, 3 coins.",
"Il dit combien de côtés a un rectangle.": "4 côtés (2 longs et 2 courts).",
"Il trouve un rectangle dans la cuisine.": "Une porte de placard, une tablette de chocolat, la table…",
"Il lève la main droite.": "La main avec laquelle la plupart des gens écrivent ; vérifiez que ce n'est pas la gauche.",
"Il pose le livre à gauche de la tasse.": "Le livre est du côté de sa main gauche par rapport à la tasse.",
"Il se met derrière la chaise.": "La chaise est entre vous et lui.",
"Il dit ce qui est au-dessus de la table.": "Ce qui est plus haut que la table (lampe, plafond…), pas « sur » la table.",
"Il suit un chemin : 3 pas devant, 2 à droite.": "3 pas en avant, puis il tourne à droite et fait 2 pas.",
"Il range 3 crayons du plus court au plus long.": "Vérifiez en les alignant au même bout.",
"Il mesure un crayon avec la règle.": "Il commence au 0 de la règle, pas au bord ; résultat en cm.",
"Il trace un trait de 5 cm.": "Du 0 au 5 de la règle.",
"Il fait 5 € avec des pièces de 1 € et 2 €.": "Par ex. 2 € + 2 € + 1 €, ou 2 € + 1 € + 1 € + 1 €.",
"Il dit combien font 2 billets de 10 €.": "20 €",
"Il récite les jours de la semaine.": "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.",
"Quel jour était-on hier ?": "Le jour d'avant aujourd'hui (si on est jeudi : mercredi).",
"Il récite les mois de l'année.": "janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.",
"Montrez une horloge à 3 h : il lit l'heure.": "3 heures (petite aiguille sur le 3, grande sur le 12).",
"Montrez une horloge à 8 h : il lit l'heure.": "8 heures (petite aiguille sur le 8, grande sur le 12).",
"Il dit si un caillou est vivant.": "Non : il ne naît pas, ne grandit pas, ne se nourrit pas.",
"Il dit si un arbre est vivant, et pourquoi.": "Oui : il naît d'une graine, grandit, se nourrit (eau, lumière) et meurt un jour.",
"Il trie : chat, chaise, fleur, voiture.": "Vivants : chat, fleur · Non vivants : chaise, voiture.",
"Il dit ce dont une plante a besoin pour vivre.": "De l'eau, de la lumière, de l'air (et de la terre pour la plupart).",
"Il montre et nomme 5 parties du corps.": "Par ex. tête, bras, main, jambe, pied.",
"Il cite les cinq sens.": "la vue, l'ouïe, l'odorat, le goût, le toucher.",
"Avec quoi sent-on une odeur ?": "Avec le nez (c'est l'odorat).",
"Il explique quand se laver les mains.": "Avant de manger, après les toilettes, en rentrant dehors, après s'être mouché.",
"Il compose un repas équilibré.": "Un légume, un féculent (pâtes, riz, pain), une viande/poisson/œuf, un produit laitier, un fruit, de l'eau.",
"La poule naît-elle d'un œuf ?": "Oui.",
"Il cite un animal qui mange de l'herbe.": "Par ex. la vache, le mouton, le lapin, le cheval.",
"Il cite un animal qui mange d'autres animaux.": "Par ex. le lion, le loup, le renard, le chat.",
"Il dessine le cycle : œuf, poussin, poule.": "Trois dessins dans l'ordre œuf → poussin → poule, avec des flèches.",
"Il sème une lentille dans du coton.": "Coton humide, lentille posée dessus, à la lumière ; arroser un peu chaque jour.",
"Il dessine sa plante après 3 jours.": "On voit une petite racine blanche et souvent une petite tige.",
"Il nomme : racine, tige, feuille.": "Racine : en bas, dans la terre · Tige : la partie qui monte · Feuille : la partie verte.",
"Il dit ce qui se passe sans eau.": "La plante se dessèche, se fane, puis meurt.",
"Il met un glaçon dans un bol et observe.": "Le glaçon fond : la glace (solide) devient de l'eau (liquide).",
"Il explique d'où vient la buée sur la vitre.": "La vapeur d'eau de l'air chaud redevient de petites gouttes d'eau sur la vitre froide.",
"Il dit ce qui fond au soleil : beurre ou caillou ?": "Le beurre.",
"Il cite les quatre saisons.": "le printemps, l'été, l'automne, l'hiver.",
"Dans quelle saison fait-il le plus froid ?": "L'hiver.",
"Il range : bébé, enfant, adulte.": "bébé, enfant, adulte.",
"Il raconte ce qu'il a fait hier.": "Des faits d'hier, dans l'ordre, avec des verbes au passé.",
"Il fait une frise de sa journée.": "Dessins dans l'ordre : réveil, repas, activités, coucher.",
"Il dessine le plan de sa chambre.": "Vue de dessus : le lit, la porte, la fenêtre aux bonnes places.",
"Il décrit le chemin jusqu'à la boulangerie.": "Les étapes dans l'ordre avec « à droite, à gauche, tout droit ».",
"Il trouve sa rue sur un plan.": "Aidez-le avec un repère connu (l'école, un parc).",
"Il cite une ville et un pays.": "Par ex. Paris (ville) et la France (pays).",
"Il dit « Hello! » et « Goodbye! ».": "Hello = bonjour · Goodbye = au revoir.",
"Il répond à « What's your name? ».": "« My name is … » (son prénom).",
"Il répond à « How old are you? ».": "« I'm six » (ou son âge : seven = 7).",
"Il dit « Thank you ».": "Thank you = merci (« th » : la langue entre les dents).",
"Il compte de 1 à 5 en anglais.": "one, two, three, four, five.",
"Il compte de 1 à 10 en anglais.": "one, two, three, four, five, six, seven, eight, nine, ten.",
"Montrez 7 doigts : il dit le nombre en anglais.": "seven",
"Il dit « red » en montrant un objet rouge.": "red = rouge.",
"Il nomme 4 couleurs en anglais.": "Par ex. red (rouge), blue (bleu), green (vert), yellow (jaune).",
"Dites « blue » : il montre un objet bleu.": "blue = bleu.",
"Il dit « cat » et « dog ».": "cat = chat · dog = chien.",
"Il nomme 3 animaux en anglais.": "Par ex. cat (chat), dog (chien), bird (oiseau), fish (poisson).",
"Il dit « mum » et « dad ».": "mum = maman · dad = papa.",
"Il chante une comptine en anglais.": "Par ex. « Twinkle, Twinkle, Little Star » ou « Head, Shoulders, Knees and Toes ».",
"Il dessine un fruit posé devant lui.": "Il regarde le fruit pendant qu'il dessine : forme, couleur, tache, queue.",
"Il remplit une feuille de traits différents.": "Droits, courbes, zigzags, pointillés, spirales : au moins 4 sortes.",
"Il dessine sa famille.": "Toutes les personnes de la maison, reconnaissables (taille, cheveux…).",
"Il mélange jaune et bleu : quelle couleur ?": "Vert.",
"Il mélange rouge et jaune.": "Orange.",
"Il peint un arc-en-ciel.": "Dans l'ordre : rouge, orange, jaune, vert, bleu, indigo, violet.",
"Il modèle un animal en pâte à modeler.": "L'animal est reconnaissable (pattes, tête, queue).",
"Il construit une maison avec des boîtes.": "Elle tient debout toute seule, avec une porte et un toit.",
"Il fait un collage avec des papiers déchirés.": "Les morceaux sont collés à plat et forment une image.",
"Il décrit un tableau en 3 phrases.": "Ce qu'il voit, les couleurs, ce qu'il ressent.",
"Il dit ce qu'il aime dans une œuvre.": "Une raison précise (« j'aime le bleu de la mer »), pas seulement « c'est beau ».",
"Il dessine « à la manière » d'un peintre.": "On reconnaît le style (ex. points de couleur, formes géométriques).",
"Il chante une comptine en entier.": "Du début à la fin, sans aide.",
"Il apprend une nouvelle chanson.": "Il chante au moins le refrain sans aide le lendemain.",
"Il chante en tapant le rythme dans les mains.": "Les mains tapent en même temps que les syllabes ou le temps.",
"Il dit si un morceau est rapide ou lent.": "Selon le morceau : rapide (ça donne envie de bouger vite) ou lent (calme).",
"Il reconnaît le son d'un piano.": "Notes nettes, frappées, qui s'éteignent doucement.",
"Il dit ce qu'un morceau lui fait ressentir.": "Une émotion nommée (joie, calme, peur…), toutes les réponses sont justes.",
"Tapez 3 coups : il reproduit.": "3 coups, au même rythme.",
"Tapez un rythme long-court-court : il reproduit.": "Un coup long, puis deux coups rapides.",
"Il invente un rythme.": "Il peut le refaire deux fois pareil.",
"Il court jusqu'à un arbre et revient.": "Il ne s'arrête pas et touche l'arbre avant de revenir.",
"Il saute à pieds joints le plus loin possible.": "Les deux pieds partent et retombent ensemble.",
"Il lance une balle dans un carton.": "Au moins 3 réussites sur 5.",
"Il court 3 minutes sans s'arrêter.": "À son rythme, sans marcher.",
"Il tient 10 secondes sur un pied.": "Sans poser l'autre pied ; essayer les deux pieds.",
"Il marche sur une ligne sans tomber.": "Un pied devant l'autre, sans sortir de la ligne.",
"Il attrape une balle lancée doucement.": "Avec les deux mains, sans la bloquer contre le ventre.",
"Il danse sur une chanson.": "Il suit le rythme de la musique.",
"Il invente 3 gestes et les enchaîne.": "Il refait les 3 gestes dans le même ordre.",
"Il mime un animal.": "On devine l'animal sans qu'il parle.",
"Il joue à « 1, 2, 3, soleil » en respectant la règle.": "Il s'immobilise quand on se retourne.",
"Il explique la règle d'un jeu.": "Le but, comment on joue, comment on gagne.",
"Il fait une partie de ballon à deux.": "Il passe le ballon à l'autre et respecte les règles.",
"Il cite 3 règles de la maison.": "Par ex. se laver les mains avant de manger, ranger ses jouets, parler poliment.",
"Il explique pourquoi on lève la main pour parler.": "Pour parler chacun son tour et que tout le monde s'entende.",
"Il dit ce qui se passe sans règles dans un jeu.": "Ça devient injuste, on se dispute, le jeu ne marche plus.",
"Il nomme 4 émotions.": "la joie, la tristesse, la colère, la peur.",
"Il raconte un moment où il a eu peur.": "Un vrai souvenir ; écoutez sans juger.",
"Il dit comment calmer sa colère.": "Respirer lentement, s'éloigner un moment, dire ce qui ne va pas avec des mots.",
"Il dit 3 mots de politesse.": "bonjour, s'il te plaît, merci (aussi : pardon, au revoir).",
"Il raconte une fois où il a aidé quelqu'un.": "Un exemple concret (porter, prêter, consoler…).",
"Il explique pourquoi on ne se moque pas.": "Parce que ça fait de la peine et qu'on doit respecter les autres.",
"Il dessine le drapeau français.": "Trois bandes verticales : bleu (côté du mât), blanc, rouge.",
"Il récite la devise de la France.": "Liberté, Égalité, Fraternité.",
"Il reconnaît Marianne sur une pièce ou un timbre.": "Une femme de profil avec un bonnet : c'est Marianne, symbole de la République.",
"Posez 4 objets du quotidien sur la table. Dites : « Donne-moi la cuillère. » L'enfant vous la tend.": "Il tend la cuillère sans hésiter.",
"Même jeu avec des objets de la salle de bain : brosse, savon, serviette.": "Il donne le bon objet à chaque fois.",
"Dans un imagier, demandez : « Montre-moi le chat. »": "Il pointe le chat.",
"Montrez une pomme, une banane, une poire et une voiture. Demandez : « Lequel n'est pas un fruit ? »": "La voiture.",
"Même jeu avec trois animaux et une chaussure.": "La chaussure.",
"Montrez une image d'un garçon qui mange. Demandez : « Qu'est-ce qu'il fait ? » L'enfant répond « Il mange ».": "« Il mange. »",
"Même chose avec une fille qui court : « Elle court ».": "« Elle court. »",
"Avec deux enfants qui jouent : « Ils jouent ».": "« Ils jouent. »",
"Montrez l'image d'une cour, puis celle d'une tour. Demandez à l'enfant de dire chaque mot.": "On entend bien « k » dans cour et « t » dans tour.",
"Même jeu avec un cube et un tube.": "On entend bien « k » dans cube et « t » dans tube.",
"Faites-lui dire « mou », puis « nous », lentement.": "« mmm » (lèvres fermées) puis « nnn » (langue en haut).",
"Pendant qu'il range ses jouets, demandez : « Qu'est-ce que tu fais ? »": "« Je range mes jouets. » (une phrase avec « je »).",
"Après le goûter, demandez : « Qu'est-ce que tu as mangé ? »": "« J'ai mangé… » (une phrase au passé).",
"Tapez dans les mains à chaque syllabe de son prénom : A-dam.": "Un clap par syllabe (A-dam : 2 claps).",
"Même jeu avec « pa-pa », « ma-man », « cho-co-lat ».": "papa : 2 · maman : 2 · chocolat : 3.",
"Sur une grande feuille, tracez ensemble des traits qui descendent comme la pluie.": "Des traits de haut en bas, sans lever le crayon au milieu.",
"Dessinez des ronds comme des ballons, en tournant toujours dans le même sens.": "Des ronds fermés, tracés dans le même sens.",
"Demandez : « Un autre mot pour content ? » (heureux, joyeux).": "heureux, joyeux.",
"Même jeu avec « petit » (minuscule) et « rapide » (vite).": "petit : minuscule · rapide : vite.",
"Demandez-lui de raconter comment il s'habille le matin avec « d'abord… ensuite… enfin… ».": "Trois étapes dans l'ordre, avec les trois mots.",
"Même chose pour une recette simple faite ensemble.": "Les étapes de la recette dans le bon ordre.",
"Faites-lui dire « fou » puis « vous ».": "« fff » (sans vibration) puis « vvv » (ça vibre).",
"Faites-lui dire « poisson » puis « poison ».": "« ss » (siffle) dans poisson, « z » (vibre) dans poison.",
"Faites-lui dire « pain » puis « bain ».": "« p » (sans voix) puis « b » (avec la voix).",
"Choisissez une comptine connue et demandez-lui de la dire sans aide.": "Toute la comptine, sans aide.",
"Le lendemain, demandez-la de nouveau, sans la rappeler avant.": "Il s'en souvient sans qu'on la lui redise.",
"Écrivez son prénom en capitales. Montrez chaque lettre : il la nomme.": "Il nomme chaque lettre de son prénom.",
"Mélangez les lettres découpées de son prénom : il les remet dans l'ordre.": "Son prénom bien écrit, de gauche à droite.",
"Il écrit son prénom en capitales en regardant un modèle.": "Toutes les lettres, dans l'ordre, de gauche à droite.",
"Il l'écrit sans modèle.": "Toutes les lettres, dans l'ordre, sans modèle.",
"Montrez des visages (joie, peur, colère, tristesse). Il nomme chaque émotion.": "joie, peur, colère, tristesse.",
"Demandez : « Comment tu te sens quand ton ami part ? »": "Une émotion nommée (triste par exemple) : toutes les réponses sincères sont justes.",
"Demandez-lui de raconter une sortie en famille en commençant par « Nous… ».": "« Nous sommes allés… » (avec nous).",
"Il pose une question à deux personnes en commençant par « Vous… ».": "Par ex. « Vous voulez jouer ? »",
"Faites-lui dire « chou » puis « sou ».": "« ch » (chuinte) puis « s » (siffle).",
"Faites-lui dire « chou » puis « joue ».": "« ch » (sans voix) puis « j » (avec la voix).",
"Dites « bateau » : il trouve un mot qui rime (gâteau, château).": "gâteau, château, chapeau…",
"Dites « lapin » : il trouve un mot qui rime (sapin, matin).": "sapin, matin, pain…",
"Dans une liste de trois mots, il dit lequel ne rime pas.": "Celui qui ne finit pas par le même son (ex. chat, rat, vélo → vélo).",
"Dites « moto ». Demandez : « Quel son tu entends au début ? » (mmm).": "« mmm »",
"Il trouve un objet de la maison qui commence par le même son que « sac ».": "Un mot qui commence par « sss » : savon, sel, seau…",
"Il écrit son prénom en attaché avec un modèle.": "Lettres attachées, comme le modèle.",
"Il l'écrit sans modèle, en tenant bien son crayon.": "Prénom juste, crayon tenu entre le pouce et l'index.",
"Demandez : « Donne-moi 2 bonbons. »": "2 bonbons, pas plus.",
"Demandez : « Donne-moi 3 cubes. »": "3 cubes, pas plus.",
"Parmi des formes découpées, il montre les ronds.": "Seulement les ronds.",
"Dans la maison, il trouve un objet rond.": "Une assiette, une balle, une horloge…",
"Faites deux tas de jetons (2 et 5). Demandez : « Où il y en a le plus ? »": "Le tas de 5.",
"Il compte à voix haute jusqu'à 10 sans se tromper.": "1, 2, 3, 4, 5, 6, 7, 8, 9, 10.",
"Il compte 7 cuillères posées sur la table.": "7 (une cuillère touchée par nombre dit).",
"Il trie des formes découpées en trois tas.": "Un tas de carrés, un de ronds, un de triangles.",
"Avec 5 jetons dans les deux mains, il dit combien il y en a dans chaque main.": "Les deux nombres font 5 ensemble (ex. 2 et 3).",
"Il trouve deux façons de faire 5 : 4 et 1, 3 et 2.": "4 et 1 · 3 et 2 (aussi 5 et 0).",
"Il compte à voix haute jusqu'à 30.": "Sans sauter de nombre ; attention à 17, 18, 19 puis 20, et 29 puis 30.",
"Il marche à reculons sur 5 pas sans tomber.": "5 pas en arrière, sans tomber.",
"Il tient sur un pied pendant que vous comptez jusqu'à 3.": "Il tient jusqu'à 3 sans poser l'autre pied.",
"Il lance un ballon dans un carton placé à 2 mètres.": "Au moins une réussite sur trois.",
"Il saute à pieds joints par-dessus une corde posée au sol, 5 fois de suite.": "5 sauts, pieds ensemble, sans toucher la corde.",
"Il nomme le rouge, le bleu et le jaune sur des feutres.": "rouge, bleu, jaune.",
"Il chante une chanson apprise, du début à la fin.": "Toute la chanson, sans aide.",
"Il pose le doudou sur la chaise, puis sous la chaise.": "Sur = posé dessus · Sous = en dessous.",
"Il met la balle dans la boîte, puis à côté.": "Dans = à l'intérieur · À côté = tout près, dehors.",
"Il dit ce qu'on fait le matin, le midi, le soir.": "Matin : se lever, petit-déjeuner · Midi : déjeuner · Soir : dîner, se coucher.",
"Il remet 3 images d'une journée dans l'ordre.": "Matin, midi, soir.",
"Il récite les 7 jours dans l'ordre.": "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.",
"Il dit quel jour on est, hier et demain.": "Le jour d'aujourd'hui, celui d'avant et celui d'après.",
"Il montre et nomme : tête, bras, jambes, ventre.": "Il montre la bonne partie pour chaque mot.",
"Il montre et nomme : yeux, nez, bouche, oreilles.": "Il montre la bonne partie pour chaque mot.",
"Dans une bassine, il essaie 5 objets et dit lesquels flottent.": "Flottent souvent : bouchon, bois, plastique léger · Coulent : caillou, cuillère en métal, clé.",
"Il fait pousser une graine et dessine les étapes.": "graine → pousse → plante.",
"Il remet dans l'ordre : graine, pousse, fleur.": "graine, pousse, fleur.",
"Avec une image de visage, il dit : content, triste, en colère.": "Le bon mot pour chaque visage.",
"Il dit comment il se sent aujourd'hui.": "Une émotion nommée : toutes les réponses sincères sont justes.",
"Dans un jeu de société, il attend son tour sans s'énerver.": "Il attend son tour pendant toute la partie."
};
export const OBJECTIFS = O.map(([id, matiere, niveau, theme, titre, exos]) => ({
  id, matiere, niveau, theme, titre, officiel: true,
  exos: exos.map((t, i) => ({ id: id + '-e' + (i + 1), t, r: REPONSES[t] || reponseAuto(t) }))
}));

export function cycleDe(niveau) {
  return CYCLES.find((c) => c.niveaux.some(([n]) => n === niveau)) || CYCLES[0];
}
export function nomNiveau(niveau) {
  for (const c of CYCLES) for (const [n, l] of c.niveaux) if (n === niveau) return l;
  return niveau;
}
export function matieresDuNiveau(niveau) {
  const c = cycleDe(niveau).id;
  return Object.entries(MATIERES).filter(([, m]) => m.cycles.includes(c)).map(([id]) => id);
}
