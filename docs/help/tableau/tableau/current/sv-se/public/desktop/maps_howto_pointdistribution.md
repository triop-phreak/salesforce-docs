---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dd343fd52c63026b617cd8aefa9bd520a347b915ac4628c67566403a4b0fb99
title: Skapa kartor som framhäver visuella datakluster i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f040a4a478fa2cbe54d3178254f0d4e3e361443a1876035ed9c2f220a9a921da
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor som framhäver visuella datakluster i Tableau

Du kan skapa kartor i Tableau Desktop som hjälper dig att se visuella kluster, som i exemplet nedan. Den här typen av kartor kallas för punktdistributionskartor.

Punktdistributionskartor ger en utmärkt överblick över hur dina datapunktsplatser distribueras.

I det här avsnittet visas med hjälp av exempel hur du kan skapa en punktdistributionskarta. Studera exemplet i det här avsnittet om du vill veta hur du ska konfigurera din datakälla och skapa vyn för en punktdistributionskarta.

![En karta med datapunkter samlade i östra USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/pointdistribution_maps1.png)

## Din datakälla

Om du vill skapa en punktdistributionskarta bör datakällan innehålla följande typer av information:

- Latitud- och longitudkoordinater för samtliga platser

Följande tabell utgör t.ex. ett fragment av hageldatakällan, som ingår i [Skapa punktdistributionskartor i Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) i Tableau Public. Den innehåller kolumner för latitud och longitud för hagelstormar i USA från 1955 till 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Grundläggande kartbyggstenar

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerlig dimension, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud</i> (kontinuerlig dimension, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Automatiskt</i></td></tr></tbody></table>

## Skapa kartvyn

Som komplement till det här exemplet kan du ladda ner [Skapa punktdistributionskartor i Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) från Tableau Public, och öppna den i Tableau Desktop.

1. Öppna ett nytt arbetsblad.
2. Kontrollera att latitudfältet har tilldelats den geografiska rollen **Latitud** och att longitudfältet har tilldelats den geografiska rollen **Longitud**.
    
    Mer information finns i [Tilldela en geografisk roll till ett fält](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm#AssignRole).
3. Dubbelklicka på **Latitud** och **Longitud** i rutan Data, så att de läggs till i vyn.
    
    Fälten Latitud och Longitud läggs till på hyllorna Kolumner och Rader, och en kartvy med en datapunkt skapas.
    
    ![En karta över USA med en blå punkt som markerar Missouri.](/tableau/current/sv-se/public/desktop/sv-se/Img/pointdistribution_maps2.png)
4. Högerklicka på **Longitud** på hyllan Kolumner och välj Dimension.
    
    ![En listrutemeny med alternativ för att filtrera, formatera och ändra dimensionen för den genomsnittliga longituden.](/tableau/current/sv-se/public/desktop/sv-se/Img/pointdistribution_maps3.png)
5. Högerklicka på **Latitud** på hyllan Rader och välj Dimension.
    
    Kartvyn uppdateras med alla platser i datakällan.
    
    **Obs!** Du kan behöva filtrera bort vissa datapunkter från vyn.
6. Klicka på Storlek på kortet Markeringar och för sedan skjutreglaget åt vänster.
    
    ![Storleksreglaget på kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/pointdistribution_maps4.png)

Punktdistributionskartan är nu klar. En datapunkt för varje plats i datakällan ritas nu upp på kartan (minus dem som du har filtrerat bort från vyn). Nu kan du se att merparten av hagelstormarna förekommer i den östra halvan av USA.

![En karta över USA med blå markeringar som indikerar datapunkter.](/tableau/current/sv-se/public/desktop/sv-se/Img/pointdistribution_maps5.png)

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm)

[Skapa kartor som visar kvantitativa värden i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_howto_symbol.htm)