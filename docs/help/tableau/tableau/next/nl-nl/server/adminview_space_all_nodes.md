---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0be18ea5d1b9a5157fe11bd5b7b206759fa609a02cdfbd05189a8512983b9f55
title: Schijfruimte op server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ef67535c62dfb7318129cf4d169e0d0e7f4de91bc4861db7fad9d658c47217f
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Schijfruimte op server

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders. Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**. Zie [Beheerweergaven](https://help.tableau.com/v0.0/server/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

Gebruik de weergave Schijfruimte op server om te zien hoeveel schijfruimte er in gebruik is op de computer of computers waarop Tableau Server draait, waarbij schijfruimte alleen verwijst naar de partitie waarop Tableau Server is geïnstalleerd. U kunt deze weergave ook gebruiken om plotselinge veranderingen in het schijfruimtegebruik te identificeren.

In deze weergave wordt het schijfruimtegebruik aangeduid als een decimale GB-waarde. Als het besturingssysteem van uw Tableau Server-computers de waarde aanduidt in binaire GB, kunnen de hoeveelheden verschillen.

Bij een gedistribueerde installatie geeft de weergave informatie weer over elke computer in de cluster.

![In het staafdiagram wordt het meest recente schijfruimtegebruik weergegeven, terwijl in het lijndiagram het vrije schijfruimtegebruik in gigabytes in de afgelopen maand voor vijf verschillende servers wordt weergegeven.](/tableau/next/nl-nl/server/nl-nl/Img/adminview_space_all_nodes.png)

De weergave Schijfruimte op server bevat twee diagrammen:

- **Wat is het meest recente schijfruimtegebruik?** Dit diagram toont het schijfruimtegebruik van de afgelopen 30 dagen, zowel in gigabytes als in percentage. Schijfruimte verwijst alleen naar de partitie waarop Tableau Server is geïnstalleerd.
- **Hoe heeft de vrije schijfruimte zich de afgelopen maand ontwikkeld?** Dit diagram toont de veranderingen in het schijfruimtegebruik gedurende de afgelopen maand. Plaats uw muisaanwijzer op een lijn om de exacte hoeveelheid vrije schijfruimte voor een bepaald tijdstip te bekijken.

Als Tableau Server weinig schijfruimte heeft, kunt u bestanden verwijderen om ruimte vrij te maken.

Zie [Problemen met schijfruimtegebruik op Tableau Server-knooppunten oplossen](https://help.tableau.com/v0.0/server/nl-nl/trouble_disk_space.htm) voor meer informatie.

**Tip:** u kunt van Tableau Server een melding krijgen als de vrije schijfruimte onder een door u opgegeven drempelwaarde komt. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/v0.0/server/nl-nl/email.htm) voor meer informatie.