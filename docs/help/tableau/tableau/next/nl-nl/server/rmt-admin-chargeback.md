---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84050edd39c349bde106a2e00635607f92681a07e649827d9a83c8e4bb252e92
title: Terugboekingsrapporten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bbbd9aebb8c79475e63fd6a61f2be7b388a1afbdd8c7eb74188a81d8c7cef7a
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Terugboekingsrapporten

In terugboekingsrapporten ziet u het gebruik per project of per site. Deze rapporten zijn via het menu _Beheerder_ beschikbaar voor toegestane gebruikers. Het rapport wordt gegenereerd als een Tableau-werkmap (als gegenereerd extract), zodat u het rapport kunt aanpassen of het extract indien nodig opnieuw kunt gebruiken.

In de werkmap _Terugboekingsoverzicht_ ziet u een uitsplitsing van verschillende statistieken op basis van site en/of project:

![Overzicht](/tableau/next/nl-nl/server/nl-nl/Img/rmt-rpts-chgback_overview.png)

Overzicht

U kunt bedragen in dollars aanpassen met behulp van het veld Totale kosten en door de kostengewichten voor elke statistiek aan te passen.

Wanneer u op een project of site klikt, gaat u naar een aangepast, gedetailleerd factuurrapport voor dat project/die site:

![Detail](/tableau/next/nl-nl/server/nl-nl/Img/rmt-rpts-chgback_detail.png)

Detail

## Beveiliging

De toegang van gebruikers wordt beheerd via de serverrol _Terugboekingsrapporten genereren_.

## Data genereren

Data voor het terugboekingsrapport worden op dagniveau samengevoegd, waarbij de volgende statistieken in de dataset worden opgenomen:

| Statistiek | Beschrijving |
| --- | --- |
| Gebruik van extractbestanden | De grootte van de extractbestanden, in kilobytes, wordt eenmaal per dag verzameld. Voor het standaardrapport wordt dit eenvoudigweg over de tijdsperiode opgeteld voor verhoudings-/vergelijkingsdoeleinden tussen projecten/sites. |
| Queryduur van extracten | De tijdsduur, in milliseconden, dat query's per dag werden uitgevoerd op extractbestanden. |
| Duur van de taak Extractvernieuwing | De tijdsduur, in milliseconden, dat achtergrondtaken voor het vernieuwen van data werden uitgevoerd, totaal per dag. |
| Queryduur | De tijdsduur, in milliseconden, dat query's per dag werden uitgevoerd. Dit omvat zowel extract- als niet-extract-query's. |
| Duur van weergaveverzoeken | De tijdsduur, in milliseconden, dat renderingsverzoeken voor weergaven per dag werden uitgevoerd. Hieronder valt ook de duur van eventuele dataquery's die de rendering van weergaven hebben geblokkeerd. |

### Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.