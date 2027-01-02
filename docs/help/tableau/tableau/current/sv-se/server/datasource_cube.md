---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 665f11b2949337f3effe559d60c64340f3133fbcca2e681cbc4932bf718e3ffc
title: Kubdatakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/sv-se/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c65f989b9d6a146dd7b88a660a05f0cf8a6cbaee998922456b2ab040273e9578
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Kubdatakällor

Kuber (flerdimensionella datakällor) har vissa egenskaper som gör dem unika i Tableau.

Kubdatakällor har inte stöd för genomflödesanslutningar. Det innebär att när en kubdatakälla publiceras kan du inte skapa en anslutning från Tableau Server med hjälp av datakällan. Det betyder också att du inte kan skapa en arbetsbok med hjälp av datakällan i Tableau Server.

Genom att publicera en kubdatakälla i Tableau Server kan du lagra datakällan på servern. För att använda datakällan måste du dock ladda ner den till Tableau Desktop och använda den lokalt. För att ladda ner en publicerad datakälla behöver du:

- Behörigheten Ladda ner/spara som för datakällan. Mer information finns i [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm#permissioncapabilities).
- Rätt drivrutiner installerade och rätt portar öppna på den dator som kör Tableau Desktop.

Information om hur du använder kubdatakällor med Tableau Desktop finns i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).