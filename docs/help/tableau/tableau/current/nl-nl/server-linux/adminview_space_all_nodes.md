---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4c8d723bfe7a77525efaf8080f4e1b6d658fdd7d0116db1dba911a9b2eb7eb9
title: Schijfruimte op server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 471d305da12e9eee17d8c7d832b409ef458d02945ab4b471c97f860dd0d9a228
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Schijfruimte op server

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders. Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**. Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

Gebruik de weergave Schijfruimte op server om te zien hoeveel schijfruimte er in gebruik is op de computer of computers waarop Tableau Server draait, waarbij schijfruimte alleen verwijst naar de partitie waarop Tableau Server is geïnstalleerd. U kunt deze weergave ook gebruiken om plotselinge veranderingen in het schijfruimtegebruik te identificeren.

In deze weergave wordt het schijfruimtegebruik aangeduid als een decimale GB-waarde. Als het besturingssysteem van uw Tableau Server-computers de waarde aanduidt in binaire GB, kunnen de hoeveelheden verschillen.

Bij een gedistribueerde installatie geeft de weergave informatie weer over elke computer in de cluster.

![In het staafdiagram wordt het meest recente schijfruimtegebruik weergegeven, terwijl in het lijndiagram het vrije schijfruimtegebruik in gigabytes in de afgelopen maand voor vijf verschillende servers wordt weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_space_all_nodes.png)

De weergave Schijfruimte op server bevat twee diagrammen:

- **Wat is het meest recente schijfruimtegebruik?** Dit diagram toont het schijfruimtegebruik van de afgelopen 30 dagen, zowel in gigabytes als in percentage. Schijfruimte verwijst alleen naar de partitie waarop Tableau Server is geïnstalleerd.
- **Hoe heeft de vrije schijfruimte zich de afgelopen maand ontwikkeld?** Dit diagram toont de veranderingen in het schijfruimtegebruik gedurende de afgelopen maand. Plaats uw muisaanwijzer op een lijn om de exacte hoeveelheid vrije schijfruimte voor een bepaald tijdstip te bekijken.

Als Tableau Server weinig schijfruimte heeft, kunt u bestanden verwijderen om ruimte vrij te maken.

**Tip:** u kunt van Tableau Server een melding krijgen als de vrije schijfruimte onder een door u opgegeven drempelwaarde komt. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server-linux/nl-nl/email.htm) voor meer informatie.