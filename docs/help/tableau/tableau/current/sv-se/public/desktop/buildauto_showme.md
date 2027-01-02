---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b415c57a8d7053c18ecb4213045b21f50e87718e0b90ca6a0d3691306de43b11
title: Använd Visa mig för att starta en vy
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62f70818864b0e8167c2aac8b973562e925917a1cf88b8cdd0acaf4b73ab13d5
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Använd Visa mig för att starta en vy

Visa mig skapar en vy baserat på de fält som redan används i vyn och alla fält du har valt i rutan Data. Klicka på Visa mig i verktygsfältet ![Knappen Visa mig i verktygsfältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/environ_showmebutton.png) för att öppna Visa mig

## Starta en vy baserat på de fält som väljs

Om du vill använda Visa mig väljer du de fält som ska analyseras i rutan Data och väljer sedan den typ av visualisering du vill skapa i rutan Visa mig. Tableau utvärderar automatiskt de valda fälten och erbjuder dig flera olika typer av vyer som skulle vara lämpliga för dessa fält.

1. Välj fälten du vill analysera i rutan Data. Håll Ctrl-tangenten (Command-tangenten på en Mac) nedtryckt för att göra flera val.
    
    ![Rutan Data med en lista över dimensioner och mätvärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/showme1_10.0.png)
2. Klicka på Visa mig på verktygsfältet och välj sedan typen av vy som ska skapas.
    
    ![Förhandsgranskningsmenyn för Visa mig med olika diagramtyper.](/tableau/current/sv-se/public/desktop/sv-se/Img/showme3.png)
    
    När du hovrar över de olika visualiseringstyperna visas beskrivningar med deras olika minimikrav. I det här exemplet har vi valt staplat stapeldiagram.
3. Tableau skapar automatiskt en vy över dina data.
    
    ![Staplade stapeldiagram som visar försäljning och vinst i olika regioner från 2011 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/showme2.png)

## Starta en vy baserat på fält från en datakälla

Från och med version 25.2 kan Tableau hjälpa dig att skapa en visualisering med hjälp av fält från datakällan, även om det bara finns lite eller inga data i arbetsbladet. Försäkra dig bara om att datakällan är vald i rutan Data.

Välj den visualiseringstyp du vill skapa och välj sedan Välj åt mig.  
  
![](/tableau/current/sv-se/public/desktop/sv-se/Img/showme_chooseforme.png)

Tableau skapar automatiskt en visualisering med fälten från den valda datakällan. Du kan dra fält till visualiseringen för att förfina vyn ytterligare.

## Skapa ett linjediagram med Visa mig

I det här exemplet används Visa mig för att skapa ett linjediagram, som visar vinsten som en funktion av tiden.

1. Välj **\[Orderdatum\]** och **Vinst** i rutan Data. Håll Ctrl-tangenten (eller kommandotangenten på en Mac) nedtryckt medan du markerar fälten.
2. Klicka på Visa mig i verktygsfältet för att visa kortet Visa mig, om det inte redan syns.
3. Se vilken typ av vy som Tableau föreslår i rutan Visa mig, där den framhävs med en orange kant.
    
    ![Rutan Visa mig med en typ av linjediagram valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/example6c.png)
    
    Då en datumdimension och mätvärde är valda föreslår Tableau att du bygger en linjevy. En linje är ofta det bästa sättet att se hur mätvärden förändras över en tidspriod.

Vyn nedan visar diagrammet som presenteras. Varje punkt på linjen representerar summan av vinsten för motsvarande år.

![Ett linjediagram som visar vinstökningen över tid.](/tableau/current/sv-se/public/desktop/sv-se/Img/example6d_10.0.png)

Klicka på knappen Visa markeringsetiketter på verktygsfältet för att enklare se punkterna.

![Ett linjediagram som visar vinstökningen över tid med datapunkter märkta med vinsten i dollar.](/tableau/current/sv-se/public/desktop/sv-se/Img/example6e_10.0.png)

## Skapa ett punktdiagram med Visa mig

I det här exemplet används Visa mig för att bygga ett punktdiagram som visar försäljning kontra vinst per produkt och kund.

1. I rutan Data kan du välja dimensionsfälten **Kundnamn** och **Produktnamn** samt mätvärdesfälten **Vinst** och **Försäljning**. Håll Ctrl-tangenten (eller kommandotangenten på en Mac) nedtryckt medan du klickar på olika fält för att markera flera.
2. Klicka på Visa mig på verktygsfältet.
3. Välj punktdiagram som diagramtyp från Visa mig.
    
    ![Rutan Visa mig med en typ av punktdiagram valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/example7c.png)

Tableau skapar ett punktdiagram med de fält som valdes. Du kan dra fält till visualiseringen för att förfina vyn ytterligare.

![Ett punktdiagram som visar korrelationen mellan vinst och försäljning.](/tableau/current/sv-se/public/desktop/sv-se/Img/example7d_10.0.png)