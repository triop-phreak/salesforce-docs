---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e127c9c623fc2a19c612a66a54a8a8697b4bf667e359fc1a88864cc6571570d9
title: Skapa kartor som visar en väg över tid i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 756712dd445b7f71878161ed77547a52a4039b8c9cf68cbdae944fa57e9943d9
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor som visar en väg över tid i Tableau

Du kan skapa kartor i Tableau Desktop som visar en sökväg över tid, liknande exemplet nedan. Dessa typer av kartor kallas flödeskartor, eller sökvägskartor.

Flödeskartor är bra när du vill visa hur något gick över tid, till exempel vägen för en storm.

Detta ämne illustrerar hur man skapar en flödeskarta med hjälp av ett exempel. Följ exemplet nedan för att lära dig hur du konfigurerar datakällan och skapar vyn för en flödeskarta.

![flödeskarta Tableau](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps1.png)

## Din datakälla

**Obs!** Från och med Tableau version 10.4 kan du ansluta till spatialfiler som innehåller linjär geometri. Om du har spatiala data med linjär geometri behöver du eventuellt inte utföra stegen nedan. Information om hur du kan skapa en flödeskarta med hjälp av spatiala data med linjär geometri finns i [Skapa Tableau-kartor från filer från spatialfiler](https://help.tableau.com/current/pro/desktop/sv-se/maps_shapefiles.htm)

För att skapa en flödeskarta bör datakällan innehålla följande typer av information:

- Latitud- och longitudkoordinater för varje datapunkt i en sökväg
- En kolumn för att definiera ordningen för att ansluta punkterna (detta kan vara datuminformation, eller manuellt tillämpade nummer, till exempel 1, 2, 3, 4, 5)
- Ett unikt ID för varje sökväg
- Tillräckligt med datapunkter för att forma varje sökväg till en linje

Följande tabell är till exempel ett utdrag ur Storm-datakällan, som ingår i [arbetsboksexemplet Skapa flödeskartor i Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) i Tableau Public. Den innehåller data om stormarnas banor och har kolumner för **latitud** och **longitud**, **datum** och **stormnamn**. I det här exemplet används kolumnen Datum som en order för att ansluta datapunkterna och kolumnen Stormnamn som ett unikt ID för varje sökväg.

Även om endast ett fåtal datapunkter för stormen PAKHAR visas i detta exempel, har den faktiska datakällan tillräckligt med poster för att ge en detaljerad sökväg för varje storm som registrerades under 2012.

Observera att tabellen även innehåller två valfria kolumner: Utlopp och Vindhastighet. Dessa fält kan användas för att snabbt filtrera och lägga till visuell information i vyn. Du ser hur i avsnittet [Skapa kartvyn](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Stormens namn</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datum</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Utlopp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Vindhastighet (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012-03-26 00.00.00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012-03-26 06.00.00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012-03-26 00.00.00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012-03-26 18.00.00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012-03-27 00.00.00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2012-03-27 06.00.00</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114,300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Västra Stilla havet</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Grundläggande kartbyggstenar:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerligt mätvärde, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud</i> (kontinuerligt mätvärde, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Detalj</b>:</td><td><i>Dimensioner</i> (unikt ID för varje sökväg)</td></tr><tr><td><b>Sökväg</b>:</td><td><i>Datumfält</i> eller <i>ordningsfält för</i> att definiera ordning för att ansluta datapunkterna</td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Linje</i></td></tr></tbody></table>

## Skapa kartvyn

För att följa detta exempel, ladda ner [arbetsboksexemplet Skapa flödeskartor i Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) från Tableau Public och öppna den i Tableau Desktop.

1. Öppna ett nytt arbetsblad.
2. Dubbelklicka på **Latitud** och **Longitud** i rutan **Data** under Mätvärden.
    
    Fälten Latitud och Longitud läggs till på hyllorna Kolumner och Rader, och en kartvy med en datapunkt skapas.
3. Från Dimensioner drar du **Stormnamn** till Detalj på kortet Markeringar.
    
    Kartvyn uppdateras med en datapunkt för varje storm i datakällan. I nästa steg kommer du att begränsa stormarna till bara de som inträffade i västra Stilla havet 2012.
4. Från Dimensioner drar du **Datum** till Filter\-hyllan.
5. Välj År i dialogrutan Filtrera fält \[Datum\] och klicka sedan på Nästa.
6. I dialogrutan för filter som kommer upp \[År för datum\], klicka på \[2012, och sedan på OK.
    
    Kartvyn uppdateras för att endast visa stormarna som inträffade 2012.
7. Från Dimensioner drar du Utlopp till Filter\-hyllan.
8. I dialogrutan Filtrera fält \[Utlopp\], välj **Västra Stilla havet** och klicka sedan på OK.
    
    Kartvyn uppdateras för att endast visa stormar som inträffade i den västra delen av Stilla havet.
    
    ![En karta med blå cirklar som representerar stormar, fördelade över västra Stilla havet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps2.png)
9. På kortet Markeringar klickar du på rullgardinsmenyn Markeringstyp och väljer Linje.
    
    ![En expanderad listrutemeny på kortet Markeringar som visar olika alternativ för diagramtyp, med Linje valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps3.png)
    
    En sökvägsknapp visas på kortet Markeringar och kartvyn uppdateras med en linje som förbinder varje datapunkt.
    
    ![En karta över stormvägar över östra Asien 2012.](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps4.png)
10. Från Dimensioner drar du **Datum** till Sökväg på kortet Markeringar.
    
    Linjen försvinner. Detta beror på att datumfältet är inställt på diskreta år. Eftersom datumfältet i datakällan Storm innehåller dag, månad, år och tid är detta inte korrekt detaljnivå för detta fält.
11. Högerklicka på fältet **ÅR (datum) på kortet Markeringar** och välj Exakt datum.
    
    Kartvyn uppdateras med en datapunkt för varje registrerat datum och tid. Du kan nu se de enskilda vägarna för varje storm.
    
    ![En karta över stormvägar över östra Asien 2012.](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps5.png)
12. Från Mätvärden drar du **Vindhastighet** till Storlek på kortet Markeringar.
    
    Kartvyn uppdateras för att visa de varierande vindhastigheterna längs varje stormväg.
13. Högerklicka på fältet **SUMMA(Vindhastighet)** på kortet Markeringar och välj Mätvärden \> Medelvärde.
14. Från Dimensioner drar du **Stormnamn** till Färg på kortet Markeringar.
    
    Varje stormbana tilldelas en färg och flödeskartan är nu klar.

Du kan nu se vägarna för varje registrerad storm som inträffade i västra Stilla havet under 2012. Du kan också se vid vilken punkt i deras väg som vindhastigheterna var starkast.

![En karta över stormvägar över östra Asien 2012.](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_maps6.png)

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/maps_build.htm)

[Skapa kartor som visar sökvägar mellan ursprung och destinationer i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/maps_howto_origin_destination.htm)

Tableau Community-inlägg: [Ursprung-destinationkartor (eller flödeskartor)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)