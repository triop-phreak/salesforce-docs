---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2b89f6272c79be93496ba3efbc2f76cc90d997c1b12b61e0f502090a8bfe2f4
title: Prestaties verbeteren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baebab4dc5675c657abb704a307e247ff0134696f0f65310f93241ee7d260b8f
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestaties verbeteren

In dit gedeelte wordt beschreven hoe u de verzamelde prestatiedata kunt gebruiken om manieren te vinden om de prestaties van Tableau Server te verbeteren. Omdat geen enkele serveromgeving identiek is, kunnen we geen vaststaande regels geven voor het verbeteren van de serverprestaties. U kunt echter wel conclusies trekken over prestaties op basis van patronen in de data die u hebt verzameld.

Zijn er bijvoorbeeld terugkerende pieken? Komen de patronen die u in de beheerweergaven opmerkt overeen met soortgelijke patronen in de een monitoringtool? Door patronen als deze te observeren, kunt u gericht testen en de resultaten stapsgewijs aanpassen.

De meeste prestatieverbeteringen voor Tableau Server komen neer op deze algemene benaderingen:

- **[Optimaliseren voor gebruikersverkeer](https://help.tableau.com/v0.0/server-linux/nl-nl/perf_optimize_user_traffic.htm):** Hiermee wordt de server afgestemd op het snel reageren op gebruikersverzoeken en het snel weergeven van weergaven.
- **[Optimaliseren voor extracten](https://help.tableau.com/v0.0/server-linux/nl-nl/perf_optimize_extracts.htm):** Hiermee wordt de server afgestemd op het vernieuwen van extracten voor gepubliceerde databronnen. U kunt ervoor kiezen om extractvernieuwingen te optimaliseren als uw organisatie over veel data beschikt en de data zo actueel mogelijk moeten zijn.
- **[Optimaliseren voor omgevingen met veel extract-query's](https://help.tableau.com/v0.0/server-linux/nl-nl/perf_tuning_long_queries_for_extracts.htm):** Dit is een gespecialiseerde serverconfiguratie om de queryprestaties van werkmappen te optimaliseren die extracten als databron gebruiken.

Het renderen van weergaven en vernieuwen van extracten genereren de meeste belasting op de server. Optimaliseer daarom voor de taak waar uw organisatie het meest in geïnteresseerd is.

Het is raadzaam om uw werkmappen te optimaliseren voor betere prestaties. Zie [Werkmapprestaties optimaliseren](https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm) voor meer informatie en resources over hoe u uw werkmappen kunt optimaliseren.

## Andere artikelen in deze sectie