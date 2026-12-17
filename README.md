# Nusayb | Official Press Kit

Cloudflare Worker voor de officiële presskit van Nusayb. De Nederlandse instructies hieronder zijn voor de beheerder.

## Koppelen aan Cloudflare

Kies in [Workers & Pages](https://dash.cloudflare.com/) **Create application**, vervolgens **GitHub** en daarna **Nusayb-offical/Presskit**. Kies een eigen Worker voor dit project. Laat de bestaande Worker `mijnportfolio` ongewijzigd.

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

De build haalt de openbare presentatie van [de officiële presskit](https://nusayb-presskit.serenemagpie3.chatgpt.site/) op. Hij maakt statische bestanden in `dist/` voor de pagina, speler, opmaak, publieke afbeeldingen, livevideo’s en downloads voor de pers. De vijf livevideo’s staan los van de vier studiotracks. Publieke afbeeldingen en lettertypen die dynamisch worden gekozen kunnen via de Worker worden opgehaald.

De huidige presskit blijft de bron voor wijzigingen in de vormgeving en inhoud. Voer na een wijziging in Sites opnieuw een build uit. De bestaande PDF behoudt zijn links naar de officiële speler. Laat de officiële site actief. De GitHub-repository bevat de Cloudflare-code en tests. Hij is geen zelfstandige kopie van het Sites-project met database en opslag.

## Muziek

| Nummer | Fragment | Duur | Status |
| --- | --- | --- | --- |
| Let’s Fly | 00:17–00:44 | 27 s | Demo |
| Here For You | 00:04–00:20 | 16 s | Coming Soon |
| Lock the Door | 00:00–00:20 | 20 s | Coming Soon |
| Stralen in de ruimte | 00:12–00:31 | 19 s | Demo |

De build doet geen aanvragen voor muziek. Alleen na een klik op afspelen stuurt de Worker een gecontroleerd verzoek naar de centrale afspeelservice van de officiële presskit. Die service beheert de privésleutel, de tijdelijke tickets, de database en de privéopslag. De Worker geeft alleen geldige tickets en versleutelde fragmenten door. Hij bewaart de fragmenten nergens.

De Worker accepteert alleen de twee vaste afspeelroutes van het exacte productieadres en begrenst aanvragen per bezoeker. De centrale service houdt zijn eigen limieten. Bij verkeer tussen verschillende Cloudflare-zones kunnen bezoekers daar een gezamenlijk IP-adres en dus een gezamenlijk quotum hebben. Controleer bij veel gelijktijdige luisteraars op HTTP 429. Voeg bij structurele groei het exacte domein toe aan de centrale toegangsregels en gebruik daarna de directe afspeelservice.

Zet **nooit** audio, masters, Cloudflare-tokens, privésleutels of een lokaal gegenereerde `dist/` in Git. Voor deze Worker zijn geen kopieën van de R2-bucket, D1-database of geheime sleutels nodig.

## Controle

Gebruik in de hoofdmap met Node.js 24 de volgende opdrachten. De laatste opdracht controleert de verpakking zonder publicatie.

```sh
npm install
npm run build
npm run check:deploy
```

Met `npm test` test je de routering en beveiligingsregels zonder netwerkverzoeken. Controleer na de eerste uitrol alle vier de nummers op het definitieve adres. Ze mogen alleen op verzoek starten en moeten op de aangegeven eindtijd stoppen. Controleer ook de PDF, een livevideo, de fotodownload en de link naar het portfolio. Een rechtstreeks bezoek aan `/api/part` hoort een weigering te geven. Bij een bronfout stopt de build zodat de laatste werkende versie actief kan blijven.
