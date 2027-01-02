---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 413b8b3f96c7fe7a5afc570653776a46dde6fe2262b95764c0c7100f7671bdd9
title: Framhävning av förklaring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1326f13f5817d83c1f932d47e21d19f021ef0c67dfc26c1a214bede37586ee80
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Framhävning av förklaring

Du kan använda framhävning av förklaring för att rikta användarnas uppmärksamhet mot specifika markeringar i en vy. När framhävning av förklaring är aktiverad framhävs markeringar som är associerade med förklaringen och andra markeringar tonas ned.

Du kan aktivera antingen envägs-![En framhävningsikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/oneway_highlight_icon.png) eller tvåvägs-![Ikonen för tvåvägsframhävning, som föreställer en penna med en linje ritad under den.](/tableau/current/sv-se/public/desktop/sv-se/Img/twoway_highlight_icon.png) för att framhäva markeringar i vyn. Ikonen längst upp i förklaringen anger vilket läge du använder.

- Med envägsframhävning kan du framhäva markeringar som använder värden i förklaringen.
- Med tvåvägsframhävning kan du framhäva markeringar som använder antingen förklaringen eller vyn. Detta är standardvalet. När du framhäver markeringar i vyn framhävs även motsvarande medlem i förklaringen.

Du kan även inaktivera framhävning för arbetsboken eller bladet från verktygsfältet. Med den här åtgärden döljer du framhävningsikonen i förklaringen. Mer information om framhävningsalternativet finns i [Knappen framhäva verktygsfält](https://help.tableau.com/current/public/desktop/sv-se/actions_highlight_toolbar.htm).

I det här exemplet visas i nedanstående vyer förhållandet mellan orderkvantitet och vinst för flera produkter. I vyn till vänster används standardfunktionen för färgförklaringen, där alla markeringar har en färg som motsvarar leveransläget. I vyn till höger används framhävning av förklaring för att markera de produkter som har levererats via billigare frakt.

<table><tbody><tr><td style="text-align: left;"><b>Normal färgförklaring</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Framhävning av färgförklaring aktiverad</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legend_highlight3.png" alt="En standardfärgförklaring i en visualisering där alla markeringar är färgade baserat på deras sändningstyp."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legend_highlight4.png" alt="En visualisering med färgförklaring aktiverad, där produkter som levereras via billigare frakt framhävs."></td></tr></tbody></table>

Du kan enkelt växla mellan framhävning av förklaring och normalt läge genom förklaringskortmenyn. Om du tycker om hur en vy har framhävts kan du, för färgförklaringar, tilldela framhävningsfärgerna till färgpaletten. De gamla färgerna ersätts då med framhävningsfärger.

## Aktivera framhävning av förklaring

1. Klicka på knappen Framhäv ![En framhävningsikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_highlight.png) överst i förklaringen.
    
    Om du använder Tableau Desktop kan du även aktivera framhävning av förklaring genom att välja Framhäv valda objekt på förklaringskortmenyn.
    
    I det här exemplet visas framhävning med färgförklaringen. Framhävning av färgförklaring är aktiverad som standard.
    
    ![En ikon för framhävningsverktyget i en färgförklaring.](/tableau/current/sv-se/public/desktop/sv-se/Img/highlight8.png)
2. Välj ett objekt i färgförklaringen.
    
    När framhävning av förklaring har aktiverats kan du snabbt fokusera på specifika data i vyn genom att välja olika objekt i färgförklaringen. När du aktiverar framhävning av förklaring skapas en framhävningsåtgärd som du kan ändra i dialogrutan ”Åtgärder”.

## Inaktivera framhävning av förklaring

Klicka på knappen Framhäv ![En framhävningsikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_highlight.png) överst i förklaringen. Då ändras framhävningen till envägsframhävning och du kan använda förklaringen till att framhäva motsvarande markeringar i vyn.

### Framhävning av förklaring i Tableau Desktop

Om du använder Tableau Desktop kan du även inaktivera framhävning av förklaring genom att välja Framhäv valda objekt på förklaringskortmenyn. När du inaktiverar framhävning av förklaring tas åtgärden bort från dialogrutan ”Åtgärder”.

Om du tycker om hur vyn framhävs och vill hålla en specifik medlem framhävd även när du inaktiverar framhävning av förklaring, kan du tilldela framhävningsfärgerna till den befintliga färgpaletten. Den ursprungliga färgförklaringen kastas och framhävningsfärgerna blir den nya färgpaletten för förklaringen.

Om du vill tilldela framhävningsfärgerna till färgpaletten väljer du Tilldela framhävningsfärger till paletten på färgförklaringskortmenyn.

![En snabbmeny med alternativet att tilldela framhävningsfärger till paletten.](/tableau/current/sv-se/public/desktop/sv-se/Img/highlight6.png)