export type Category = "Water" | "Walks" | "Table" | "Icons";

export type Stop = { name: string; note: string };

export type Experience = {
  id: string;
  title: string;
  card: string;
  category: Category;
  duration: string;
  area: string;
  image: string;
  thumb: string;
  lede: string;
  story: string;
  tip: string;
  stops: Stop[];
};

export const categories = ["All", "Water", "Walks", "Table", "Icons"] as const;

export const experiences: Experience[] = [
  {
    id: "gondola",
    title: "Gondola Ride",
    card: "Gondola Ride",
    category: "Water",
    duration: "40 min",
    area: "San Marco",
    image: "/venice/hero.jpg",
    thumb: "/venice/gondola.jpg",
    lede: "Slip under stone bridges while the city turns to gold.",
    story:
      "The public face of Venice is the Grand Canal. The private one is a rio barely wider than the boat, where the plaster goes pink and the only sound is the oar. Start in Bacino Orseolo, the little basin behind Piazza San Marco, and ask to leave the postcard route.",
    tip: "A private half hour is a splurge. The traghetto ferry across the Grand Canal costs about as much as a coffee.",
    stops: [
      {
        name: "Bacino Orseolo",
        note: "Gondolas wait in a dark fan behind the piazza. This is the honest start.",
      },
      {
        name: "Rio di Palazzo",
        note: "The Bridge of Sighs crosses overhead — pale stone, green water, a held breath.",
      },
      {
        name: "A quiet rio",
        note: "When the Grand Canal opens up, ask to turn off it. The best minute has no audience.",
      },
    ],
  },
  {
    id: "streets",
    title: "Hidden Streets",
    card: "Hidden Streets",
    category: "Walks",
    duration: "2 hours",
    area: "Dorsoduro",
    image: "/venice/streets.jpg",
    thumb: "/venice/streets.jpg",
    lede: "Campi, wells, and calles that never make the postcard.",
    story:
      "Put the map away after the first bridge. Venice rewards the wrong turn: a wellhead in the middle of a campo, a boatyard still building gondolas, laundry high over a calle so narrow you can touch both walls.",
    tip: "Wear shoes you trust on worn stone. The city is four hundred bridges, and most of them are small.",
    stops: [
      {
        name: "Campo Santa Margherita",
        note: "A living square — students, a market stall, and room to sit without performing.",
      },
      {
        name: "Squero di San Trovaso",
        note: "Look across the rio at the gondola yard. The hulls are still black pitch and oak.",
      },
      {
        name: "Ghetto Nuovo",
        note: "Tall, quiet houses and a campo that holds the city’s oldest story with care.",
      },
    ],
  },
  {
    id: "cuisine",
    title: "Italian Cuisine",
    card: "Italian Cuisine",
    category: "Table",
    duration: "An evening",
    area: "San Polo",
    image: "/venice/cuisine.jpg",
    thumb: "/venice/cuisine.jpg",
    lede: "Cicchetti, a spritz, and a table that does not rush you.",
    story:
      "Eat the way the city does: standing up first. A bacaro near the Rialto pours an ombra of wine and sets out sarde in saor, whipped cod, and little toasts. Sit down later, when you are ready for risotto and a long view of the water.",
    tip: "The Rialto market is a morning. By afternoon the fishmongers are gone and the bacari take over.",
    stops: [
      {
        name: "Rialto market",
        note: "Come before noon. The produce is the lagoon, not a souvenir.",
      },
      {
        name: "A San Polo bacaro",
        note: "Order one cicchetto and one small glass, then walk to the next counter.",
      },
      {
        name: "A late table",
        note: "Save a seat for something slow — black risotto, or pasta you will talk about tomorrow.",
      },
    ],
  },
  {
    id: "basilica",
    title: "San Marco",
    card: "San Marco",
    category: "Icons",
    duration: "90 min",
    area: "San Marco",
    image: "/venice/basilica.jpg",
    thumb: "/venice/basilica.jpg",
    lede: "Domes, gold light, and the hour the square finally exhales.",
    story:
      "Arrive twice if you can. Once to stand under the mosaics, and once at the edge of evening when the orchestras thin out and the basilica turns the color of a peach. The piazzetta, facing the water, is the square’s true front door.",
    tip: "Shoulders and knees covered for the basilica. The campanile is the view; the narthex mosaics are the secret.",
    stops: [
      {
        name: "The narthex",
        note: "Gold mosaics in the entry. Give them ten quiet minutes before the nave.",
      },
      {
        name: "The piazzetta",
        note: "Two columns, the lagoon, and the city introducing itself.",
      },
      {
        name: "The hour before dusk",
        note: "Come back when the day-trippers leave. The stone goes warm.",
      },
    ],
  },
  {
    id: "islands",
    title: "Color Islands",
    card: "Color Islands",
    category: "Water",
    duration: "Half a day",
    area: "The lagoon",
    image: "/venice/islands.jpg",
    thumb: "/venice/islands.jpg",
    lede: "A vaporetto ride out to houses painted like sweets.",
    story:
      "Murano still blows glass. Burano still hangs laundry between coral, teal, and apricot walls. The point is the ride as much as the islands — the lagoon goes pale and wide, and Venice shrinks to a skyline of domes.",
    tip: "Line 12 takes its time. Sit outside if the wind is kind, and come back while the light is still gold.",
    stops: [
      {
        name: "Murano",
        note: "One furnace visit is enough. Then walk the fondamente away from the shops.",
      },
      {
        name: "Burano",
        note: "Via Galuppi is the busy spine. The color is better one calle over.",
      },
      {
        name: "The ride home",
        note: "Face the stern. The islands fade and the domes return.",
      },
    ],
  },
  {
    id: "aperitivo",
    title: "Sunset Spritz",
    card: "Sunset Spritz",
    category: "Table",
    duration: "At dusk",
    area: "Dorsoduro",
    image: "/venice/aperitivo.jpg",
    thumb: "/venice/aperitivo.jpg",
    lede: "The city is at its best in the minute the lamps come on.",
    story:
      "Skip the rooftop queue. Take a spritz where you can hear water: along the Zattere, facing Giudecca, or at a small table above a side canal. Olives, a pink sky, and no plan for the next hour.",
    tip: "An ombra is a small glass of wine — the word means shade, from when barrels were sold in the shadow of the campanile.",
    stops: [
      {
        name: "Zattere",
        note: "The long quay in the sun, with Giudecca across the water like a ship.",
      },
      {
        name: "A canal ledge",
        note: "If a bacaro has stools over the rio, that is the table.",
      },
      {
        name: "Accademia bridge",
        note: "Walk home the long way. The Grand Canal holds the last light.",
      },
    ],
  },
];

export const featuredIds = ["gondola", "streets", "cuisine"] as const;

export const tips = [
  {
    title: "Walk first",
    body: "Boats are for crossing and for evening. The city itself is the calles.",
  },
  {
    title: "Line 1 is the slow one",
    body: "The vaporetto is the bus. Line 1 is the scenic Grand Canal route. It is not the fast one.",
  },
  {
    title: "Cover up for the basilica",
    body: "Shoulders and knees. A scarf in your bag saves a wasted walk.",
  },
];

export function getExperience(id: string) {
  return experiences.find((item) => item.id === id) ?? null;
}
