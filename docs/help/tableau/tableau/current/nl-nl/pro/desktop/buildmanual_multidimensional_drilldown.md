---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 060bc539dde1338b0eaedf8bc0a8b24899fb2521d58c6748c314316140ea2491
title: Meer en minder details weergeven in een kubusdatabronhiërarchie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f0d61401390e28fc72e667aa4b8b3f88cdc6c49f928901a891f90a6c67b793f
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Meer en minder details weergeven in een kubusdatabronhiërarchie

**Opmerking**: het volgende is alleen van toepassing op bepaalde multidimensionale databronnen.

Multidimensionale (kubus)databronnen bevatten hiërarchieën. Een van de handigste manieren om door hiërarchieën te navigeren, is door meer of minder details weer te geven (in- of uitzoomen). Als u bijvoorbeeld de verkooptotalen voor verschillende jaren bekijkt, kunt u meer details weergeven (inzoomen) en de verkopen voor alle maanden van elk jaar weergeven. Als u de verkooptotalen voor alle maanden bekijkt, kunt u ook minder details weergeven (uitzoomen) en de verkopen voor elk jaar weergeven.

## Hiërarchieën in kubusdatabronnen

**Wanneer u verbonden bent met kubusdatabronnen, kunt u in Tableau geen hiërarchieën maken of aanpassen**. Er moeten hiërarchieën in de kubus worden gemaakt **voordat** u hiermee verbinding maakt in Tableau.

Hiërarchieën worden weergegeven met het volgende pictogram in het deelvenster Data: ![cube\_hierarchy1.png](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy1.png)

Hieronder ziet u een voorbeeld van een hiërarchie:

![Uitgebreide hiërarchie met productcategorieën, subcategorieën en productnamen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy2.1.png)

**Opmerking**: u kunt alleen meer of minder details weergeven in velden die deel uitmaken van een hiërarchie.

## Meer en minder details weergeven voor **alle** dimensieleden in een hiërarchie

U kunt als volgt meer of minder details weergeven voor alle dimensieleden in een hiërarchie:

- Klik in de container Kolommen of Rijen, of op de kaart Markeringen op het plusteken (+) van een veld om meer details weer te geven, of op het minteken (-) om minder details weer te geven.
    
    ![ Geef als volgt meer of minder details weer voor alle dimensieleden in een hiërarchie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy5.gif)

## Meer en minder details weergeven voor **afzonderlijke** dimensieleden in een hiërarchie

U kunt als volgt meer of minder details weergeven voor afzonderlijke dimensieleden in een hiërarchie:

- Klik met de rechtermuisknop op een tabelkop en selecteer Meer details weergeven of Minder details weergeven.
    
    ![Geef als volgt meer of minder details weer voor afzonderlijke dimensieleden in een hiërarchie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy6.gif)
    
    Dit wordt vaak niet-uniform inzoomen genoemd, omdat u alleen de beoogde leden weergeeft in plaats van alle leden van een bepaald niveau.
    
    Hieronder ziet u bijvoorbeeld het verschil tussen inzoomen voor alle dimensieleden en inzoomen voor afzonderlijke dimensieleden.
    
    **Afzonderlijk dimensielid: fietsen**
    
    ![Een tabel met de verkoopbedragen, gecategoriseerd per productcategorie en subcategorie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy3.png)
    
    **Alle dimensieleden**
    
    ![Een tabel met de verkoopbedragen, gecategoriseerd per productsubcategorie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cube_hierarchy4.png)

Eén reden om niet-uniform inzoomen te gebruiken, is als uw databron een onregelmatige hiërarchie (asymmetrische indeling) heeft. Misschien wilt u ook de onderliggende elementen voor alleen het betreffende lid weergeven.

**Opmerking**: wanneer u meer en minder details weergeeft, filtert u de data.