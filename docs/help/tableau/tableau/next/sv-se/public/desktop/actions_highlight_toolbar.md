---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f2c14626704cbf8172214013bc069104d9202c752296d95b594c50a03ddeed0
title: Knappen framhäva verktygsfält
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d948699a5e8b05245832cddb50a62b01057c6b92a2d301be8f2c493ec18bf712
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Knappen framhäva verktygsfält

Ett annat sätt att lägga till en framhävning är att använda framhävningsknappen på verktygsfältet. I likhet med framhävningen av förklaringen låter verktygsfältsknappen dig framhäva en samling relaterade markeringar i vyn och fungerar på samma sätt som tvåvägsframhävning gör. För att aktivera framhävning ska du välja de fält du vill använda för att framhävning på verktygsmenyn. Listrutan visar de aktiva fälten i vyn. Välj sedan en markering i vyn för att se relaterade data.

![Framhävningsmenyn som öppnas från verktygsfältet.](/tableau/next/sv-se/public/desktop/sv-se/Img/highlightaction10.png)

Till exempel visar vyn nedan Försäljning vs. Vinst per Region. Om du aktiverar framhävning för Sändningstyp, framhävs alla andra markeringar som skickades via den markeringens sändningstyp när en markering väljs. I det här exemplet kan du snabbt se alla produkter från hela USA som skickades via Andra klass.

![Framhävningsverktyget som används för att visa alla produkter i en visualisering som levereras via billigare frakt.](/tableau/next/sv-se/public/desktop/sv-se/Img/highlightaction11.png)

Verktygsmenyn låter dig även framhäva Alla fält eller Datum och tider. Alla fält tar hänsyn till alla fält i vyn när matchande register identifieras. Datum och tider tar hänsyn till alla fält i vyn med datum och tid.

När du använder knappen Framhäva verktygsfält i Tableau Desktop skapas en åtgärd i dialogrutan Åtgärder. Du kan modifiera åtgärden för att skapa mer avancerat framhävningsbeteende. Se [Skapa avancerade framhävningsåtgärder](https://help.tableau.com/v0.0/public/desktop/sv-se/actions_highlight_advanced.htm) för mer information om att redigera åtgärder.

Slutligen kan du använda verktygsknappen för att inaktivera framhävning över hela arbetsboken eller bara för det aktiva bladet. Dessa alternativ inaktiverar framhävning endast för förklaringar. De stänger inte av möjligheten att manuellt framhäva markeringar eller använda framhävningskontrollen.

När du stänger av framhävningar med verktygsknappen döljs framhävningsikonen i förklaringen och menyalternativet Framhäv valda objekt är gråtonat på snabbmenyn för förklaringen.

![Ett alternativ för att inaktivera framhävning från verktygsfältet.](/tableau/next/sv-se/public/desktop/sv-se/Img/highlightaction12.png)