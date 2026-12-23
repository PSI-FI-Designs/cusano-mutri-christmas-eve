/** Christmas Eve stops. Copy stays with the family story — no addresses or order details. */

export const STOPS = [
  {
    id: "cusano",
    pill: "Cusano Mutri",
    eyebrow: "The heart of the gift",
    title: "Cusano Mutri",
    kicker: "Stone lanes in the Matese",
    paragraphs: [
      "William, Kelsey, Ellie, and Billy send this toast from North Carolina to your Christmas Eve table in Connecticut.",
      "It begins with Susan DiBiase Stroh. Her family comes from Cusano Mutri — stone lanes in the Matese, about 450 meters up, in the province of Benevento.",
      "The village is counted among I Borghi più belli d’Italia, the most beautiful villages in Italy. The two bottles on your table grew in the hills of her homeland. Follow them south.",
    ],
    figure: {
      src: "images/cusano-mutri-map.jpg",
      width: 1180,
      height: 1407,
      alt: "Topographic map titled Where Cusano Mutri Is: Cusano Mutri, labeled DiBiase family roots, in the Matese mountains, about 11 miles (a 25-minute drive) west of Pontelandolfo, with Cerreto Sannita between them, Benevento to the southeast, Naples on the coast to the southwest, and an inset showing the area within Italy.",
      caption: "Where Cusano Mutri is: the DiBiase family roots sit in the Matese mountains of inland Campania, in the Province of Benevento (the hill country known as the Sannio), about an hour northeast of Naples and about 11 miles (a 25-minute drive) west of Pontelandolfo.",
      hint: "Tap the map to see it full size.",
    },
    facts: ["41.339° N", "14.509° E", "about 450 m"],
    place: {
      lat: 41.3389,
      lon: 14.5086,
      name: "Cusano Mutri",
      sub: "DiBiase family roots",
      color: "#e0b15c",
      ink: "#1a120c",
    },
  },
  {
    id: "falanghina",
    pill: "Falanghina",
    eyebrow: "A bright white",
    title: "Falanghina",
    kicker: "2022 Donnachiara · Beneventano IGT",
    paragraphs: [
      "About 35 kilometers south, still in her province of Benevento, the Sannio hills grow Falanghina.",
      "Donnachiara’s 2022 Falanghina Beneventano IGT is straw yellow. Bright, fruity, and floral: acacia blossom, Kaiser pear, dried apricot, and candied citrus. It is dry, with crisp acidity and a smooth finish.",
      "It pairs well with seafood, antipasti, white meats, or a medium-aged cheese.",
    ],
    facts: ["Sannio hills", "Province of Benevento", "about 35 km"],
    place: {
      lat: 41.102,
      lon: 14.768,
      name: "Falanghina",
      sub: "Sannio hills",
      color: "#f0d9a0",
      ink: "#1a120c",
    },
  },
  {
    id: "taurasi",
    pill: "Taurasi",
    eyebrow: "A velvet red",
    title: "Taurasi",
    kicker: "2021 Donnachiara · Aglianico DOCG",
    paragraphs: [
      "About 52 kilometers from Cusano Mutri, Donnachiara at Montefalcione sits near 560 meters — Irpinia, between the Sabato and Calore, with Montevergine and Chiusano around it.",
      "The 2021 Taurasi, Campania’s flagship red, is intense ruby: ripe red berries, warm spice, toasted oak. Dry and velvety, with structured tannins and a long finish.",
      "The Petitto family, led by Ilaria Petitto, farms native Campanian grapes on volcanic and clay-tufaceous hillsides between 400 and 600 meters. It pairs well with roasts, braises, or aged cheeses.",
    ],
    facts: ["40.964° N", "14.884° E", "about 560 m"],
    place: {
      lat: 40.9636,
      lon: 14.8843,
      name: "Taurasi",
      sub: "Montefalcione",
      color: "#9a303c",
      ink: "#f4ecdf",
    },
  },
  {
    id: "journey",
    pill: "Full Map",
    eyebrow: "The whole journey",
    title: "Matese to Irpinia",
    kicker: "From Susan DiBiase Stroh’s hills to the glass",
    paragraphs: [
      "North, in gold, is Cusano Mutri. The arc crosses the Sannio hills — about 35 kilometers, still in Benevento — where the Falanghina was grown.",
      "It ends at Donnachiara in Montefalcione, about 52 kilometers from Susan DiBiase Stroh’s village, where the Taurasi was raised.",
      "Buon Natale, from William, Kelsey, Ellie, and Billy.",
    ],
    facts: ["Cusano Mutri", "Sannio hills", "Montefalcione"],
    place: null,
  },
];

/** Nearby villages. Quiet context only — never the subject of the map. */
export const QUIET = [
  { name: "Pietraroja", lat: 41.3475, lon: 14.5442 },
  { name: "San Lorenzello", lat: 41.2769, lon: 14.5425 },
  { name: "Pontelandolfo", lat: 41.2833, lon: 14.6833 },
];
