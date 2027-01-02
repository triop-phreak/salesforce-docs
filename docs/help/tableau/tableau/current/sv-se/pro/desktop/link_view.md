---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd33dfc29cdecdf7d04b17dd7bc34803aaf9f20b0e771874b2ab53352492f473
title: Länk till en PNG, PDF eller CSV för en vy
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d134fff4e34460db15e0d59bd9070379845a77b545e9e7f394473090800ad2ba
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Länk till en PNG, PDF eller CSV för en vy

**Obs!** Om du vill hämta dessa format i stället för att länka till dem hittar du information om detta i [Ladda ner vyer och arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/export.htm). Om du använder Tableau Desktop finns information i [Exportera vyer](https://help.tableau.com/current/pro/desktop/sv-se/save_export_image.htm) och [Exportera data](https://help.tableau.com/current/pro/desktop/sv-se/save_export_data.htm).

Om du arbetar med en webbplats eller ett program som inte stöder [inbäddade, interaktiva Tableau-vyer](https://help.tableau.com/current/pro/desktop/sv-se/embed.htm) kan du länka till PNG- eller PDF-versioner av dessa.

Om du är bekant med skript kan du också använda länkar för att automatiskt konvertera flera vyer till PNG-, PDF- eller till och med CSV-vyer. Filerna kan delas med personer som saknar Tableau Cloud- eller Tableau Server-konton. De kan även ingå i presentationer eller arkiveras för framtida bruk.

När du länkar till något av dessa format laddar de alltid de senaste data som är tillgängliga på servern. Men tänk på att CSV-filer från instrumentpaneler endast länkar till ett blad – det vars namn kommer först i alfabetisk ordning.

1. Med hjälp av en Tableau-innehållsägare eller platsadministratör kan du se till att din målgrupp har [behörighet att komma åt innehållet](https://help.tableau.com/current/online/sv-se/permissions.htm). (Om du använder ett skript för att bearbeta flera filer behöver endast du åtkomst.)
    - För länkar till PNG- och PDF-filer behöver användarna behörigheten Hämta bild/PDF.
    - För länkar till CSV-filer behöver användarna behörigheten Ladda ner sammanfattningsdata.
2. Ersätt slutet på webbläsarens URL med rätt filtillägg.
    
    Ändra exempelvis `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` till `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Om du vill filtrera en vy lägger du till ett frågetecken efter filtillägget, följt av [URL-parametrar](https://help.tableau.com/current/pro/desktop/sv-se/embed_structure.htm#Adding) som återspeglar vyns datastruktur.
    
    Ändra exempelvis `http://<servername>/#/views/<workbook>/sheet.png` till `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`