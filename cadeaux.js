// ===============================================
//  MA LISTE DE NOËL — c'est ici que tu modifies tes cadeaux
// ===============================================
// Les images sont dans le dossier "images/".
// Pour ajouter un cadeau : copie un bloc { ... }, colle-le en dessous
// et n'oublie pas la virgule entre deux blocs.


// ---------- 1) TABLETTE : une seule parmi les 4 ----------
const tablettes = [
  {
    nom: "Xiaomi Pad 8",
    court: "Pad 8",       // nom court pour la roulette
    prix: "dès 499 €",
    image: "images/xiaomi-pad-8.jpg",
    lien: "https://www.mi.com/fr/product/xiaomi-pad-8/buy/",
    fiche: "https://www.mi.com/fr/product/xiaomi-pad-8/specs/",
    desc: "Couleur : bleu. Vous pouvez choisir la version :",
    versions: [
      "8 Go + 128 Go — 499 €",
      "8 Go + 256 Go — 549 €"
    ],
    bonPlan: "Clavier offert + 70 € remboursés par Xiaomi (offre jusqu'au 3 janvier 2027)."
  },
  {
    nom: "Xiaomi Pad 8 Pro",
    court: "Pad 8 Pro",       // nom court pour la roulette
    prix: "dès 649 €",
    image: "https://i05.appmifile.com/500_item_fr/12/02/2026/3462175cbea978baab07d8fb5c2feee9.png",
    imageSecours: "https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-pad-8-pro/pc/b7b6475648c1d20e117ff53cf305c957.jpg",
    lien: "https://www.mi.com/fr/product/xiaomi-pad-8-pro/",
    fiche: "https://www.mi.com/fr/product/xiaomi-pad-8-pro/specs/",
    desc: "Le même écran que la Pad 8, avec un processeur bien plus puissant. Couleurs : gris, bleu ou vert. Versions :",
    versions: [
      "8 Go + 256 Go — 649 €",
      "12 Go + 512 Go — 749 €",
      "12 Go + 512 Go, verre mat (gris) — 769 €"
    ],
    bonPlan: ""
  },
  {
    nom: "Redmi Pad 2 Pro",
    court: "Redmi Pad 2 Pro",       // nom court pour la roulette
    prix: "dès 349 €",
    image: "https://i02.appmifile.com/mi-com-product/fly-birds/redmi-pad-2-pro/pc/852a711d074332810b7ac75e87121ab6.jpg",
    lien: "https://www.mi.com/fr/product/redmi-pad-2-pro/",
    fiche: "https://www.mi.com/fr/product/redmi-pad-2-pro/specs/",
    desc: "Grand écran de 12,1\" et très grosse batterie. Couleurs : gris, argent ou violet. Versions :",
    versions: [
      "6 Go + 128 Go — 349 €",
      "8 Go + 256 Go — 399 €"
    ],
    bonPlan: "Carte microSD possible (jusqu'à 2 To) et prise jack pour les écouteurs."
  },
  {
    nom: "Honor MagicPad 4",
    court: "Honor",       // nom court pour la roulette
    prix: "dès 599,90 €",
    image: "images/honor-magicpad-4.jpg",
    lien: "https://www.honor.com/fr/tablets/honor-magicpad-4/buy/",
    fiche: "https://www.honor.com/fr/tablets/honor-magicpad-4/spec/",
    desc: "Vous pouvez choisir la version que vous voulez :",
    versions: [
      "Pack 8 Go + 256 Go — 599,90 €",
      "12 Go + 256 Go — 699,90 €",
      "16 Go + 512 Go — 699,90 €",
      "Pack 16 Go + 512 Go — 799,90 €"
    ],
    bonPlan: "Code ABF2026 : −10 % en plus (offre Black Friday, se termine bientôt)."
  }
];

// Chaque ligne : [ ce qu'on compare, [valeur de chaque tablette dans l'ordre], [numéro(s) de la ou des meilleures] ]
// (1 = Pad 8, 2 = Pad 8 Pro, 3 = Redmi Pad 2 Pro, 4 = Honor)
const comparatifTablettes = [
  ["Prix",           ["dès 499 €", "dès 649 €", "dès 349 €", "dès 599,90 €"],                               [3]],
  ["Écran",          ["11,2\" · 3,2K · 144 Hz", "11,2\" · 3,2K · 144 Hz", "12,1\" · 2,5K · 120 Hz", "12,3\" OLED · 3K · 165 Hz"], [4]],
  ["Luminosité max", ["800 nits", "800 nits", "600 nits", "2 400 nits"],                                    [4]],
  ["Processeur",     ["Snapdragon 8s Gen 4", "Snapdragon 8 Elite", "Snapdragon 7s Gen 4", "Snapdragon 8 Gen 5"], [2, 4]],
  ["Mémoire",        ["8 Go + 128 / 256 Go", "8 Go + 256 Go ou 12 Go + 512 Go", "6 Go + 128 Go ou 8 Go + 256 Go", "8 à 16 Go + 256 / 512 Go"], [4]],
  ["Batterie",       ["9 200 mAh", "9 200 mAh", "12 000 mAh", "10 100 mAh"],                                [3]],
  ["Charge rapide",  ["45 W", "67 W (chargeur vendu à part)", "33 W", "66 W"],                              [2]],
  ["Son",            ["4 haut-parleurs Dolby Atmos", "4 haut-parleurs Dolby Atmos", "4 haut-parleurs Dolby Atmos", "8 haut-parleurs"], [4]],
  ["Poids",          ["485 g", "485 g", "610 g", "450 g"],                                                  [4]],
  ["Épaisseur",      ["5,75 mm", "5,75 mm", "7,5 mm", "4,8 mm"],                                            [4]],
  ["Bonus",          ["Clavier offert + 70 € remboursés", "—", "microSD + prise jack", "Code −10 %"],       [1]]
];

const resumeTablettes =
  "<br>• <strong>Redmi Pad 2 Pro</strong> : la moins chère, le plus grand écran Xiaomi et la plus grosse batterie, mais moins puissante et plus lourde." +
  "<br>• <strong>Xiaomi Pad 8</strong> : le bon équilibre, avec le clavier offert." +
  "<br>• <strong>Xiaomi Pad 8 Pro</strong> : le même écran que la Pad 8, mais beaucoup plus puissante et charge plus vite." +
  "<br>• <strong>Honor MagicPad 4</strong> : la plus haut de gamme, avec un écran OLED, et c'est la plus fine et la plus légère.";


// ---------- 2) CASQUE NOTHING : l'un ou l'autre ----------
const casques = [
  {
    nom: "Nothing Headphone (1)",
    prix: "179 €",
    image: "images/nothing-headphone-1.jpg",
    lien: "https://fr.nothing.tech/products/headphone-1?Couleur=Black",
    fiche: "",
    desc: "Couleur : noir (la photo montre le blanc). Son réglé par KEF.",
    versions: [],
    bonPlan: "En promo : 179 € au lieu de 199 €."
  },
  {
    nom: "Nothing Headphone (1) Pro",
    prix: "349 €",
    image: "images/nothing-headphone-1-pro.jpg",
    lien: "https://fr.nothing.tech/products/headphone-1-pro?Color=Black",
    fiche: "",
    desc: "Couleur : noir. La version haut de gamme, avec bras en titane et étui rigide.",
    versions: [],
    bonPlan: ""
  }
];

const comparatifCasques = [
  ["Prix", ["179 €", "349 €"], [1]],
  ["Réduction de bruit", ["jusqu'à 42 dB", "jusqu'à 46 dB"], [2]],
  ["Autonomie avec ANC", ["35 h", "30 h"], [1]],
  ["Autonomie sans ANC", ["80 h", "68 h"], [1]],
  ["Haut-parleurs", ["40 mm", "3 par côté (graves, médiums, aigus)"], [2]],
  ["Micros", ["6", "10"], [2]],
  ["Bluetooth", ["5.3", "6.1 + Auracast"], [2]],
  ["Audio spatial", ["—", "Oui, avec suivi de la tête"], [2]],
  ["Codec LDAC + filaire", ["Oui (USB-C + jack)", "Oui (USB-C + jack)"], []],
  ["Poids", ["329 g", "327 g"], []],
  ["Son réglé par", ["KEF", "Metropolis Studios"], []]
];

const resumeCasques = "Le Headphone (1) coûte deux fois moins cher et tient plus longtemps sur batterie. " +
  "Le (1) Pro isole mieux du bruit, a un son plus détaillé, plus de micros et l'audio spatial.";


// ---------- 3) LES AUTRES CADEAUX (mis en avant) ----------
const vedettes = [
  {
    nom: "Logitech G PRO X3 LIGHTSPEED",
    badge: "🎮 Gaming",
    prix: "259,99 €",
    ancienPrix: "",
    image: "images/logitech-pro-x3.jpg",
    lien: "https://www.logitechg.com/fr-fr/shop/p/pro-x3-lightspeed.981-001740",
    desc: "Casque gaming sans fil, couleur noir.",
    points: [
      "Jusqu'à 70 h d'autonomie",
      "Haut-parleurs PRO-G GRAPHENE de 50 mm",
      "Son surround 7.1, sans fil LIGHTSPEED + Bluetooth",
      "Micro amovible avec réglages BLUE VO!CE"
    ],
    bonPlan: ""
  },
  {
    nom: "Philips OneBlade Pro 360",
    badge: "🪒 Visage + corps",
    prix: "69,99 €",
    ancienPrix: "109,99 €",
    image: "images/philips-oneblade.jpg",
    lien: "https://www.philips.fr/c-p/QP6652_30/oneblade-pro-360-face-plus-body",
    desc: "Référence QP6652/30. Taille, stylise et rase n'importe quelle longueur.",
    points: [
      "Sabot réglable : 20 hauteurs de coupe",
      "Écran LED",
      "S'utilise sur peau sèche ou mouillée",
      "Avec socle de charge, étui et lame de rechange"
    ],
    bonPlan: "Code CYBER10 : −10 % en plus sur le site Philips."
  }
];


// ---------- 4) DES VÊTEMENTS (au choix dans ces marques) ----------
const marquesVetements = [
  {
    nom: "ARTE Antwerp",
    style: "arte",
    desc: "Marque streetwear d'Anvers (Belgique).",
    lien: "https://fr.arte-antwerp.com"
  },
  {
    nom: "Weekend Offender",
    style: "wo",
    desc: "Marque anglaise, style casual.",
    lien: "https://weekendoffender.com"
  },
  {
    nom: "Karl Kani",
    style: "kk",
    desc: "Le streetwear hip-hop de New York, depuis 1989 (sur Zalando).",
    lien: "https://www.zalando.fr/vetements-homme/karl-kani"
  }
];
