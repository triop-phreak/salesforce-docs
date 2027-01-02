---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3aac45d0835d98a081cd69c86844a140f4f25c23524e27dcaa21745169c516a3
title: Statistieken voor laadtijden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b641e3d2e39d45c6f4baa2517fa7a7dbd9dfa9f0b58cd292a838caad33925d37
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken voor laadtijden

De weergave Statistieken voor laadtijden laat zien welke weergaven het duurst zijn wat betreft serverprestaties. U kunt filteren op weergave en tijdsbereik. Serverbeheerders kunnen filteren op site. U kunt de weergave ook beperken op basis van de laadtijd in seconden, met behulp van het schuiffilter Laadtijd. Laadtijden zijn voor de server. Afhankelijk van uw clientbrowser en netwerken kan de werkelijke laadtijd enigszins variëren.

Het diagram Gemiddelde laadtijden toont de gemiddelde laadtijden voor weergaven op basis van de filters die u instelt. Wijs een punt aan met de muis om details te bekijken. Selecteer een punt op de lijn om de rest van de weergave voor de selectie bij te werken:

![In het lijndiagram worden de laadtijden van weergaven in het afgelopen uur weergegeven, terwijl het spreidingsdiagram de laadtijden voor afzonderlijke weergaven visualiseert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_loadtime.png)

De weergave Exacte laadtijden toont de exacte tijd die het kost om de weergegeven weergaven te laden. De verticale lijn toont de gemiddelde laadtijd voor elke weergave. Selecteer een markering om details te bekijken van een specifieke instantie van het laden van een weergave:

![Een tabel met een lijst van weergaven en hun laadtijden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_load_time_exact.png)