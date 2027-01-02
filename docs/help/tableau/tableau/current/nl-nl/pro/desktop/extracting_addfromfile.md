---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e923bd38c855214bd2a4ca7e0a937caaa07340adf8fdf2fd861112bb0861c366
title: Data toevoegen aan extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31044d2a74eec460afa69119321f8a9ff2f4f945dccbe18b5fa0f10deddfa5f7
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data toevoegen aan extracten

Er zijn twee manieren om nieuwe data aan een extract toe te voegen: vanuit een bestand of vanuit een databron. Om nieuwe data toe te voegen, moet u echter eerst verbinding maken met de data en een nieuwe databron maken. De kolommen in het bestand of de databron moeten overeenkomen met de kolommen in het extract.

## Data uit bestand toevoegen

U kunt nieuwe data toevoegen aan een extract uit een bestandsgebaseerde databron. Gebruik deze optie wanneer het bestandstype van het extract hetzelfde is als het bestandstype van de data die u wilt toevoegen. U kunt ook data toevoegen vanuit een extractbestand (.hyper). U kunt bijvoorbeeld tekstbestanden hebben die worden gegenereerd voor een taak die elke dag wordt uitgevoerd. Om de informatie van elke dag toe te voegen aan uw extract waarvan de oorspronkelijke databron ook een tekstbestand is, gebruikt u de opdracht Data uit bestand toevoegen.

1. Selecteer een databron in het menu Data en selecteer vervolgens **Extract** > Data uit bestand toevoegen.
2. Blader naar het bestand met de nieuwe data en selecteer deze.
    
    **Opmerking:** standaard wordt de bestandsindeling van de oorspronkelijke databron van het extract gebruikt. Om data uit een Tableau-dataextract toe te voegen, klikt u op de vervolgkeuzelijst Bestandsindeling en selecteert u vervolgens **Hyper-extracten (\*.hyper)**.
3. Klik op OK als u klaar bent.

## Data uit databron toevoegen

U kunt ook nieuwe data toevoegen aan een extract uit een andere databron die al is geopend in de werkmap. Gebruik deze optie wanneer de data uit de databron die u wilt toevoegen, overeenkomt met de extractdatabron voordat deze werd geëxtraheerd. U hebt bijvoorbeeld een extract gemaakt van een SQL Server-database met data van de afgelopen tien jaar. De onderhouden versie van die data wordt echter opgeslagen in een andere SQL Server-database. U kunt nieuwe data aan het extract toevoegen met behulp van de opdracht Data uit databron toevoegen.

**Opmerking:** Joins of aangepaste SQL moeten worden opgegeven in de databron voordat u data aan het extract toevoegt.

1. Selecteer een databron in het menu Data en selecteer vervolgens Extract > Data uit databron toevoegen.
2. Selecteer in het dialoogvenster de databron die u wilt toevoegen.
3. Klik op OK als u klaar bent.

Bij beide opties worden er nieuwe rijen aan het extract toegevoegd. Om een samenvatting te zien van het aantal rijen dat is toegevoegd, selecteert u een databron in het menu Data en vervolgens Extract > Geschiedenis.

**Opmerking:** Wanneer u dit extract vernieuwt, wordt de data vervangen door de data uit de oorspronkelijke data.