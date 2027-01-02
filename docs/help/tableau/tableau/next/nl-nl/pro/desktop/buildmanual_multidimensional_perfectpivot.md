---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7569190d7d6e8cc2476c0e95fce55333c9ca43f59c5f74857ba2a6b5c1198ebd
title: Perfect draaien
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2574f989ae826f362aa3c8b03375cdb7a10b7730da354a5691dadd24213e309
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Perfect draaien

**Opmerking**: het volgende is alleen van toepassing op bepaalde multidimensionale databronnen.

In Tableau verwijst perfect draaien naar het werken met hiërarchieën op de volgende manieren:

- Het gebruik van verschillende detailniveaus, waaronder het overslaan van niveaus (bijvoorbeeld land en stad, maar niet provincie).
- Het gelijktijdig gebruik van verschillende detailniveaus in verschillende werkbladcontainers (bijvoorbeeld Productfamilie in de container Kolommen en Productafdeling op Kleur).
- Het gebruik van verschillende detailniveaus in de verkeerde volgorde (bijvoorbeeld Kwartaal vóór Jaar).

In de volgende weergave is de hiërarchie Markt bijvoorbeeld opgesplitst om het niveau Staat als rijen en het niveau Regio als kleur weer te geven.

![Een grafiek die de winst per staat en product weergeeft, gesegmenteerd per markt.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/pivot1.png)