---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05b2dfba9982ac6ee806015474503a96daffcf7fc5624f383c640993acd6c2cf
title: Återbetalningsrapporter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe98640602ecdb044fafd6967e0be6f9c2d4b2e28566fda6e530c7fbc9746d04
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Återbetalningsrapporter

Återbetalningsrapporter visar användning per projekt eller per webbplats och är tillgängliga för behöriga användare via _Administratörsmenyn_. Rapporten skapas som en Tableau-arbetsbok med hjälp av ett genererat extrakt så att du vid behov kan ändra rapporten eller återanvända extraktet.

Arbetsbladet _Översikt över återbetalningar_ visar en fördelning av olika mätvärden baserade på plats och/eller projekt:

![Översikt](/tableau/current/sv-se/server-linux/sv-se/Img/rmt-rpts-chgback_overview.png)

Översikt

Belopp i dollar kan anpassas med hjälp av fältet totalkostnad och genom att justera kostnadsvikterna för varje mått.

Om du klickar på ett projekt eller en webbplats skickas du till en anpassad detaljerad fakturaliknande rapport för det projektet/den webbplatsen:

![Detaljer](/tableau/current/sv-se/server-linux/sv-se/Img/rmt-rpts-chgback_detail.png)

Detaljer

## Säkerhet

Användaråtkomsten kontrolleras via serverrollen _Generera återbetalningsrapporter_.

## Datagenerering

Data för återbetalningsrapporten sammanställs dagligen. Följande mätvärden ingår i datauppsättningen:

|  | Beskrivning |
| --- | --- |
| Extrahera filanvändning | Extraktfilernas storlek i kilobyte samlas in en gång om dagen. För standardrapporten summeras detta helt enkelt över hela tidsperioden för kvot-/jämförelseändamål mellan projekt/anläggningar. |
| Tidsåtgång för extraktfrågor | Den tid, i millisekunder, som frågor som körs mot extraktfrågor, totalt per dag. |
| Tidsåtgång för extraktuppdateringar | Den tid, i millisekunder, som extraktuppdateringar körs i bakgrunden, totalt per dag. |
| Tidsåtgång för frågor | Den tid, i millisekunder, som frågor som körs, totalt per dag. Detta omfattar både extraktfrågor och icke-extraktfrågor. |
| Visa begärans tidsåtgång | Den tid, i millisekunder, som begäranden körs totalt per dag. Detta inkluderar varaktigheten för alla datafrågor som blockerade visning av vyer. |

### Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.