---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f5563dd8e5a81c247fbdd01eddc1bd348e921c9b027ddca6686c7e95b0a74b7
title: Skapa kartor som visar förhållanden eller aggregerade data i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e78aeccdd0523e26d02ea84f65a63015ba7ab808404beb7683ac3a304dbe86bc
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor som visar förhållanden eller aggregerade data i Tableau

Du kan skapa kartor i Tableau Desktop som visar förhållanden eller aggregerade data, som liknar exemplet nedan. Dessa typer av kartor kallas koropletkartor eller ifyllda kartor.

Koropletkartor är bäst för att visa förhållanden eller aggregerade data för polygoner. Dessa polygoner kan vara kommuner, regioner, län eller vilket område eller vilken region som helst som kan geokodas i Tableau. Det kan även vara anpassade områden som skapats i Tableau. Mer information finns i [Skapa territorier på en karta](https://help.tableau.com/current/pro/desktop/sv-se/maps_custom_territories.htm).

![koropletkarta](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps1.png)

Obs! När du använder aggregerade data, var försiktig när du använder antal. Antal är ofta relaterade till storlek eller befolkning för regioner. Till exempel kommer du sannolikt att ha ett större antal för försäljningar i regioner med ett större antal personer.

Detta ämne visar hur man skapar en koropletkarta med hjälp av ett exempel. Studera exemplet i det här avsnittet om du vill veta hur du ska konfigurera din datakälla och skapa vyn för en koropletkarta.

## Din datakälla

För att skapa en koropletkarta bör datakällan innehålla följande typer av information:

- Kvantitativa eller kvalitativa värden.
- Platsnamn (om de känns igen av Tableau) eller anpassade polygoner. Mer information finns i [Skapa Tableau-kartor från filer från spatialfiler](https://help.tableau.com/current/pro/desktop/sv-se/maps_shapefiles.htm).

Följande tabell är ett utdrag av datakällan countyObesity + (Obesity\_State\_County), som ingår i [Skapa koropletkartor i Tableau-exempelarbetsbok](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) på Tableau Public. Den innehåller kolumner för län, kommun och andel med fetma – 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Län</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kommun</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Andel med fetma – 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autauga County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30,9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Baldwin County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26,7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Barbour County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bibb County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Blount County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bullock County</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44,5000</td></tr></tbody></table>

## Grundläggande kartbyggstenar:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerligt mätvärde, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud</i> (kontinuerligt mätvärde, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Detalj</b>:</td><td>En eller flera <i>geografiska enheter</i> (dimensioner med tilldelade geografiska roller)</td></tr><tr><td><b>Färg</b>:</td><td><i>Mätvärde</i> eller <i>dimension</i></td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Automatisk</i> eller <i>karta</i></td></tr></tbody></table>

## Skapa kartvyn

För att följa med i detta exempel, ladda ner [Skapa koropletkartor i Tableau-exempelarbetsbok](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) från Tableau Public och öppna den i Tableau Desktop.

1. Öppna ett nytt arbetsblad.
2. Dubbelklicka på **Län** i rutan **Data** under mappen Län, Kommun.
    
    Län läggs till i Detalj på kortet Markeringar och Longitud och Latitud läggs till i hyllorna Kolumner och Rader. En kartvy skapas med en datapunkt för varje län i din datakälla.
3. I kartvyn väljer du datapunkterna **Alaska** och **Hawaii** och klickar sedan på Uteslut på det verktygstips som visas.  
      
    ![En närbild av en datapunkt för delstaten Alaska på en koropletkarta över USA, med alternativen Behåll endast och Uteslut.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps2.png)
4. På kortet Markeringar klickar du på plusikonen i fältet **Län** för att gå nedåt till detaljnivån för Kommun.
    
    Det finns nu en datapunkt för varje kommun i din datakälla.
5. Från rutan Data, under mappen countyObesity$, drar du **Andel-2012** till Färg på kortet Markeringar.
    
    Kartvyn ändras till markeringstypen ifylld karta och polygonerna färgas gröna. Observera att standardaggregeringen för mätvärdet Andel-2012 är SUMMERAD som standard.  
      
    ![En koropletkarta över USA med amerikanska counties skuggade utifrån procentandel av summavärdet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps3.png)
6. Högerklicka på fältet **Andel-2012** på kortet Markeringar och välj Attribut.
    
    Eftersom alla data i detta fält redan visas som en procentsats är det inte meningsfullt att aggregera dem som en summa.
7. Klicka på Färg på kortet Markeringar och välj Redigera färger.  
      
    ![Kortet Markeringar med inställningar för färg, storlek, etikett och effekter för markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps4.png)
8. Klicka på listrutan Färg och välj Orange i dialogrutan Redigera färger. Klicka sedan på OK.
9. Klicka på Färg på kortet Markeringar och klicka sedan på listrutan **Kant**, under Effekter, och välj Ingen.  
      
    ![Kortet Markeringar med alternativ för kantfärg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps5.png)

Nu är koropletkartan klar. Det finns en andel med fetma för varje polygon (kommun) i kartvyn.  
![En koropletkarta över USA med amerikanska counties skuggade utifrån procentandel av attributvärdet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps6.png)

### Lägga till ytterligare spatial kontext

Du kan lägga till ytterligare spatial kontext, som länsgränser, genom att lägga till ytterligare ett lager på kartan.

1. Från rutan Data drar du Län till arbetsbladet och släpper det på Lägg till ett markeringslager.  
      
    ![Dimensionen Delstat som släpps på Lägg till ett markeringslager.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_choropleth_layer.png)  
    Nu kan du se två lager på kortet Markeringar: Län och Land.
2. Från lagret Län på kortet Markeringar ställer du in markeringstypen på Karta.
3. Klicka på Färg och dra sedan opacitetsprocenten från 80 % till 0 %.  
      
    ![En koropletkarta över USA.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_choropleth_layer_color.png)

Din karta uppdateras för att visa länsgränser över dina länsdata för ytterligare kontext.

### Anmärkning om färgfördelning

Fördelningen du anger för färgen på polygonerna påverkar i hög grad hur människor tolkar dina data. Kartan som du skapat i avsnittet [Skapa kartvyn](#Build) använde Tableaus standardfärgfördelning. Färgen var jämnt fördelad över alla värden. Kartvyn såg ut så här:  
  
![En koropletkarta över USA.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps8.png)  

Men om du väljer att fördela värdena över fem färger (graderad färg i Tableau), kan kartvyn se ut så här:  
  
![En koropletkarta över USA.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps8.png)  

Du kanske vill se kvartiler. Om du använder percentiler i dina data och sedan använder graderade färger i fyra steg kommer varje steg att ha 25 % av dina data och kan se ut så här:  
  
![En koropletkarta över USA.](/tableau/current/sv-se/pro/desktop/sv-se/Img/choropleth_maps9.png)  

Lägg märke till hur de höga fetmanivåerna i söder syns tydligare när du använder kvartiler?

Vilken färgfördelning du väljer beror på vilken information du försöker visa.

Om du till exempel vill visa att andelen med fetma är högre i söder, kan du välja exemplet med kvartiler. Om du å andra sidan vill visa att andelen med fetma är hög i USA rent allmänt, kan du välja det första exemplet, som fördelade färgen jämnt. Ingen av kartorna är rätt eller fel. De säger bara olika saker.

### Anmärkning om detaljnivån

Den detaljnivå du anger i en koropletkarta bestämmer vilka mönster som blir synliga i dina data. Om du vill se ett förenklat mönster kan du överväga att aggregera upp till en högre detaljnivå. Om du vill fördjupa dig för att hitta mindre trender kan du överväga att aggregera ned till en lägre detaljnivå.

Kartvyn som skapats i avsnittet [Skapa kartvyn](#Build) aggregerades till detaljnivån Kommun. Detaljnivån Kommun var den lägsta detaljnivån i datakällan. Om det är lämpligt för din datauppsättning kan du aggregera till en högre detaljnivå, till exempel län.

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/maps_build.htm)

[Tilldela geografiska roller](https://help.tableau.com/current/pro/desktop/sv-se/maps_geographicroles.htm)

[Skapa kartor som visar kvantitativa värden i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/maps_howto_symbol.htm)

[Skapa territorier på en karta](https://help.tableau.com/current/pro/desktop/sv-se/maps_custom_territories.htm)