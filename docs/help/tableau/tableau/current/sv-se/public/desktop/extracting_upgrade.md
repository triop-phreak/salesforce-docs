---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2906087d002e58cca3fa0ac99fe1388ddb703a093feada82f1c9960d98c1072b
title: Om extraktuppgraderingar från .tde till .hyper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bf8b53cc0c6ade18e310afc2b79ac2d0b6ca342a2d8f133fb3d3d7d8ec24e54
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Hoppa till huvudinnehåll](#main-content)

# Extraktuppgradering till .hyper-format

I Tableau-version 2018 introducerade vi formatet `.hyper` för Tableau-extrakt för att ersätta det gamla formatet `.tde`.Tableau har använt formatet `.hyper` som standardformat för att skapa extrakt sedan 2018 och majoriteten av extrakten är nu `.hyper`\-filer.I början av 2023 utgick stödet för `.tde`\-formatet på Tableau Cloud och Tableau Public.Mer information om denna utfasning finns i det här [Tableau Community-inlägget](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Stöd för .tde-filer upphör

Från och med 2023 har formatet `.tde` för Tableau-extrakt varit inaktuellt.Det här formatet ersattes av formatet `.hyper` under 2018 men fortsatte att vara giltigt för uppladdade filer till mars 2023.

- Den här förändringen ägde rum i mars 2023 för Tableau Cloud och Tableau Public.
- Från och med version 2023.1.0 av Tableau Server är uppladdningen av filer med formatet `.tde` inaktiverad.
- 2024.2 är den senaste versionen av Tableau Desktop som stöder alla .tde-baserade arbetsböcker, datakällor eller bokmärken.Version 2024.3 och senare stöder endast .hyper-format.

## Uppgradera ett .tde-extrakt manuellt med Tableau Desktop

Om du hanterar extrakt lokalt kan du uppgradera `.tde`\-extraktet manuellt till ett `.hyper`\-extrakt med Tableau Desktop.

**Obs!** Den här funktionen är endast tillgänglig i Tableau Desktop\-version 2024.2 och äldre.

1. I Tableau Desktop öppnar du en arbetsbok som använder ett `.tde`\-extrakt.
2. Välj extraktdatakällan på menyn Data och sedan Extrakt > Uppgradera.
3. Välj Fil > Spara för att spara arbetsboken och slutföra extraktuppgraderingen.