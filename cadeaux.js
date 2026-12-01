// ===============================================
//  MA LISTE DE NOËL — c'est ici que tu modifies tes cadeaux
// ===============================================
// Les images sont dans le dossier "images/".
// Pour ajouter un cadeau : copie un bloc { ... }, colle-le en dessous
// et n'oublie pas la virgule entre deux blocs.


// ---------- 1) LES DEUX TABLETTES (au choix) ----------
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

// ---------- 2) LE COMPARATIF DES TABLETTES ----------
// [ ce qu'on compare, Xiaomi, Honor, laquelle est la meilleure (1 = Xiaomi, 2 = Honor, 0 = égalité) ]
const comparatif = [
  ["Prix",           "499 €",                                  "dès 599,90 €",                               1],
  ["Écran",          "11,2\" · 3200×2136 · 144 Hz",            "12,3\" OLED · 3000×1920 · 165 Hz",           2],
  ["Luminosité max", "800 nits",                               "2 400 nits",                                 2],
  ["Processeur",     "Snapdragon 8s Gen 4",                    "Snapdragon 8 Gen 5",                         2],
  ["Mémoire",        "8 Go + 128 ou 256 Go",                   "8 à 16 Go + 256 ou 512 Go",                  2],
  ["Batterie",       "9 200 mAh",                              "10 100 mAh",                                 2],
  ["Charge rapide",  "45 W (chargeur non fourni)",             "66 W",                                       2],
  ["Son",            "4 haut-parleurs Dolby Atmos",            "8 haut-parleurs, audio spatial",             2],
  ["Poids",          "485 g",                                  "450 g",                                      2],
  ["Épaisseur",      "5,75 mm",                                "4,8 mm",                                     2],
  ["Bonus",          "Clavier offert + 70 € remboursés",       "Code −10 % (Black Friday)",                  1]
];


// ---------- 3) MES AUTRES CADEAUX ----------
const cadeaux = [
  {
    nom: "Nothing Headphone (1)",
    desc: "Casque sans fil. Couleur : noir (la photo montre le blanc).",
    prix: "179 €",
    image: "images/nothing-headphone-1.jpg",
    lien: "https://fr.nothing.tech/products/headphone-1?Couleur=Black",
    emoji: "🎧"
  },
  {
    nom: "Nothing Headphone (1) Pro",
    desc: "La version Pro du casque. Couleur : noir.",
    prix: "349 €",
    image: "images/nothing-headphone-1-pro.jpg",
    lien: "https://fr.nothing.tech/products/headphone-1-pro?Color=Black",
    emoji: "🎧"
  },
  {
    nom: "Logitech G PRO X3 LIGHTSPEED",
    desc: "Casque gaming sans fil, LIGHTSPEED + Bluetooth. Couleur : noir.",
    prix: "259,99 €",
    image: "images/logitech-pro-x3.jpg",
    lien: "https://www.logitechg.com/fr-fr/shop/p/pro-x3-lightspeed.981-001740",
    emoji: "🎮"
  },
  {
    nom: "Philips OneBlade Pro 360",
    desc: "Visage + corps (QP6652/30). Code CYBER10 : −10 % sur le site Philips.",
    prix: "69,99 €",
    image: "images/philips-oneblade.jpg",
    lien: "https://www.philips.fr/c-p/QP6652_30/oneblade-pro-360-face-plus-body",
    emoji: "🪒"
  }
];
