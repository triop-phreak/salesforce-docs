---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef9d6035f075b17ea11f0a2d9c26c7d764686f8dde04f768cf507039809a4a51
title: Återbetalningsrapporter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be9186badb4c88db05ec38b47c8344bc530e5dc8f97d1b76c1592b1e39f9b123
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Återbetalningsrapporter

Återbetalningsrapporter visar användning per projekt eller per webbplats och är tillgängliga för behöriga användare via _Administratörsmenyn_. Rapporten skapas som en Tableau-arbetsbok med hjälp av ett genererat extrakt så att du vid behov kan ändra rapporten eller återanvända extraktet.

Arbetsbladet _Översikt över återbetalningar_ visar en fördelning av olika mätvärden baserade på plats och/eller projekt:

![Översikt](/tableau/next/sv-se/server/sv-se/Img/rmt-rpts-chgback_overview.png)

Översikt

Belopp i dollar kan anpassas med hjälp av fältet totalkostnad och genom att justera kostnadsvikterna för varje mått.

Om du klickar på ett projekt eller en webbplats skickas du till en anpassad detaljerad fakturaliknande rapport för det projektet/den webbplatsen:

![Detaljer](/tableau/next/sv-se/server/sv-se/Img/rmt-rpts-chgback_detail.png)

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