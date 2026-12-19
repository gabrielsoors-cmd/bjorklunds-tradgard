// Körs automatiskt före varje bygge (npm run build).
// Skalar om bilderna i public/bilder/ till WebP i tre bredder i public/bilder/genererade/.
// Filnamnet behålls (t.ex. rosa-pioner-tradgard-alvdalen-960.webp), så att det beskrivande
// namnet följer med till bildsök.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BREDDER = [480, 960, 1600];
const IN = "public/bilder";
const UT = "public/bilder/genererade";

await fs.mkdir(UT, { recursive: true });

// Hoppar över bilder som redan är omgjorda och inte har ändrats sedan dess.
async function aktuell(kalla, nyckel) {
  const { mtimeMs } = await fs.stat(kalla);
  try {
    const ut = await Promise.all(BREDDER.map((w) => fs.stat(path.join(UT, `${nyckel}-${w}.webp`))));
    return ut.every((s) => s.mtimeMs >= mtimeMs);
  } catch {
    return false;
  }
}

let klara = 0;
for (const fil of await fs.readdir(IN)) {
  if (!/\.(jpe?g|png|webp)$/i.test(fil)) continue;
  const kalla = path.join(IN, fil);
  const nyckel = path.parse(fil).name;
  if (!(await aktuell(kalla, nyckel))) {
    const buffer = await fs.readFile(kalla);
    for (const w of BREDDER) {
      await sharp(buffer)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(UT, `${nyckel}-${w}.webp`));
    }
  }
  klara++;
}

console.log(`Bilder klara: ${klara}`);
