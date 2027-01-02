---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a152f068a9c4d624c7f5666caf6082452c36c8df2b91902cb2b95af23dd23d99
title: Kompatibilitet för Tableau-versioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad11bd9d8ac24aeb2d939623f3bd4e782b93577fca0c59342b304829637cfba9
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Kompatibilitet för Tableau-versioner

I den här artikeln beskrivs de olika versionsnummerformaten och hur du hittar ditt versionsnummer. Se [Hitta och lösa kompatibilitetsproblem](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_compatibility.htm) för mer information.

## Versionsnummerformat

En _versionsuppgradering_ syftar på när Tableau ger ut nya funktioner och uppdaterar en produkts utseende och stil. En _underhållsuppgradering_ ser till att produkten innehåller säkerhets- och buggkorrigeringar.

Från och med 2022.3 följer versionsnumren för Tableau Desktop, Tableau Server och Tableau Prep Builder samma sekvens.

I tidigare versioner följde versionsnumren inte samma sekvens. Exempel:

|   | Exempel på versionsuppgradering | Exempel på första underhållsversion |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop och Server | 2022.1 | 2022.1.1 |

Versioner innehåller ofta ett antal nya funktioner och uppdateringar. Om du försöker publicera en uppdaterad arbetsbok eller ett uppdaterat flöde till en tidigare version av Tableau Server, där dessa funktioner saknas, blir arbetsboken eller flödet inkompatibelt.

Kompatibilitetsproblem förekommer inte med _underhållsversioner_ (eller dot), t.ex. mellan Tableau Desktop version 2022.2.1 och Tableau Desktop 2022.2.2 eller Tableau Desktop 2022.1.4 och Tableau Server version 2022.1.7.

Med ett undantag. Ibland kan en underhållsversion implementera stöd för nya anslutningar. Detta kan orsaka kompatibilitetsproblem mellan Tableau Desktop och Tableau Server om Tableau Desktop, men inte Tableau Server, har uppgraderats.

## Hitta versionen

Du hittar den installerade större och mindre versionen av din Tableau-produkt genom att kontrollera versionsnumret från användargränssnittet.

### Tableau Prep Builder

Du hittar produktversionen genom att öppna Tableau Prep Builder och sedan göra något av följande i menyn högst upp:

- **Windows**: I menyn högst upp klickar du på Hjälp > Om Tableau Prep Builder eller på Om Tableau Prep.
- **Mac**: I menyn högst upp klickar du på Tableau Prep Builder > Om Tableau Prep Builder eller på Tableau Prep > Om Tableau Prep.

### Tableau Prep Conductor

Tableau Prep Conductor introducerades som en del av Data Management i Tableau Server version 2019.1. För att schemalägga flöden till att köras på Tableau Server måste du använda version 2019.1 eller senare av Tableau Server och Tableau Prep Conductor måste vara aktiverat.

### Tableau Desktop

Du kan kontrollera vilken version av produkten du använder genom att göra följande när Tableau Desktop är öppet:

**Windows**

Välj Hjälp > Om Tableau på den översta menyn.

**Mac**

Välj Tableau > Om Tableau på den översta menyn.

### Tableau Server

Öppna Tableau Server i webbläsaren för att se vilken version av Tableau Server du använder. I menyn högst upp klickar du på informationsikonen ![Ett frågetecken inuti en cirkel.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_info_icon_server.png) längst upp till höger och väljer Om Tableau Server. En dialogruta öppnas, som talar om för dig vilken version av Tableau Server du använder.

### Tableau Cloud

För att se vilken version av Tableau Cloud du använder öppnar du Tableau Cloud i din webbläsare. I menyn högst upp klickar du på informationsikonen längst upp till höger och väljer Om Tableau Cloud. En dialogruta öppnas och talar om för dig vilken version av Tableau Cloud du använder.

Tableau Prep Conductor introducerades som en del av Data Management i Tableau Cloud version 2019.3. För att schemalägga flöden till att köras på Tableau Cloud måste du använda Tableau Cloud version 2019.3 eller senare och Tableau Prep Conductor måste vara aktiverat.

## Andra artiklar i det här avsnittet