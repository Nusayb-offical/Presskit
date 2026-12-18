# Nusayb | Official Press Kit

Cloudflare Worker voor de officiële presskit van Nusayb. De Nederlandse instructies hieronder zijn voor de beheerder.

## Koppelen aan Cloudflare

Behoud de bestaande koppeling aan `Nusayb-offical/Presskit` en de aparte Cloudflare Access-toepassing voor alle routes. De API en persbestanden vallen ook onder deze toegangscontrole.

| Instelling | Waarde |
| --- | --- |
| Worker name | `presskit` |
| Production branch | `main` |
| Root directory | Hoofdmap van de repository |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Node.js | 24 |
| Beoogd adres | `https://presskit.nusaybkamil.workers.dev` |

Kies **Save and Deploy** en controleer het adres dat Cloudflare geeft. Het accountgedeelte van het adres is afgeleid van de bestaande portfolio-URL. Gebruik je een andere domeinnaam, pas dan de exacte HTTPS-origin in `src/policy.mjs` aan. Gebruik geen jokertekens. De previews werken alleen op het gekozen productieadres.

## Wat de build doet

De pagina, vormgeving, speler, biografie en [presskit-PDF](web/presskit/Nusayb_Official_Press_Kit.pdf) staan in [web/](web/). Cloudflare bouwt deze bestanden rechtstreeks vanuit de gekozen Git-commit. Foto’s, albumcovers, lettertypen, de vijf podiumvideo’s en het fotoarchief worden na het inloggen via de Worker opgehaald uit de privéopslag van de centrale dienst. De build haalt geen media op.

Houd de centrale dienst actief voor de media, de PDF-links en de beveiligde previews. De database, privéopslag en servergeheimen blijven daar. Bestaande links uit de PDF gaan via deze dienst naar de beschermde presskit.

Op de muziekpagina tonen Spotify en Apple Music bij elk van de vier nummers “Not yet available; coming soon.”. Op pagina 2 van de PDF openen de acht knoppen het bijbehorende nummer en de melding in de officiële presskit. De build controleert alle acht bestemmingen.

## Muziek

| Nummer | Fragment | Duur | Status |
| --- | --- | --- | --- |
| Let’s Fly | 00:17–00:44 | 27 s | Demo |
| Here For You | 00:04–00:20 | 16 s | Coming Soon |
| Lock the Door | 00:00–00:20 | 20 s | Coming Soon |
| Stralen in de ruimte | 00:12–00:31 | 19 s | Demo |

De build doet geen aanvragen voor muziek. Alleen na een klik op afspelen stuurt de Worker een gecontroleerd verzoek naar de centrale afspeelservice van de officiële presskit. Die service beheert de privésleutel, de tijdelijke tickets, de database en de privéopslag. De Worker geeft alleen geldige tickets en versleutelde fragmenten door. Hij bewaart de fragmenten nergens.

De Worker accepteert alleen de twee vaste afspeelroutes van het exacte productieadres en begrenst aanvragen per bezoeker. De browser gebruikt bij iedere aanvraag de sessie van het eigen domein. De Worker geeft alleen de door Access ondertekende identiteitsverklaring door aan de vaste centrale dienst. Deze controleert onder meer de handtekening, afzender, geldigheidsduur, toepassing en aanvraaglimieten. Cookies en autorisatieheaders blijven op het brondomein.

Zet **nooit** audio, masters, Cloudflare-tokens, privésleutels of een lokaal gegenereerde `dist/` in Git. Voor deze Worker zijn geen kopieën van de R2-bucket, D1-database of geheime sleutels nodig.

## Controle

Gebruik in de hoofdmap met Node.js 24 de volgende opdrachten. De laatste opdracht controleert de verpakking zonder publicatie.

```sh
npm install
npm run build
npm run check:deploy
```

Met `npm test` test je de routering en beveiligingsregels zonder netwerkverzoeken. Controleer na de eerste uitrol alle vier de nummers op het definitieve adres. Ze mogen alleen op verzoek starten en moeten op de aangegeven eindtijd stoppen. Controleer ook de PDF, een livevideo, de fotodownload en de link naar het portfolio. Een rechtstreeks bezoek aan `/api/part` hoort een weigering te geven. Bij een bronfout stopt de build zodat de laatste werkende versie actief kan blijven.
