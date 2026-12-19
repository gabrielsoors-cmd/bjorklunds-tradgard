# Älvdalens Blommor & Trädgård – alvdalensblommor.se

Ensidig webbplats för Älvdalens Blommor & Trädgård (tidigare Björklunds Trädgård) i Älvdalen: egenodlade plantor och blommor, amplar och krukor som planteras efter önskemål, självplock under sommaren och hösten samt trädgårdstjänster.

Byggd med Next.js 16 (App Router) och Tailwind CSS 4 som en statisk sajt. Publiceras på webbhotellet hos Inleed via `.github/workflows/publicera.yml`, som bygger och laddar upp automatiskt vid varje push till `main`.

## Webbhotell och domän (Inleed)

- Domänen `alvdalensblommor.se` och webbhotellet (Standard, DirectAdmin på `ns14.inleed.net`) ligger på kundens eget Inleed-konto. Kunden äger kontot; utvecklaren har gäståtkomst under bygget.
- Uppladdningen sker med krypterad FTP (FTPS) som `deploy@alvdalensblommor.se`. Det FTP-kontot når bara `domains/alvdalensblommor.se/public_html`. Lösenordet ligger som hemligheten `FTP_PASSWORD` under Settings → Secrets and variables → Actions. Saknas den byggs sajten men inget laddas upp.
- `public/.htaccess` skickar www och http vidare till `https://alvdalensblommor.se`, visar `404.html` för sidor som inte finns och stänger av mapplistning.
- SSL är Let's Encrypt via DirectAdmin och förnyas automatiskt.

## Bilder

Alla bilder är Anders egna, från trädgården och odlingen. De ligger i `public/bilder/` med beskrivande svenska filnamn (utan å/ä/ö), och skalas om vid varje bygge av `scripts/bilder.mjs` (körs automatiskt före `next build`) till WebP i tre bredder i `public/bilder/genererade/`. Filnamnet följer med, och `lib/bildladdare.ts` väljer rätt storlek. Bilderna finns också i sitemapen och i den strukturerade datan, så att de kan dyka upp i Googles bildsök. Ta bort kamerauppgifter och GPS-position ur nya bilder innan de läggs in.

## Ändra innehåll

| Fil | Innehåll |
| --- | --- |
| `content/site.ts` | E-post, telefon, adress, kartlänk och texten om öppettider |
| `content/innehall.ts` | Alla texter, trädgårdsåret, ampelstegen och tjänsterna |
| `content/images.ts` | Alla bilder, inklusive galleriet |

**Bilder:** lägg en ny bild i `public/bilder/` och byt posten i `content/images.ts` till `{ src: "/bilder/filnamn.jpg", alt: "..." }`. `position` styr vilken del som syns när bilden beskärs. Galleriet (`galleri`) visar den första bilden stor och passar fem bilder.

**Självplock och säsong:** när datum för självplock är klart, skriv in det i `sjalvplock` i `content/innehall.ts`.

## Design

- Vitt och ängsgrönt `#f1f4ee` som bakgrunder, text `#1d2a20` / `#586356`
- Huvudfärg mossgrön `#2e5233`, guld från loggan `#8c6a2f` / `#c9a45c`, blomrosa `#b8336a` för självplocket
- Rubriker i Young Serif, brödtext i Figtree (båda självhostade via Fontsource)
- Fast sidhuvud med hamburgermeny på mobil och surfplatta

Sajten sätter inga kakor och behöver ingen kakbanner.

## Utveckling

```bash
npm install
npm run dev        # http://localhost:3000
npx tsc --noEmit   # typkontroll
npm run build      # statiskt bygge till out/ (hämtar bilderna först)
```

## Status

Klart i första versionen: hela sidan, mobilanpassning, SEO-grund (titel, beskrivning, canonical, sitemap, robots, ikoner, delningsbild, strukturerad data för lokalt företag), 404-sida, texter i jag-form.

Väntar på kunden:

- Rättning av alla texter (de är utkast)
- Bekräfta att adressen Pellvägen 6 är där man hämtar plantor och lämnar in amplar
- När amplar kan lämnas in, och priser
