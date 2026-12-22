// Fabriqué par outils/capture.js, qui réécrit ce fichier : corriger les textes ici et là-bas.
const ETAPES = [
 {
  "part": 1,
  "text": "Retrouvez le message de Perig et <b>touchez le lien</b>, la ligne soulignée.",
  "note": "Votre message peut être présenté autrement.",
  "frames": [
   {
    "img": "01.webp",
    "box": [
     0.08,
     0.6324,
     0.7347,
     0.0675
    ],
    "tap": 1
   }
  ],
  "after": "02.webp"
 },
 {
  "part": 1,
  "text": "Voici votre page. Il n'y a <b>rien à installer</b> et pas de mot de passe.",
  "frames": [
   {
    "img": "02.webp"
   }
  ]
 },
 {
  "part": 1,
  "text": "Ici, vous pouvez écrire d'où vient votre breton. <b>Ce n'est pas obligatoire.</b>",
  "frames": [
   {
    "img": "02.webp",
    "box": [
     0.04,
     0.5729,
     0.92,
     0.0645
    ]
   }
  ]
 },
 {
  "part": 1,
  "text": "Pour voir la suite de la page, posez le doigt sur l'écran et <b>faites-le glisser vers le haut</b>.",
  "frames": [
   {
    "img": "02.webp"
   }
  ],
  "swipe": 1,
  "after": "03.webp"
 },
 {
  "part": 2,
  "text": "Voici la <b>phrase à lire</b>, en breton. Le français est écrit juste en dessous.",
  "frames": [
   {
    "img": "03.webp",
    "box": [
     0.0925,
     0.2092,
     0.815,
     0.1073
    ]
   }
  ]
 },
 {
  "part": 2,
  "text": "« ✓ Enregistrée » veut dire que le téléphone <b>a gardé votre voix</b> pour cette phrase.",
  "note": "Si vous ne le voyez pas, c'est que cette phrase n'est pas encore enregistrée.",
  "frames": [
   {
    "img": "03.webp",
    "box": [
     0.35,
     0.6252,
     0.3,
     0.0387
    ]
   }
  ]
 },
 {
  "part": 2,
  "text": "Ce bouton passe à la <b>phrase suivante</b>.",
  "frames": [
   {
    "img": "03.webp",
    "box": [
     0.51,
     0.7958,
     0.3975,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "04.webp"
 },
 {
  "part": 2,
  "text": "Et celui-ci revient à la <b>phrase d'avant</b>.",
  "frames": [
   {
    "img": "04.webp",
    "box": [
     0.0925,
     0.7422,
     0.3975,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "05.webp"
 },
 {
  "part": 2,
  "text": "Un peu plus bas, vous voyez <b>combien de phrases</b> sont déjà enregistrées.",
  "note": "Vous aviez tout enregistré et vous lisez « 0 sur 16 » ? Ne recommencez pas, prévenez Perig.",
  "frames": [
   {
    "img": "06.webp",
    "box": [
     0.04,
     0.5982,
     0.92,
     0.0564
    ]
   }
  ]
 },
 {
  "part": 3,
  "text": "Pour entendre votre voix, touchez <b>« Réécouter mon enregistrement »</b>.",
  "note": "Vous n'entendez rien ? Montez le son avec les boutons sur le côté du téléphone.",
  "frames": [
   {
    "img": "07.webp",
    "box": [
     0.0925,
     0.6984,
     0.815,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "07.webp"
 },
 {
  "part": 4,
  "text": "Pour enregistrer une phrase, ou pour la refaire, <b>touchez une fois le rond bleu</b>.",
  "frames": [
   {
    "img": "07.webp",
    "box": [
     0.35,
     0.4011,
     0.3,
     0.172
    ],
    "tap": 1
   }
  ],
  "after": "08.webp"
 },
 {
  "part": 4,
  "text": "Le téléphone peut demander la permission d'utiliser le micro. <b>Touchez « Autoriser ».</b>",
  "note": "La question peut être écrite un peu autrement. Si elle n'apparaît pas, c'est que c'est déjà fait.",
  "frames": [
   {
    "img": "08.webp",
    "box": [
     0.11,
     0.4353,
     0.78,
     0.0674
    ],
    "tap": 1
   }
  ],
  "after": "09.webp"
 },
 {
  "part": 4,
  "text": "Le rond est <b>rouge</b> : il vous écoute. <b>Lisez la phrase</b> à voix haute, comme vous la diriez.",
  "frames": [
   {
    "img": "09.webp",
    "box": [
     0.35,
     0.4011,
     0.3,
     0.172
    ]
   }
  ]
 },
 {
  "part": 4,
  "text": "Quand vous avez fini, <b>touchez encore le rond</b>.",
  "note": "Si vous oubliez, il s'arrête tout seul au bout de 15 secondes.",
  "frames": [
   {
    "img": "09.webp",
    "box": [
     0.35,
     0.4011,
     0.3,
     0.172
    ],
    "tap": 1
   }
  ],
  "after": "10.webp"
 },
 {
  "part": 4,
  "text": "C'est enregistré. Il n'y a <b>rien d'autre à faire</b> pour garder votre voix.",
  "frames": [
   {
    "img": "10.webp",
    "box": [
     0.35,
     0.6252,
     0.3,
     0.0387
    ]
   }
  ]
 },
 {
  "part": 4,
  "text": "Vous préfériez l'essai d'avant ? Touchez <b>« Revenir à l'enregistrement d'avant »</b>.",
  "note": "Ce bouton n'apparaît que si vous avez refait la phrase.",
  "frames": [
   {
    "img": "11.webp",
    "box": [
     0.0925,
     0.5722,
     0.815,
     0.1089
    ],
    "tap": 1
   }
  ],
  "after": "12.webp"
 },
 {
  "part": 4,
  "text": "L'essai d'avant est revenu. Pour reprendre l'autre, <b>touchez encore ce bouton</b>.",
  "frames": [
   {
    "img": "12.webp",
    "box": [
     0.0925,
     0.6014,
     0.815,
     0.1089
    ]
   }
  ]
 },
 {
  "part": 5,
  "text": "Plus bas sur la page, <b>touchez cette ligne</b> pour ajouter un mot ou une phrase à vous.",
  "frames": [
   {
    "img": "13.webp",
    "box": [
     0.0825,
     0.6209,
     0.835,
     0.0774
    ],
    "tap": 1
   }
  ],
  "after": "14.webp"
 },
 {
  "part": 5,
  "text": "Touchez la première case et écrivez <b>en breton</b>, à votre façon.",
  "frames": [
   {
    "img": "15.webp",
    "box": [
     0.0825,
     0.4503,
     0.835,
     0.0645
    ],
    "tap": 1
   }
  ],
  "after": "16.webp"
 },
 {
  "part": 5,
  "text": "Dans la deuxième case, écrivez ce que ça veut dire <b>en français</b>.",
  "frames": [
   {
    "img": "16.webp",
    "box": [
     0.0825,
     0.5593,
     0.835,
     0.0645
    ],
    "tap": 1
   }
  ],
  "after": "17.webp"
 },
 {
  "part": 5,
  "text": "Touchez <b>« Ajouter, puis l'enregistrer »</b>.",
  "note": "Le clavier cache ce bouton ? Faites glisser la page vers le haut.",
  "frames": [
   {
    "img": "17.webp",
    "box": [
     0.0825,
     0.6238,
     0.645,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "18.webp"
 },
 {
  "part": 5,
  "text": "Votre phrase est là. Elle s'enregistre comme les autres : <b>touchez le rond</b>.",
  "frames": [
   {
    "img": "18.webp",
    "box": [
     0.35,
     0.4478,
     0.3,
     0.172
    ],
    "tap": 1
   }
  ],
  "after": "19.webp"
 },
 {
  "part": 5,
  "text": "Lisez-la, puis <b>touchez encore le rond</b>.",
  "frames": [
   {
    "img": "19.webp",
    "box": [
     0.35,
     0.4478,
     0.3,
     0.172
    ],
    "tap": 1
   }
  ],
  "after": "20.webp"
 },
 {
  "part": 6,
  "text": "Plus bas sur la page, touchez <b>« Envoyer mes enregistrements à Perig »</b>.",
  "note": "Vous pouvez envoyer même si tout n'est pas fini. Si rien ne s'ouvre, un autre bouton apparaît juste en dessous : touchez-le.",
  "frames": [
   {
    "img": "21.webp",
    "box": [
     0.04,
     0.7402,
     0.92,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "22.webp"
 },
 {
  "part": 6,
  "text": "Le téléphone demande comment envoyer. <b>Touchez Gmail</b>, l'enveloppe avec un M rouge.",
  "note": "Chez vous, les images peuvent être rangées autrement. Cherchez bien le nom Gmail.",
  "frames": [
   {
    "img": "22.webp",
    "box": [
     0.2787,
     0.6818,
     0.2137,
     0.1161
    ],
    "tap": 1
   }
  ],
  "after": "23.webp"
 },
 {
  "part": 6,
  "text": "Gmail a préparé le courriel. Vos enregistrements sont <b>déjà dedans</b>.",
  "note": "Votre écran peut être un peu différent.",
  "frames": [
   {
    "img": "23.webp",
    "box": [
     0,
     0.4143,
     1,
     0.3598
    ]
   }
  ]
 },
 {
  "part": 6,
  "text": "Touchez la ligne <b>« À »</b> et écrivez <b>Perig</b>.",
  "frames": [
   {
    "img": "23.webp",
    "box": [
     0,
     0.1634,
     1,
     0.0803
    ],
    "tap": 1
   }
  ],
  "after": "24.webp"
 },
 {
  "part": 6,
  "text": "Son nom apparaît en dessous : <b>touchez-le</b>.",
  "frames": [
   {
    "img": "24.webp",
    "box": [
     0,
     0.2451,
     1,
     0.0917
    ],
    "tap": 1
   }
  ],
  "after": "25.webp"
 },
 {
  "part": 6,
  "text": "Pour envoyer, touchez la <b>petite flèche</b> en haut de l'écran.",
  "frames": [
   {
    "img": "25.webp",
    "box": [
     0.875,
     0.0172,
     0.085,
     0.0487
    ],
    "tap": 1
   }
  ],
  "after": "26.webp"
 },
 {
  "part": 6,
  "text": "La page revient, mais <b>ce n'est pas fini</b> : le téléphone envoie 10 enregistrements à la fois.",
  "note": "Si la page ne revient pas toute seule, touchez le bouton Retour de votre téléphone.",
  "frames": [
   {
    "img": "27.webp",
    "box": [
     0.04,
     0.8564,
     0.92,
     0.0564
    ]
   }
  ]
 },
 {
  "part": 6,
  "text": "Touchez <b>« Envoyer le paquet 2 sur 2 »</b>.",
  "note": "Ne touchez pas le bouton du dessus, il recommencerait tout.",
  "frames": [
   {
    "img": "27.webp",
    "box": [
     0.04,
     0.7402,
     0.92,
     0.0745
    ],
    "tap": 1
   }
  ],
  "after": "28.webp"
 },
 {
  "part": 6,
  "text": "C'est comme tout à l'heure : touchez <b>Gmail</b>.",
  "frames": [
   {
    "img": "28.webp",
    "box": [
     0.2787,
     0.6818,
     0.2137,
     0.1161
    ],
    "tap": 1
   }
  ],
  "after": "29.webp"
 },
 {
  "part": 6,
  "text": "Touchez la ligne « À », écrivez <b>Perig</b>, puis touchez son nom.",
  "frames": [
   {
    "img": "29.webp",
    "box": [
     0,
     0.1634,
     1,
     0.0803
    ],
    "tap": 1
   },
   {
    "img": "30.webp",
    "box": [
     0,
     0.2451,
     1,
     0.0917
    ],
    "tap": 1
   }
  ],
  "after": "31.webp"
 },
 {
  "part": 6,
  "text": "Et la <b>petite flèche</b> pour envoyer.",
  "frames": [
   {
    "img": "31.webp",
    "box": [
     0.875,
     0.0172,
     0.085,
     0.0487
    ],
    "tap": 1
   }
  ],
  "after": "32.webp"
 },
 {
  "part": 6,
  "text": "Quand vous lisez <b>« Tout est envoyé »</b>, c'est fini. Trugarez vras !",
  "note": "Vos enregistrements restent aussi dans votre téléphone.",
  "frames": [
   {
    "img": "32.webp",
    "box": [
     0.04,
     0.8851,
     0.92,
     0.0282
    ]
   }
  ]
 }
];
