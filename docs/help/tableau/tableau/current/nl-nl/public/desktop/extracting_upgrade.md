---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3741839a2412d7ad96807beb76de04ca1fc663dd92d5b8acd5dbae0052498ce
title: Over extractupgrades van .tde naar .hyper
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6131cd7192d237f745b02d5081bcece974552948097918802bda06e20a5ae857
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extracten upgraden naar .hyper-indeling

In Tableau versie 2018 hebben we de oude `.tde`\-indeling voor Tableau-extracten vervangen door de `.hyper`\-indeling.De `.hyper`\-indeling is sinds 2018 de standaardindeling die Tableau gebruikt om extracten te maken, en de grote meerderheid van de extracten zijn nu `.hyper`\-bestanden.Begin 2023 heeft Tableau de ondersteuning voor de `.tde`\-indeling op Tableau Cloud en Tableau Public stopgezet.Zie dit [Tableau Community-bericht](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL) voor meer informatie over deze stopzetting.

## Ondersteuning voor .tde-bestanden gestopt

Vanaf 2023 is de `.tde`\-indeling voor Tableau-extracten verouderd.Deze indeling is in 2018 vervangen door de `.hyper`\-indeling, maar bleef geldig voor geüploade bestanden tot maart 2023.

- Deze wijziging is voor Tableau Cloud en Tableau Public doorgevoerd vanaf maart 2023.
- Vanaf versie 2023.1.0 van Tableau Server is het uploaden van de `.tde`\-bestandsindeling uitgeschakeld.
- Versie 2024.2 is de laatste versie van Tableau Desktop die .tde-gebaseerde werkmappen, databronnen of bladwijzers ondersteunt.Versies 2024.3 en hoger ondersteunen alleen het .hyper-formaat.

## Handmatig uw .tde-extract upgraden met Tableau Desktop

Als u extracten lokaal beheert, kunt u uw `.tde`\-extract upgraden naar een `.hyper`\-extract met behulp van Tableau Desktop.

**Opmerking:** Deze functionaliteit is alleen beschikbaar in Tableau Desktop\-versie 2024.2 en ouder.

1. Open een werkmap in Tableau Desktop die gebruikmaakt van een `.tde`\-extract.
2. Selecteer een extractdatabron in het menu Data en selecteer Extract \> Upgraden.
3. Selecteer Bestand \> Opslaan. De werkmap wordt opgeslagen en de extract-upgrade wordt voltooid.