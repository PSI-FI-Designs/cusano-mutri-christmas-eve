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
      "It begins with Grandma Susan Marie DiBiase. Her family comes from Cusano Mutri — stone lanes in the Matese, about 450 meters up, in the province of Benevento.",
      "The village is counted among I Borghi più belli d’Italia, the most beautiful villages in Italy. The two bottles on your table grew in the hills of her homeland. Follow them south.",
    ],
    facts: ["41.339° N", "14.509° E", "about 450 m"],
    place: {
      lat: 41.3389,
      lon: 14.5086,
      name: "Cusano Mutri",
      sub: "DiBiase heart",
      color: "#e0b15c",
      ink: "#1a120c",
    },
    camera: { yaw: -0.5, pitch: 0.86, dist: 22 },
  },
  {
    id: "falanghina",
    pill: "Falanghina",
    eyebrow: "The first glass",
    title: "Falanghina",
    kicker: "2022 Donnachiara · Beneventano IGT",
    paragraphs: [
      "About 35 kilometers south, still in her province of Benevento, the Sannio hills grow Falanghina.",
      "Donnachiara’s 2022 Falanghina Beneventano IGT is straw yellow. Bright, fruity, and floral: acacia blossom, Kaiser pear, dried apricot, and candied citrus. It is dry, with crisp acidity and a smooth finish.",
      "Open it first, with the Feast of the Seven Fishes, with antipasti, white meats, or a medium-aged cheese.",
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
    camera: { yaw: -0.25, pitch: 0.9, dist: 34 },
  },
  {
    id: "taurasi",
    pill: "Taurasi",
    eyebrow: "The slow glass",
    title: "Taurasi",
    kicker: "2021 Donnachiara · Aglianico DOCG",
    paragraphs: [
      "About 52 kilometers from Cusano Mutri, Donnachiara at Montefalcione sits near 560 meters — Irpinia, between the Sabato and Calore, with Montevergine and Chiusano around it.",
      "The 2021 Taurasi, Campania’s flagship red, is intense ruby: ripe red berries, warm spice, toasted oak. Dry and velvety, with structured tannins and a long finish.",
      "The Petitto family, led by Ilaria Petitto, farms native Campanian grapes on volcanic and clay-tufaceous hillsides between 400 and 600 meters. Save it for roasts, braises, aged cheeses, or a slow fireside toast.",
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
    camera: { yaw: 0.35, pitch: 0.84, dist: 20 },
  },
  {
    id: "journey",
    pill: "Full Map",
    eyebrow: "The whole journey",
    title: "Matese to Irpinia",
    kicker: "From Grandma Sue’s hills to the glass",
    paragraphs: [
      "North, in gold, is Cusano Mutri. The arc crosses the Sannio hills — about 35 kilometers, still in Benevento — where the Falanghina was grown.",
      "It ends at Donnachiara in Montefalcione, about 52 kilometers from Grandma Sue’s village, where the Taurasi was raised.",
      "Buon Natale, from William, Kelsey, Ellie, and Billy.",
    ],
    facts: ["Cusano Mutri", "Sannio hills", "Montefalcione"],
    place: null,
    camera: { yaw: -1.55, pitch: 0.98, dist: 188, focus: "all" },
  },
];

/** Nearby villages. Quiet context only — never the subject of the map. */
export const QUIET = [
  { name: "Pietraroja", lat: 41.3475, lon: 14.5442 },
  { name: "San Lorenzello", lat: 41.2769, lon: 14.5425 },
  { name: "Pontelandolfo", lat: 41.2833, lon: 14.6833 },
];
