---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb390a25f7c2734f8f926137bb1683f1512cbb991a4942e8828d9ed5dbb76b49
title: Perfect draaien
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcbe0357cfb6c74aacdd2d92af523dea479e542b4a38b1d4c6c2afef4bce22c7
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

![Een grafiek die de winst per staat en product weergeeft, gesegmenteerd per markt.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pivot1.png)