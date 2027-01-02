---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f59378ac8fea45d466ddb3eaa1901db1cbecc9524934d4134f182e5fd0803015
title: "Instellingen voor Tableau-dataverhalen configureren: Weergave"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/data_stories_display.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7feeff22a5f957bcf0efb2ed6001cefc27f9435008aa4262eb815376e75f25d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Weergave

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt configureren hoe de tekst in uw Tableau-dataverhaal wordt weergegeven, zoals de kleur en grootte van het lettertype. U kunt ook kiezen of uw verhaal lijsten met opsommingstekens of alinea's gebruikt.

## De weergave voor uw verhaal configureren

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/server-linux/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Weergeven in het dialoogvenster Dataverhaal.
4. Kies of u de verhaalstructuur wilt instellen op Opsommingstekens of Alinea's.
5. Kies uw Tekengrootte.
6. Kies kleuren om goede en slechte wijzigingen weer te geven (beschikbaar voor continue verhalen).
7. Kies of u Dynamische volgorde wilt gebruiken.
8. Kies of u een Gecondenseerde weergave wilt gebruiken.
9. Klik op Opslaan.

## Begrijpen wanneer u de weergave-instellingen voor verhalen moet gebruiken

Om kleur te gebruiken, moet uw verhaal continu zijn. Wanneer u kleur gebruikt, kunt u kleuren uit het palet kiezen om goede en slechte wijzigingen weer te geven. Om ervoor te zorgen dat uw verhaal weet of een wijziging goed of slecht is, moet u een betekenis toekennen aan grotere waarden in het tabblad Kenmerken. Zie [Instellingen voor Tableau-dataverhalen configureren: Kenmerken](https://help.tableau.com/current/server-linux/nl-nl/data_stories_characteristics.htm) voor meer informatie. Nadat u uw weergave hebt geconfigureerd, worden de stijlen en kleuren in uw verhaal toegepast op basis van de drempelwaarden voor trendlijn- of segmentanalyses.

Als u Dynamische volgorde inschakelt, worden de inzichten voor meetwaarden in een verhaal dynamisch geordend van de beste naar de slechtste gemiddelde waarde. Als u al een volgorde hebt die u wilt behouden, schakelt u Dynamische volgorde uit.

Als u Gecondenseerde weergave inschakelt, dan wordt er extra ruimte uit uw verhaal verwijderd. Dit is handig als u niet veel extra ruimte in uw dashboard hebt of als u meerdere Dataverhaal-objecten in een dashboard hebt.