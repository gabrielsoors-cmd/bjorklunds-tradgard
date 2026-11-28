// Texter för Älvdalens Blommor & Trädgård.
// UTKAST: skrivna utifrån mötesanteckningarna. Ska läsas och rättas av kunden innan publicering.

import { amplarBild, plantorBild, sjalvplockBild, tjanstBilder, type Photo } from "./images";

export const hero = {
  rubrik: "Plantor, amplar och trädgårdstjänster i Älvdalen",
  ingress:
    "Egenodlade blommor och plantor. Lämna in din ampel så planterar jag den, plocka en egen bukett under sommaren och tidig höst, eller låt mig ta hand om trädgården.",
};

// Översikten under hero. `href` pekar på avsnittet längre ner.
export const erbjudanden = [
  { titel: "Plantor och blommor", text: "Egen fröodling med flera sorter.", href: "#plantor", ikon: "sprout" },
  { titel: "Amplar och krukor", text: "Lämna in, jag planterar och färdigställer.", href: "#amplar", ikon: "flower" },
  { titel: "Självplock", text: "Plocka en egen bukett under sommaren och hösten.", href: "#sjalvplock", ikon: "scissors" },
  { titel: "Trädgård", text: "Skötsel av grönytor, häckar och fruktträd.", href: "#tjanster", ikon: "trees" },
] as const;

// Trädgårdsåret: en verklig ordningsföljd, därför numrerad.
export const tradgardsaret = [
  {
    nar: "Januari",
    titel: "Fröodlingen startar",
    text: "Jag sår tidigt, flera olika sorter.",
  },
  {
    nar: "Under maj",
    titel: "Plantorna är klara",
    text: "Tack vare den tidiga sådden är plantorna redo under maj.",
  },
  {
    nar: "Under våren",
    titel: "Amplar och krukor",
    text: "Inlämnade amplar och krukor planteras efter önskemål.",
  },
  {
    nar: "Under sommaren och hösten",
    titel: "Självplock",
    text: "Om säsongen går som jag hoppas öppnar jag för självplock av blommor.",
  },
];

export const plantor = {
  rubrik: "Egenodlade plantor och blommor",
  stycken: [
    "Allt börjar med fröer. Jag sår redan i januari och drar upp plantorna själv här i Älvdalen, så att de är klara under maj.",
    "Jag odlar flera sorter. Letar du efter något särskilt, hör av dig så ser jag vad jag kan ordna.",
  ],
  punkter: ["Egen fröodling", "Flera sorter", "Klara i maj"],
  bild: plantorBild,
};

export const amplar = {
  rubrik: "Amplar och krukor",
  ingress:
    "Har du en ampel eller kruka som behöver nytt liv? Lämna in den hos mig, så planterar jag den. När den är färdig får du en fyllig ampel som är redo att hänga upp.",
  steg: [
    { titel: "Hör av dig", text: "Berätta vad du har och vilka färger eller blommor du tänker dig." },
    { titel: "Lämna in", text: "Kom med ampeln eller krukan till mig." },
    { titel: "Jag planterar", text: "Jag planterar och du får med dig en nyplanterad ampel eller kruka." },
  ],
  bild: amplarBild,
};

export const sjalvplock = {
  bricka: "Under sommaren och hösten",
  rubrik: "Plocka din egen bukett",
  stycken: [
    "Om säsongen går som jag hoppas öppnar jag för självplock under sommaren och hösten. Då kan du komma hit och plocka en egen bukett direkt från odlingen.",
    "Datum och bilder lägger jag ut här när blommorna är redo.",
  ],
  bild: sjalvplockBild,
};

export type Tjanst = { titel: string; text: string; bild: Photo };

export const tjanster = {
  rubrik: "Trädgårdstjänster",
  ingress: "Jag hjälper till med skötseln av trädgården och tomten. Berätta vad du behöver, så kommer vi överens om upplägg och pris.",
  lista: [
    { titel: "Gräsmattor och grönytor", text: "Gräsklippning, trimning och löpande skötsel av gräsmattor och grönytor.", bild: tjanstBilder.gras },
    { titel: "Häckar och buskar", text: "Klippning av häckar och beskärning av buskar och mindre träd.", bild: tjanstBilder.hack },
    { titel: "Plantering och rabatter", text: "Jag planterar och sköter rabatter, krukor och planteringar.", bild: tjanstBilder.plantering },
  ] satisfies Tjanst[],
};

export const galleriText = {
  rubrik: "Från trädgården",
  text: "Bilder från odlingen och trädgården. Klicka på en bild för att se den större.",
};

export const kontakt = {
  rubrik: "Hör av dig",
  text: "Vill du beställa plantor, lämna in en ampel eller ha hjälp i trädgården? Ring eller mejla, så svarar jag så snart jag kan. Funderingar är alltid välkomna, även utanför säsongen.",
};

export const seoText = {
  titel: "Älvdalens Blommor & Trädgård | Plantor, amplar och trädgårdstjänster",
  beskrivning:
    "Egenodlade plantor och blommor, amplar och krukor som planteras efter önskemål, självplock under sommaren och hösten samt trädgårdstjänster i Älvdalen.",
};
