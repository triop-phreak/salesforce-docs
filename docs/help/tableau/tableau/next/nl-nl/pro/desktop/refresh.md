---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaa00312edcc576f10cce378898520ba0e78d82f6b4d5e785b2c6c2ac6db0836
title: Data vernieuwen of automatische updates pauzeren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77a91ef76a2ac68d3d1eed0e08306253faa60cf226fefa602afde902ca67ca92
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data vernieuwen of automatische updates pauzeren

Met Tableau Server en Tableau Cloud kunt u bepalen hoe weergaven samenwerken met databronnen, zodat u uw data actueel kunt houden en de prestaties kunt verbeteren.

## Data vernieuwen

Als een databron wordt gewijzigd (bijvoorbeeld met nieuwe velden, veldnamen of datawaarden), worden deze wijzigingen in de weergave doorgevoerd wanneer u de pagina de volgende keer laadt. Als u data handmatig wilt bijwerken terwijl u met een weergave werkt, bijvoorbeeld als u meerdere acties tegelijk wilt uitvoeren zonder ze tussendoor bij te werken, klikt u op het pictogram Vernieuwen op de werkbalk.

![Het pictogram Extract vernieuwen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/refreshdata1_92.png)

Wanneer u data vernieuwt, wissen Tableau Server en Tableau Cloud de cache en wordt de nieuwste informatie opgehaald uit de databron. Als u met een complexe weergave of een grote databron werkt, kan het lang duren om de data te vernieuwen.

## Automatische updates pauzeren

Wanneer u met een weergave werkt, moet de server soms de databron raadplegen om de weergave bij te werken. Als u updates tijdelijk wilt stoppen, zodat u sneller met een weergave kunt werken, klikt u op het pictogram Pauzeren op de werkbalk.

![Het pictogram Databron vernieuwen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/pause1_92.png)

Klik op het pictogram Hervatten om indien nodig automatisch opnieuw de databron te raadplegen.

![Het pictogram Databron afspelen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/pause2_92.png)

## Langlopende acties stoppen

Wanneer het laden van een interactie lang duurt, verschijnt er een dialoogvenster waarmee u de actie kunt stoppen. Als u stopt, gaat de visualisatie naar een opgeschorte status, vergelijkbaar met het pauzeren van automatische updates.

Nadat u een actie hebt gestopt, kunt u kiezen uit:

- De actie annuleren en terugkeren naar de vorige status. Gebruik hiervoor de knop **Ongedaan maken** in de werkbalk.
- De actie laten voltooien. Gebruik hiervoor de knop **Automatische updates hervatten** in de werkbalk.
- Blijven werken, maar zonder dat de visualisatie wordt bijgewerkt. Het gedrag is hetzelfde als bij het pauzeren van automatische updates. Wanneer u klaar bent om de visualisatie bij te werken, gebruikt u de knop **Automatische updates hervatten** in de werkbalk.

Wanneer u automatische updates hervat, kan het even duren voordat de actie is voltooid.