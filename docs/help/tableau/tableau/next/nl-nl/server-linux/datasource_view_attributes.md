---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b7b19260dea5fb92cff1ed2335988d76e8be273143f9155f1197c5dc98372f4
title: Databronkenmerken weergeven
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a43ec33e1fe1fb830fe5ea22b0a59144bd4ff65814d919a5e82a1173593742c4
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronkenmerken weergeven

In het gebied Inhoud van de webauthoringomgeving van Tableau Server kunt u de weergave filteren om alleen databronnen of verbindingen en hun kenmerken weer te geven.

## Databronnen op naam weergeven

Selecteer Databronnen onder Verkennen om te filteren op de naam van de databron.

![](/tableau/next/nl-nl/server-linux/nl-nl/Img/ds_connect1.png)

De kenmerken in de lijst met databronnamen omvatten het volgende:

- **Type**: Het pictogram naast de naam van de databron geeft aan of de databron als liveverbinding is gepubliceerd (![](/tableau/next/nl-nl/server-linux/nl-nl/Img/datasource_icon_published.png)), als een extractverbinding(![](/tableau/next/nl-nl/server-linux/nl-nl/Img/datasource_icon_extract.png)), of is ingesloten in een werkmap (![](/tableau/next/nl-nl/server-linux/nl-nl/Img/datasource_icon_embedded.png)).
    
    - Selecteer de naam van een gepubliceerde databron om de bijbehorende databronpagina te openen, met tabbladen voor het bekijken van verbindingen en werkmappen die ermee verbonden zijn.
    - Selecteer de naam van een ingesloten databron om de bijbehorende werkmap te openen, evenals tabbladen voor het bekijken van andere data waarmee deze is verbonden.
- Maakt verbinding met: Geeft de naam aan van de databaseserver of het databestand. Dit kan een database buiten Tableau Server zijn, een extract of een gepubliceerde databron.
- Live of laatste extract: In deze kolom staat of de verbinding met de data live is, of, als het een verbinding met een extract betreft, wanneer het extract voor het laatst is bijgewerkt.

## Een lijst met verbindingen weergeven

Selecteer Verbindingen in de Weergave\-lijst om te filteren op verbindingstype.

![Het vervolgkeuzemenu Weergeven als, met opties voor het weergeven als databronnen of verbindingen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/ds_connect2.png)

Verbindingskenmerken zijn onder meer:

- Maakt verbinding met: Geeft de naam aan van de databaseserver of het databestand. Dit kan een database buiten Tableau Server zijn, een extract of een gepubliceerde databron.
- Verbindingstype: Toont het type data. **Tableau-server** geeft aan dat de verbinding is gemaakt met een databron die op de site is gepubliceerd. Tableau-data-engine betekent dat er voor de databron een extract is opgeslagen op de Tableau Data Server.