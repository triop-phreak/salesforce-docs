---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e240e8af02c27dc818e4781f22b4d44a98030dbe82a54ab020fa118c9047dc3
title: Kubdatakällor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d736e0abc20b2c0869e9398f59768df3f25109b9dcec177c7d2ecff0a95d4c5
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Kubdatakällor

Kuber (flerdimensionella datakällor) har vissa egenskaper som gör dem unika i Tableau.

Kubdatakällor har inte stöd för genomflödesanslutningar. Det innebär att när en kubdatakälla publiceras kan du inte skapa en anslutning från Tableau Server med hjälp av datakällan. Det betyder också att du inte kan skapa en arbetsbok med hjälp av datakällan i Tableau Server.

Genom att publicera en kubdatakälla i Tableau Server kan du lagra datakällan på servern. För att använda datakällan måste du dock ladda ner den till Tableau Desktop och använda den lokalt. För att ladda ner en publicerad datakälla behöver du:

- Behörigheten Ladda ner/spara som för datakällan. Mer information finns i [Behörigheter](https://help.tableau.com/v0.0/server-linux/sv-se/permissions.htm#permissioncapabilities).
- Rätt drivrutiner installerade och rätt portar öppna på den dator som kör Tableau Desktop.

Information om hur du använder kubdatakällor med Tableau Desktop finns i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).