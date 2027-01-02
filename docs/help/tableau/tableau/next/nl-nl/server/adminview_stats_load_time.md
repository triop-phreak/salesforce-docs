---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3d40badaf9e42ce29c18172ec09f85b3a4e3484f37c09fe727dd5752ca646b1
title: Statistieken voor laadtijden
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 405f40bddb0c277f52dc5c0c4195bcd2edee4a718ae16f9eaa46dacf23dc3b3a
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken voor laadtijden

De weergave Statistieken voor laadtijden laat zien welke weergaven het duurst zijn wat betreft serverprestaties. U kunt filteren op weergave en tijdsbereik. Serverbeheerders kunnen filteren op site. U kunt de weergave ook beperken op basis van de laadtijd in seconden, met behulp van het schuiffilter Laadtijd. Laadtijden zijn voor de server. Afhankelijk van uw clientbrowser en netwerken kan de werkelijke laadtijd enigszins variëren.

Het diagram Gemiddelde laadtijden toont de gemiddelde laadtijden voor weergaven op basis van de filters die u instelt. Wijs een punt aan met de muis om details te bekijken. Selecteer een punt op de lijn om de rest van de weergave voor de selectie bij te werken:

![In het lijndiagram worden de laadtijden van weergaven in het afgelopen uur weergegeven, terwijl het spreidingsdiagram de laadtijden voor afzonderlijke weergaven visualiseert.](/tableau/next/nl-nl/server/nl-nl/Img/adminview_loadtime.png)

De weergave Exacte laadtijden toont de exacte tijd die het kost om de weergegeven weergaven te laden. De verticale lijn toont de gemiddelde laadtijd voor elke weergave. Selecteer een markering om details te bekijken van een specifieke instantie van het laden van een weergave:

![Een tabel met een lijst van weergaven en hun laadtijden.](/tableau/next/nl-nl/server/nl-nl/Img/adminview_load_time_exact.png)