---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a7a66b5acc5210f9eeb22b793b0d93a50d87992b3efba91c3e43dfaac0497ce
title: Kubdatakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b59424e6c8feedc27409b2899aeb73905b1ce4eba98ffe0b68c21d253b8eff4
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Kubdatakällor

Kuber (flerdimensionella datakällor) har vissa egenskaper som gör dem unika i Tableau.

Kubdatakällor har inte stöd för genomflödesanslutningar. Det innebär att när en kubdatakälla publiceras kan du inte skapa en anslutning från Tableau Server med hjälp av datakällan. Det betyder också att du inte kan skapa en arbetsbok med hjälp av datakällan i Tableau Server.

Genom att publicera en kubdatakälla i Tableau Server kan du lagra datakällan på servern. För att använda datakällan måste du dock ladda ner den till Tableau Desktop och använda den lokalt. För att ladda ner en publicerad datakälla behöver du:

- Behörigheten Ladda ner/spara som för datakällan. Mer information finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#permissioncapabilities).
- Rätt drivrutiner installerade och rätt portar öppna på den dator som kör Tableau Desktop.

Information om hur du använder kubdatakällor med Tableau Desktop finns i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).