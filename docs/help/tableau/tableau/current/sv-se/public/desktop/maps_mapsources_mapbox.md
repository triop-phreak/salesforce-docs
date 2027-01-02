---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6c17e7258725a57502f99c7daee94236296297e706415513d568095e448cea4
title: Använda Mapbox-kartor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d48930d61351fb99ce1a24b00595bb0d9aebadbf8eb55e78f73b89b8eaf0059
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda Mapbox-kartor

Om du har tillgång till Mapbox-kartor kan du lägga till dem i arbetsböcker eller använda dem för att skapa kartvyer i Tableau Desktop. En lista över tillgängliga landsspecifika data finns i [Kartdata som stöds](https://www.tableau.com/sv-se/mapdata).

När du publicerar en vy som använder Mapbox-kartor i Tableau Server, Tableau Cloud eller Tableau Public kan användarna se dina data och Mapbox-kartan även om de inte har något Mapbox-konto.

Från och med Tableau Desktop 2019.2 är Mapbox-formaten Gator, Utomhus och Satellit tillgängliga som standard i Tableau i rutan Kartlager. Mer information om kartformat och kartlager finns i [Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm).

## Lägga till en Mapbox-karta i en arbetsbok

I Tableau Desktop kan du lägga till en Mapbox-karta i en arbetsbok och använda den som en bakgrundskarta.

När du har lagt till en Mapbox-karta i en arbetsbok sparas kartan med arbetsboken och är tillgänglig för alla som du delar arbetsboken med. Du kan också spara en Mapbox-karta som en Tableau-kartkälla (.tms-fil) som du kan dela med andra så att de snabbt kan ansluta till den och använda den i sina egna arbetsböcker. Mer information finns i [Spara en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_export.htm). Så här lägger du till en Mapbox-karta:

1. Välj Karta > Bakgrundskartor > Lägg till Mapbox-karta i Tableau Desktop.
2. Lägg till följande i dialogrutan Lägg till Mapbox-karta:
    
    - Stilnamn: Ange ett namn för Mapbox-kartan. Du kan välja vilket namn du vill. Namnet visas på menyn Bakgrundskartor när du har lagt till kartan.
    - URL: Ange en stil-URL för den Mapbox-karta som du vill lägga till.
        
        Den här URL:en innehåller stil-ID:t för Mapbox-kartan, din åtkomsttoken och ditt användarnamn. Den kan se ut ungefär så här:
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![Dialogrutan Lägg till Mapbox.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_mapbox4.png)
    
    Mer information om komponenterna ovan finns i avsnitten [Åtkomsttoken](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes), [Kartor](https://docs.mapbox.com/api/maps/) och [Stilar](https://docs.mapbox.com/api/maps/styles/) i hjälpen för Mapbox-API:t.
3. När du är klar stänger du dialogrutan Lägg till Mapbox-karta genom att klicka på OK och klickar sedan på Stäng för att gå tillbaka till vyn.

## Skapa en kartvy med en Mapbox-karta

Du kan skapa en kartvy med en Mapbox-karta genom att välja Karta \> Bakgrundskartor och sedan välja den Mapbox-karta som du vill använda. Sedan skapar du kartvyn. Mer information finns i [Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm).

![Menyn Karta med Bakgrundskartor och Din Mapbox-karta valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_mapbox3.png)

När du skapar anpassade kartor i Mapbox Studio ser du till att kartorna använder Mercator-projektion. Tableau använder den här projektionen för att säkerställa att datapunkterna är korrekt justerade mot bakgrundskartan. Mer information om hur du justerar kartans projektion finns i

[Justera kartprojektion](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5) (på engelska) i dokumentationen på Mapbox-webbplatsen.

### Lägga till eller ta bort kartlager från vyn

När du lägger till en Mapbox Studio-karta i Tableau läggs även kartans alla lager till. Lagergrupper och enskilda lager i Mapbox Studio visas som separata lager i rutan Kartlager i Tableau, med lagerkonfigurationen som definierats i Mapbox Studio.

Om en lagergrupp i Mapbox Studio innehåller underlager som har inaktiverats, så inaktiveras samma underlager när kartan läggs till i Tableau och lagergruppen visas som ett enda lager i rutan Kartlager. Om lagergruppen inaktiveras i Tableau och sedan aktiveras, så aktiveras alla underlager i lagergruppen.

Kartlager är inte samma sak som datalager i Tableau. I Tableau är datalager fördefinierade sektioner med demografisk information på olika nivåer, t.ex. på läns- och kommunnivå. Datalager och Mapbox är oberoende av varandra i Tableau. Mer information om hur datalager fungerar finns i [Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm).

**Obs!** När du lägger till en anpassad karta från Mapbox Studio importeras data för alla lager i Tableau, även om lager är inaktiverade. Kartans prestanda kan påverkas om den innehåller många lager och underlager. Du kan förbättra prestandan genom att lägga till eller ta bort lager och underlager i Mapbox Studio innan du lägger till kartan i Tableau.

## Se även:

[Använda WMS-servrar (Web Map Service)](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_wms.htm)

[Spara en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_export.htm)

[Importera en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_import.htm)

[Välja bakgrundskartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm)

[Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm)