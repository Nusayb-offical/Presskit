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
| Hoofdadres | `https://presskit.nusayb.com` |
| Bestaand Worker-adres | `https://presskit.nusaybkamil.workers.dev` |

De domeinkoppeling wordt beheerd in het bestaande Cloudflare-account. Houd beide hosts in dezelfde Access-app voor de presskit, gescheiden van de portfolio-app. De Worker controleert de exacte host, de afspeelroutes eisen dezelfde origin en de centrale dienst controleert voor beide adressen de juiste Access-identiteit.

## Wat de build doet

De pagina, vormgeving, speler en biografie staan in [web/](web/). Cloudflare bouwt deze bestanden vanuit de gekozen Git-commit. Foto’s, albumcovers, lettertypen, de vijf podiumvideo’s, het fotoarchief en de [PDF](https://presskit.nusayb.com/presskit/Nusayb_Official_Press_Kit.pdf) worden na het inloggen via de Worker opgehaald uit de privéopslag van de centrale dienst. De build haalt geen media op.

De centrale dienst beheert de database, de privéopslag en de servergeheimen. Voor oudere PDF’s stuurt die dienst bezoekers met behoud van hun nummer, video of foto naar het huidige presskitadres. Bewaar nieuwe PDF’s uitsluitend in de privéopslag en controleer bij iedere wijziging de inhoud en de controlesom in de centrale dienst. Het downloadadres blijft hetzelfde.

Op de muziekpagina tonen Spotify en Apple Music bij elk van de vier nummers “Not yet available; coming soon.” Op pagina 2 van de PDF openen de acht knoppen het bijbehorende nummer en de melding in de officiële presskit. De centrale build controleert alle acht bestemmingen.

## Muziek

| Nummer | Fragment | Duur | Status |
| --- | --- | --- | --- |
| Let’s Fly | 00:17–00:44 | 27 s | Demo |
| Here For You | 00:04–00:20 | 16 s | Coming Soon |
| Lock the Door | 00:00–00:20 | 20 s | Coming Soon |
| Stralen in de ruimte | 00:12–00:31 | 19 s | Demo |

De build doet geen aanvragen voor muziek. Alleen na een klik op afspelen stuurt de Worker een gecontroleerd verzoek naar de centrale afspeelservice van de officiële presskit. Die service beheert de privésleutel, de tijdelijke tickets, de database en de privéopslag. De Worker geeft alleen geldige tickets en versleutelde fragmenten door. Hij bewaart de fragmenten nergens.

De Worker accepteert alleen de twee vaste afspeelroutes van het opgevraagde, toegestane adres en begrenst aanvragen per bezoeker. De browser gebruikt bij iedere aanvraag de sessie van het eigen domein. De Worker geeft alleen de door Access ondertekende identiteitsverklaring door aan de vaste centrale dienst. Deze controleert onder meer de handtekening, afzender, geldigheidsduur, toepassing en aanvraaglimieten. Cookies en autorisatieheaders blijven op het brondomein.

Zet **nooit** audio, masters, Cloudflare-tokens, privésleutels of een lokaal gegenereerde `dist/` in Git. Voor deze Worker zijn geen kopieën van de R2-bucket, D1-database of geheime sleutels nodig.

## Controle

Gebruik in de hoofdmap met Node.js 24 de volgende opdrachten. De laatste opdracht controleert de verpakking zonder publicatie.

```sh
npm install
npm run build
npm run check:deploy
```

Met `npm test` test je de routering en beveiligingsregels zonder netwerkverzoeken. Controleer na de eerste uitrol alle vier de nummers op het definitieve adres. Ze mogen alleen op verzoek starten en moeten op de aangegeven eindtijd stoppen. Controleer ook de PDF, een livevideo, de fotodownload en de link naar het portfolio. Een rechtstreeks bezoek aan `/api/part` hoort een weigering te geven. Bij een bronfout stopt de build zodat de laatste werkende versie actief kan blijven.
