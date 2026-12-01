// ===============================================
//  MA LISTE DE NOËL — c'est ici que tu modifies tes cadeaux
// ===============================================
// Les images sont dans le dossier "images/".
// Pour ajouter un cadeau : copie un bloc { ... }, colle-le en dessous
// et n'oublie pas la virgule entre deux blocs.


// ---------- 1) TABLETTE : l'une ou l'autre ----------
const tablettes = [
  {
    nom: "Xiaomi Pad 8",
    prix: "499 €",
    image: "images/xiaomi-pad-8.jpg",
    lien: "https://www.mi.com/fr/product/xiaomi-pad-8/buy/",
    fiche: "https://www.mi.com/fr/product/xiaomi-pad-8/specs/",
    desc: "Couleur : bleu.",
    versions: [],
    bonPlan: "Clavier offert + 70 € remboursés par Xiaomi (offre jusqu'au 3 janvier 2027)."
  },
  {
    nom: "Honor MagicPad 4",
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

// [ ce qu'on compare, tablette 1, tablette 2, la meilleure (1, 2, ou 0 = égalité) ]
const comparatifTablettes = [
  ["Prix",           "499 €",                             "dès 599,90 €",                       1],
  ["Écran",          "11,2\" · 3200×2136 · 144 Hz",       "12,3\" OLED · 3000×1920 · 165 Hz",   2],
  ["Luminosité max", "800 nits",                          "2 400 nits",                         2],
  ["Processeur",     "Snapdragon 8s Gen 4",               "Snapdragon 8 Gen 5",                 2],
  ["Mémoire",        "8 Go + 128 ou 256 Go",              "8 à 16 Go + 256 ou 512 Go",          2],
  ["Batterie",       "9 200 mAh",                         "10 100 mAh",                         2],
  ["Charge rapide",  "45 W (chargeur non fourni)",        "66 W",                               2],
  ["Son",            "4 haut-parleurs Dolby Atmos",       "8 haut-parleurs, audio spatial",     2],
  ["Poids",          "485 g",                             "450 g",                              2],
  ["Épaisseur",      "5,75 mm",                           "4,8 mm",                             2],
  ["Bonus",          "Clavier offert + 70 € remboursés",  "Code −10 % (Black Friday)",          1]
];

const resumeTablettes = "La Xiaomi est moins chère et a un clavier offert. La Honor est plus puissante, " +
  "plus fine et plus légère, avec un écran OLED plus grand et bien plus lumineux.";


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
  ["Prix",                 "179 €",                    "349 €",                                       1],
  ["Réduction de bruit",   "jusqu'à 42 dB",            "jusqu'à 46 dB",                               2],
  ["Autonomie avec ANC",   "35 h",                     "30 h",                                        1],
  ["Autonomie sans ANC",   "80 h",                     "68 h",                                        1],
  ["Haut-parleurs",        "40 mm",                    "3 par côté (graves, médiums, aigus)",         2],
  ["Micros",               "6",                        "10",                                          2],
  ["Bluetooth",            "5.3",                      "6.1 + Auracast",                              2],
  ["Audio spatial",        "—",                        "Oui, avec suivi de la tête",                  2],
  ["Codec LDAC + filaire", "Oui (USB-C + jack)",       "Oui (USB-C + jack)",                          0],
  ["Poids",                "329 g",                    "327 g",                                       0],
  ["Son réglé par",        "KEF",                      "Metropolis Studios",                          0]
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
