---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5de5bee4e59a37ccc7ea5f969ef65674d4c9912bd4d6d32bb812916a7b3424a
title: "Instellingen voor Tableau-dataverhalen configureren: Verhaalinstellingen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b71590e268319560e9a421eb78e5234eb428b5de603bf923c4eb29ccab9f1d71
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Verhaalinstellingen

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt de verhaalinstellingen van uw Tableau-dataverhaal aanpassen. U kunt met name de uitgebreidheid en het analytische detailniveau in uw verhaal opgeven, en u kunt termen toevoegen die uniek zijn voor uw data. Met deze instellingen kunt u een verhaal schrijven dat de juiste taal gebruikt en tot het juiste detailniveau spreekt voor uw dashboard.

## Uitgebreidheid instellen

Uitgebreidheid specificeert de lengte en analytische details die in uw verhaal zijn geschreven. Als u hoog kiest, krijgt uw verhaal langere inzichten met meer analytische analyses. Als u laag kiest, dan is uw verhaal beknopter en met minder details.

Als u kijkers toestaat de uitgebreidheid te wijzigen, kunnen kijkers van gepubliceerde dashboards het niveau van uitgebreidheid in het Dataverhaal-object wijzigen. Dit is handig wanneer uw dashboard wordt gebruikt door een bredere doelgroep met kijkers die verschillende detailniveaus uit uw verhaal willen halen.

## Weergeven van meer details instellen

Een weergave van meer details bevat twee dimensies, en de weergaven van meer details beschrijven cijfers die bij elke dimensie van uw dashboard horen.

Stel dat u een dashboard heeft met maandelijkse verkopen per productcategorie. Uw verhaal is geconfigureerd om over de dimensies van zowel **Tijd** als **Categorie** te schrijven. In dit geval bevat dit verhaal een inzicht voor elke categorie die de prestaties ervan in en over de dimensie **Tijd** beschrijft.

Door het maximumaantal weergaven van meer details in te stellen, kunt u bepalen hoeveel inzichten er in uw verhaal worden opgenomen. Inzichten uit het weergeven van meer details worden ook gerangschikt op basis van de betekenis die aan de meetwaardekenmerken wordt toegekend. Naarmate het aantal weergaven van meer details wordt verminderd, worden de slechtst presterende meetwaarden (meetwaarden waaraan de betekenis Slecht is toegekend) verwijderd.

## Dimensietermen toevoegen

Door termen toe te voegen, kunt u definiëren hoe elk van uw meetwaarden en dimensies worden gelabeld en aan gerefereerd in uw verhaal.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Verhaal in het dialoogvenster Dataverhaal.
4. Vouw de dimensie uit om te zien hoe er in zowel enkelvoud als meervoud over geschreven zal worden.
5. Klik op Term toevoegen om nog een variant toe te voegen die uw verhaal kan gebruiken om uw dimensie te beschrijven.
6. Klik op Opslaan.

Uw verhaal gebruikt (willekeurig) de termen die u hebt toegevoegd tijdens het schrijven over een dimensie.

## Meetwaardelabels beheren

Net als bij dimensies kunt u labels beheren die voor meetwaarden in uw verhaal worden gebruikt.

1. Vouw in het tabblad Verhaal de meetwaarde uit om het label ervan te zien.
2. Voer het nieuwe label in dat u voor uw meetwaarde wilt gebruiken.
3. Klik op Opslaan.