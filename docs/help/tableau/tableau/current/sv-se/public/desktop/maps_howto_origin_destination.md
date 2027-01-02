---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1d6063cbf09e583c7535f701f2cb0f65d893f3dea565d0314ceb7b94b6d10ea
title: Skapa kartor som visar sökvägar mellan ursprung och destinationer i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecba105e2cc6e3d41ace9eb97c38c59d3d220626be0574868a36d267546d2a6f
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor som visar sökvägar mellan ursprung och destinationer i Tableau

Du kan skapa kartor i Tableau Desktop som visar sökvägar mellan ursprung och destinationer. Dessa typer av kartor kallas för spindelkartor eller ursprungs-/destinationskartor.

Spindelkartor är perfekta när du arbetar med hubbar som ansluter till många omgivande punkter. De är ett utmärkt sätt att visa på banan mellan ett ursprung och en eller flera destinationsplatser.

Det finns flera sätt att skapa spindelkartor i Tableau. Det här avsnittet visar hur du skapar en spindelkarta med hjälp av två exempel. Följ exemplen i det här ämnet för att läsa hur du konfigurerar datakällan och skapar vyn för två olika spindelkartor.

Andra exempel som kan passa bättre för dina data hittar du i följande arbetsböcker på Tableau Public:

- [Puget Sound Radio Tower Bandwidth](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Recruitment Strategies in the English Premier League](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [2014 U.S. Flight Departure Delays](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

Obs! I följande exempel har datakällan punkter som var och en har ett unikt sökvägs-ID och som var och en är på olika rader. Om dina ursprungs- och destinationsdata finns på samma rad kan du använda MAKELINE-funktionen för att skapa en linjemarkering mellan två rumsliga punkter. Se [Skapa en visualisering med MAKELINE](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_spatial.htm#Create2).

## Exempel 1: trafik för tunnelbanestationer i Paris, Frankrike

Lär dig att skapa den

### Konfigurera datakällan

Om du vill skapa den här typen av spindelkarta i Tableau bör dina data inkludera följande information:

- Ett ban-ID för varje unik bana. Se [Kolumnen Linjegrupp (ban-ID)](#LineGroup) nedan för mer information.
- Nummer för att identifiera ritordningen för varje datapunkt (plats). Se [Kolumnen Punktordning](#Order) nedan för mer information.
- Latitud- och longitudkoordinater för varje plats. Se exempeltabellen nedan.
- En kolumn med dina platsnamn (rekommenderas men är inte obligatoriskt).

Följande tabell är en bit av datakällan för Transports som ingår i [Arbetsboken Skapa spindelkartor i Tableau exempel 1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) på Tableau Public. Den innehåller tunnelbanetrafikdata för alla tunnelbanelinjer i Paris, Frankrike. De första tre tunnelbanestationerna för två tunnelbanelinjer ingår i det här exemplet och innehåller de nödvändiga kolumnerna **Linjegrupp (ban-ID)**, **Punktordning**, **Latitud** och **Longitud**. Det innehåller även de ytterligare kolumnerna **Linje**, **Station** och **Trafik** för ökad tydlighet och organisation, men de behövs inte för att skapa kartvyn.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Linje</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Linjegrupp (ban-ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Punktordning</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Trafik</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14&nbsp;275&nbsp;382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9&nbsp;843&nbsp;051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6&nbsp;902&nbsp;931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3&nbsp;847&nbsp;782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687&nbsp;237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48,847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2,264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2&nbsp;222&nbsp;709</td></tr></tbody></table>

**Kolumnen Linjegrupp (ban-ID)**

För varje bana finns det en unik nyckel eller sträng som läggs till på varje plats i den banan.

I det här exemplet används kolumnen Linjegrupp (ban-ID) för att identifiera varje unik bana. Du kommer att använda den här kolumnen när du skapar spindelkartan.

I tabellen ovan finns det till exempel två tunnelbanelinjer (1 och 10 Boucle) och var och en av de tunnelbanelinjerna har ett unikt ban-ID listat i kolumnen **Linjegrupp (ban-ID)**. För tunnelbanelinje 1 är linjegruppen 1. För tunnelbanelinje 10 är linjegruppen 10. Varje plats på linje ett innehåller linjegrupp 1 och varje plats på linje 10 Boucle innehåller linjegrupp 10.

Kolumnen Punktordning

Den här kolumnen definierar punktordningen och den riktning i vilken linjen ritas från första datapunkt till sista datapunkt på din karta, i det här exemplet är det start och slut på tunnelbanelinjen. Fältet är väldigt viktigt om du har fler än två platser på en bana eftersom den ritar upp dina banor i önskad ordning (tänk på det som att dra streck mellan punkter).

I exemplet ovan finns det tre stationer på linje 1. De listas från La Défense (Grande Arche) till Pont de Neuilly med numren **1** till **3** i kolumnen **Punktordning**. Samma gäller för linje 10 Boucle.

### Grundläggande kartbyggstenar:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerligt mätvärde, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud</i> (kontinuerligt mätvärde, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Detalj</b>:</td><td><i>Sökvägs-ID-fält</i> (diskret dimension)</td></tr><tr><td><b>Sökväg</b>:</td><td><i>Ordningsfält</i> (kontinuerlig dimension)</td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Linje</i></td></tr></tbody></table>

### Skapa kartvyn

För att följa detta exempel, ladda ner [arbetsboken Skapa spindelkartor i Tableau exempel 1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) från Tableau Public och öppna den i Tableau Desktop.

1. I **arbetsboken Skapa spindelkartor i Tableau exempel** klickar du på ikonen Nytt arbetsblad.
2. Från mätvärden i det nya arbetsbladet drar du Longitud till hyllan Kolumner och Latitud till hyllan Rader.
3. Från rutan Data drar du Linjegrupp (sökvägs-ID) till Detalj på kortet Markeringar.
4. På kortet Markeringar klickar du på listmenyn Markeringstyp och väljer Linje.
    
    Kartvyn uppdateras med en linje som ansluter alla punkter. Bana-knappen borde visas på kortet Markeringar.
    
    ![Ett linjediagram på en karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap7.png)
5. Från rutan Data drar du Punktordning till Sökväg på kortet Markeringar.
    
    Punktordning aggregeras som en summa.
6. På kortet Markeringar högerklickar du på fältet SUM(Punktordning) och väljer Dimension.
    
    Kartvyn uppdateras med en linje för varje tunnelbanelinje.
    
    ![En karta som visar ett nätverk av blå linjer.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap8.png)
7. Från rutan Data drar du Linjegrupp (sökvägs-ID) till Färg på kortet Markeringar.
    
    Varje linje har nu sin egen färgassociation och en färgförklaring läggs till i vyn.
8. Från rutan Data drar du Longitud till hyllan Kolumner och placerar det till höger om det första longitudfältet.
    
    Det finns nu två Longitud-fält på hyllan Kolumner. Vyn uppdateras med två identiska kartor. Kortet Markeringar uppdateras med två flikar: en för kartan till vänster och en för kartan till höger. Du kan anpassa var och en av dessa flikar för att ändra de visuella elementen varje kartvy. Det finns en Alla-flik för att styra den visuella detaljnivån i bägge flikar samtidigt.
    
    ![Listrutemenyn på kortet Markeringar med markeringstypen Linje vald.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap9.png)
9. På kortet Markeringar klickar du på den undre **AVG(Longitud) (2)**\-fliken.
10. På kortet Markeringar under den nedre AVG(Longitud)-fliken klickar du på listmenyn Markeringstyp och väljer Automatisk.
    
    Kartvyn till höger uppdateras till en punktkarta.
    
    ![En dubbelaxlad karta med en spindelkarta bredvid en punktkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap11.png)
11. På hyllan Kolumner högerklickar du på det andra AVG(Longitud)\-fältet (till höger) och väljer Dubbel axel.
    
    ![En dubbelaxlad karta med en spindelkarta bredvid en punktkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap10.png)
    
    Dina kartvyer ligger nu i lager ovanpå varandra.
12. Från rutan Data drar du Trafik till Storlek på det undre kortet Markeringar AVG(Longitud).
    
    Storleken på datapunkterna uppdateras och visar mängd trafik per station.
13. På kortet Markeringar klickar du på Storlek och för skjutreglaget åt höger.
14. På kortet Markeringar klickar du på Färg och under Effekter klickar du därefter på listmenyn **Kantlinje** och väljer en färg.
    
    Vyn är nu klar. Du kan snabbt hitta stationerna på varje tunnelbanelinje som har mest trafik.
    
    ![En spindelkarta med linjer som ansluter till olika hubbar.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap12.png)

#### Filtrera mängden information i vyn

Om du vill filtrera antalet linjer du ser i vyn:

- Från rutan Data drar du Linjegrupp till hyllan Filter.
    
    Du kan även högerklicka på fältet Linjegrupp och välja Visa filter för att visa ett filterkort i vyn.  
    ![En linjegrupp i en spindelkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_build9.png)

## Exempel 2: Cykeldelningsdata i Seattle, Washington

Lär dig att skapa den

### Konfigurera datakällan

På liknande sätt som i det första exemplet ska din datakälla för den här typen av spindelkarta innehålla följande information:

- Ett ban-ID för varje unik bana. Se [Kolumnen Ban-ID](#Path) nedan för mer information.
- Latitud- och longitudkoordinater för varje plats. Se exempeltabellen nedan.

- Två rader i datakällan för varje sökväg. Du ska ha en rad för ursprungsplatsdata och en rad för destinationsplatsdata, som upprepas för varje sökväg. Det är ett viktigt steg som låter Tableau rita upp dina banor korrekt. Se [Ursprung-destination-rader](#Origin) nedan för mer information.

- En kolumn med dina platsnamn (rekommenderas men är inte obligatoriskt).

Det här exemplet är en bit av Seattle cykeldelningsdatakällan som ingår i [Arbetsboken Skapa spindelkartor i Tableau exempel 2](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample). Den har en kolumn för **Ursprung-destination**, **Station**, **Ban-ID**, **Latitud** och **Longitud**. Det är endast de tre sista kolumnerna i datakällan som krävs för att skapa en spindelkarta, men kolumnerna Ursprung-destination och Platsnamn ger ytterligare tydlighet och organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ursprung-destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sökvägs-ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34410</td></tr></tbody></table>

Ursprung-destination-rader

Varje unik bana du vill skapa så behöver du en rad för din ursprungsplats och en rad för din destinationsplats i datakällan. Det innebär att din ursprungsplats kommer att vara kopplad med varje destinationsplats.

När du till exempel visar banan mellan en ursprungsplats för cykeldelning och flera destinationsplatser i en ort så behöver du en rad för ursprungsplatsen och en rad för destinationsplatsen för _varje bana_.

I exemplet ovan kopplas ursprungsstationen BT-01 med flera olika destinationsplatser (BT-01, BT-03, BT-04, BT-05) för att visa att cyklar checkades ut från platsen BT-01 och antingen returnerades till samma plats eller till en annan plats. Varje ursprung-destination-par är färgkodat för att visa att de utgör en bana. Det finns en kolumn för Ursprung-destination för att ytterligare illustrera det här konceptet, men den kolumnen krävs inte.

Kolumnen Ban-ID

Kolumnen Ban-ID används för att identifiera varje unik ursprung till destination-bana. Du kommer att använda den här kolumnen när du skapar spindelkartan.

För varje ursprungs- och destinationsplats så finns det en unik nyckel eller sträng som identifierar dem som ett par.

I exemplet nedan, för den första ursprung-destination-banan, är Ban-ID BT-01\_BT-01. För den andra ursprung-destination-banan är Ban-ID BT-01\_BT-03. Varje Ban-ID listas två gånger, en för ursprungsplatsen och en för destinationsplatsen. Varje par är återigen färgkodat för att indikera att de utgör en bana.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ursprung-destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Platsnamn</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sökvägs-ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Mål</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34843</td></tr></tbody></table>

**Obs**! Ditt Ban-ID kan vara vad du vill. Om du vill skapa komplexa beräknade fält för att hjälpa att filtrera platserna senare så hjälper det dock om dina ban-ID är konsekventa över alla banor. Ett bra sätt att åstadkomma det är att skapa Ban-ID som är en kombination av platsnamnen för ursprung och destination med en avgränsare. Ban-ID för den ursprungliga platsen BT-01 och destinationsplatsen BT-03 är till exempel BT-01\_BT-03. Om du vill ha ett exempel för varför du bör göra på det sättet kan du se avsnittet [Alternativ 2: Skapa ett dynamisk filter:](#Filterodmaps).

### Grundläggande kartbyggstenar:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerlig dimension, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud </i>(kontinuerlig dimension, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Detalj</b>:</td><td><i>Sökvägs-ID-fält</i> (diskret dimension)</td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Linje</i></td></tr></tbody></table>

### Skapa kartvyn

Efter att du konfigurerat din datakälla så kan du ansluta till den i Tableau Desktop och skapa en spindelkarta. För att följa detta exempel, ladda ner [arbetsboken Skapa spindelkartor i Tableau exempel 2](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) från Tableau Public.

1. Från rutan Data drar du Longitud till hyllan Kolumner och Latitud till hyllan Rader.
2. På hyllan Kolumner högerklickar du på fältet Longitud på och väljer Dimension. Gör detsamma för fältet Latitud på hyllan Rader.
    
    Det ser till att Tableau inte aggregerar dina ursprungs- och destinationsplatser.

Du borde se alla platser i datakällan som datapunkter på din karta. I det här exemplet finns det en datapunkt för varje cykeldelningsplats i datakällan.

![En enkel punktkarta över platser i Seattle.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap2.png)

5. På kortet Markeringar klickar du på listmenyn Markeringstyp och väljer Linje. Vyn uppdateras och visar en linje som ansluter varje datapunkt och kortet Markeringar uppdateras med en Bana-knapp.
    
    ![En karta med många linjer som förbinder punkter på kustlinjen.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap5.png)
6. Från rutan Data drar du Sökvägs-ID till Detalj på kortet Markeringar.

Om du bara har några få ursprung-destination-par så kan din vy likna följande:

![En spindelkarta med linjer som går från en central nod.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap3.png)

Om du dock har många ursprung-destination-par så kan din vy vara mer lik det här:

![En karta med många linjer som förbinder punkter på kustlinjen.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap4.png)

Det är väldigt vanligt och åtgärdas genom att filtrera bort en stor andel av dina banor från vyn. Fortsätt till följande avsnitt för att läsa om några sätt att göra det.

#### Filtrera mängden information i vyn

Om din datakälla innehåller många ursprung-destination-par så kan du filtrera bort de flesta av dem från vyn.

**Alternativ 1: Skapa ett enkelt filter:**

1. Från rutan Data drar du Sökvägs-ID till hyllan Filter.
2. I dialogrutan Filter som visas gör du följande:

- Under fliken **Allmänt** väljer du Ingen.
- Klicka på fliken Jokertecken.
- Under fliken Jokertecken anger du BT-01 som Matchningsvärde och klickar därefter på Startar med.
- Klicka på OK.
    
    Det här filtrerar ner vyn till endast de banor som startar med BT-01.

**Alternativ 2: Skapa ett dynamisk filter:**

Du kan även skapa ett beräknat fält och kombinera det med en parameter så att du kan växla mellan de banor du vill se direkt i vyn. Lär dig hur genom att följa stegen nedan.

Steg 1: Skapa parametern

1. I rutan Data klickar du på listrutan Data och väljer Skapa parameter.
2. Gör följande i dialogrutan Skapa parameter:

- Namnge parametern **StationSelected**.
- Välj Sträng som Datatyp.
- Som Tillåtna värden, klickar du på Lista, väljer Lägg till från fält och väljer fältet **Platsnamn**.
- Klicka på **OK**.

Steg 2: Skapa det beräknade fältet

1. Välj Analys > Skapa beräknat fält.
2. I beräkningsredigeraren namnger du det beräknade fältet **Välj utefter Ursprung-destination** och anger följande formel:
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    I [tabellen ovan](#table) innehåller varje Ban-ID (till exempel BT-01\_BT-03) ett understreck (**\_**) som avgränsare för att separera ursprungsplatsens namn (BT-01) från destinationsplatsens namn (BT-03). Den här avgränsaren används i formeln för att berätta för Tableau vilka platser (valda i den parameter du skapade i steg 1 av den här proceduren) som är ursprungsplatser och vilka som är destinationsplatser. Parametern du skapade ovan används även i formeln (StationSelected).
3. Kontrollera att beräkningen stämmer och klicka på OK.

Steg 3: Lägg till det beräknade fältet på hyllan Filter

1. Från rutan Data drar du det beräknade fältet till hyllan Filter.
2. I dialogrutan Filter väljer du Ursprung och klickar sedan på **OK**.

Steg 4: Visa parameterkontrollen

I rutan Data högerklickar du på den parameter du skapade och väljer Visa parameterkontroll.

Du kan nu välja ett ursprung från parameterkontrollen i vyn så kommer markeringarna i kartvyn också att uppdateras.

![En ursprungs-destinationskarta med blå linjer som går från en punkt på en kustlinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/spidermap1.png)

## Se även:

Tableau Community-inlägg: [Ursprung-destinationkartor (eller flödeskartor)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[Skapa kartor som visar en väg över tid i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_howto_flow.htm)

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm)

[Skapa parametrar](https://help.tableau.com/current/public/desktop/sv-se/parameters_create.htm)

[Filtrera data från dina vyer](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm)