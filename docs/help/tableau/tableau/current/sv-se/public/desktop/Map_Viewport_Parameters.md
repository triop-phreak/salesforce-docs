---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d8c30d908acc80a017af3e232a60bc28b123947785472e1768eb37ee337754d
title: Parametrar för kartvisningsområde
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdaa2149b586d56953c25318579fc0295f04adc9ef974c9222cad73184816405
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Parametrar för kartvisningsområde

## Vad är ett kartvisningsområde?

Ett kartvisningsområde i Tableau är det område på kartan som för närvarande visas. Varje instans av en karta, oavsett om den finns på ett arbetsblad eller en instrumentpanel, har sitt eget visningsområde. Du kan tänka att ett visningsområde är som ett fönster som kan variera i storlek och form, så att du kan se olika delar av kartan. Du kan till exempel visa en karta som är inzoomad på en viss region eller så kan du visa den utzoomad för att visa mer av geografin. Det är samma karta, men det är olika områden som visas.

Kartvisningsområdet har zoomats in på en viss region.  
  
![Kartvisningsområdet har zoomats in på delstaten Washington.](/tableau/current/sv-se/public/desktop/sv-se/Img/Map_Viewport_zoomed_in.png)

Kartvisningsområdet har zoomats ut för att visa mer geografisk information.  
  
![Kartvisningsområdet har zoomats ut för att visa USA, Kanada och delar av Sydamerika.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_viewport_zoomed_out.png)

När du förstår och vet hur du använder dynamiska parametrar för kartvisningsområden kan du skapa mer engagerande och interaktiva kartvisualiseringar i Tableau.

## Varför ska du använda dynamiska parametrar för kartvisningsområden?

I Tableau kan du använda dynamiska parametrar för ett kartvisningsområde för att ställa in en parameter för spatiala data på den rektangel som utgör kartans visningsområde. Den här parametern uppdateras automatiskt vid varje zoomnings- och panoreringsåtgärd på kartan, inte bara när arbetsboken öppnas. Visningsområdet fungerar också när du använder kartsökningsfunktionen. Med den här funktionen kan du skapa mer interaktiva och responsiva kartvisualiseringar.

Här följer några sätt att använda dynamiska parametrar för kartvisningsområden:

**Filtrera punkter**: Använd [INTERSECTS-beräkningen](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_spatial.htm#intersects) för att filtrera punkter som korsar det aktuella kartvisningsområdet.

**Justera markeringsstorlekar**: Använd [AREA-beräkningen](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_spatial.htm#area) för att justera markeringsstorleken baserat på visningsområdets storlek.

**Skapa nya kartpolygoner**: Använd [spatiala operatorer](https://help.tableau.com/current/pro/desktop/sv-se/spatial_parameters.htm#spatial-operators) för att jämföra olika kartpolygoner och generera nya polygoner baserat på det aktuella visningsområdet.

**Visualisera parametern direkt**: Du kan visualisera parametern genom att använda den i en beräkning för att visa det aktuella visningsområdet.

**Synkronisera flera kartor**: Välj en karta som visningsområde och använd visningsområdet för att filtrera data från den andra kartan. Det säkerställer att den andra kartan uppdateras baserat på området som visas i den första kartan.

På den här bilden används en karta som visningsområdesparameter. Om du zoomar och panorerar på kartan över New Yorks tunnelbana sker ändringarna även samtidigt på kartan över New Yorks skolor.  
  
![Två kartor på en instrumentpanel. Den ena visar New Yorks skolor och den andra visar New Yorks tunnelbana. De är inzoomade på samma nivå och eftersom kartvisningsområdet har synkroniserat kartorna panorerar och zoomar även den andra kartan när du använder visningsområdesparametern på den ena.](/tableau/current/sv-se/public/desktop/sv-se/Img/Map_Viewport_Parameter_sync_maps.png)

## Hur skapar du en dynamisk parameter för ett kartvisningsområde?

1. Välj listrutan högst upp till höger i rutan Data och välj Skapa parameter.
2. Namnge parametern i dialogrutan Skapa parameter.
3. Ställ in datatypen på Spatial.
4. Ställ in de tillåtna värdena på Alla.
    
    Obs! Alternativet Lista är inte kompatibelt med dynamiska parametrar för kartvisningsområden.
5. Utöka menyn Kartvisningsområde under Dynamiskt värde och välj den karta som du vill använda som visningsområde.  
      
    ![Dialogrutan Skapa parameter med alternativet Datatyp inställt på Spatial och Tillåtna värden inställt på Alla. Menyn Dynamiskt värde har utökats för att visa kartvisningsområden.](/tableau/current/sv-se/public/desktop/sv-se/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Tips: Om du inte ser kartan som du vill använda går du till arbetsbladet för att initiera visningsområdet. Därefter kan du öppna parameterdialogrutan igen, så visas ditt kartvisningsområde i listan.

Undvik att ställa in parametervärdet genom en kontroll eller åtgärd. Parametervärdena ändras med varje zoomning och panorering på kartan. Alla värden som anges via kontroller eller åtgärder skrivs över med kartvisningsområdets värde.

Mer information om hur du skapar parametrar och visar en parameterkontroll i en visualisering finns i [Skapa parametrar](https://help.tableau.com/current/pro/desktop/sv-se/parameters_create.htm).

Mer information om spatiala parametrar och operatorer finns i [Spatiala parametrar och operatorer](https://help.tableau.com/current/pro/desktop/sv-se/spatial_parameters.htm).