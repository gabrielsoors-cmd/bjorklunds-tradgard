// Bilder från Anders egen trädgård och odling i Älvdalen.
//
// Lägga till eller byta en bild:
// 1. Lägg filen i /public/bilder/ med ett beskrivande filnamn på svenska, med bindestreck
//    och utan å/ä/ö, t.ex. "rosa-pioner-tradgard-alvdalen.jpg". Filnamnet och alt-texten
//    är det Google använder för att förstå bilden i bildsök.
// 2. Lägg in den här som { src: "/bilder/filnamn.jpg", alt: "Vad bilden visar" }.
// Bilderna skalas om till WebP i tre bredder vid varje bygge (scripts/bilder.mjs).

export type Photo = {
  src: string;
  alt: string;
  /** Vilken del av bilden som ska synas när den beskärs, t.ex. "50% 40%". */
  position?: string;
};

export function photoUrl(photo: Photo) {
  return photo.src;
}

export const heroBild: Photo = {
  src: "/bilder/blomsterpyramid-tradgard-alvdalen.jpg",
  alt: "Blomsterpyramid i trä med sommarblommor på en gräsmatta framför ett rött hus i Älvdalen",
  position: "50% 60%",
};

export const plantorBild: Photo = {
  src: "/bilder/middagsblommor-egenodlade-plantor-alvdalen.jpg",
  alt: "Egenodlade middagsblommor i rosa, vitt, gult och orange",
};

export const amplarBild: Photo = {
  src: "/bilder/blomlada-med-lobelia-alvdalen.jpg",
  alt: "Planterad blomlåda med rosa sommarblommor och hängande blå lobelia mot en röd husvägg",
  position: "45% 50%",
};

export const sjalvplockBild: Photo = {
  src: "/bilder/rosa-pioner-tradgard-alvdalen.jpg",
  alt: "Rosa och vita pioner i full blom i trädgården",
};

// Galleriet. Den första bilden visas stor.
export const galleri: Photo[] = [
  { src: "/bilder/trumpetblomma-salpiglossis-alvdalen.jpg", alt: "Närbild på en lila trumpetblomma med gula ådror" },
  { src: "/bilder/krukor-med-sommarblommor-alvdalen.jpg", alt: "Krukor och urnor med flox, liljor och andra sommarblommor", position: "35% 50%" },
  { src: "/bilder/trumpetblommor-i-krukor-alvdalen.jpg", alt: "Krukor fyllda med blommande trumpetblommor" },
  { src: "/bilder/flitiga-lisa-och-lobelia-alvdalen.jpg", alt: "Rosa flitiga lisa och blå lobelia i en plantering" },
  { src: "/bilder/trumpetblommor-i-rabatt-alvdalen.jpg", alt: "Trumpetblommor i en rabatt bland liljor", position: "55% 60%" },
];

// Alla bilder på sidan, för sitemap och strukturerad data.
export const allaBilder: Photo[] = [heroBild, plantorBild, amplarBild, sjalvplockBild, ...galleri];
