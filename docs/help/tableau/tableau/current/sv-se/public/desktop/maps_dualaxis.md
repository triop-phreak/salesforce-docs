---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b464d882ed3bd70dfd34465ffe01bf41131b5c2e5bc478e177abbf55b85cb3f
title: Skapa kartor med dubbla axlar (i lager) i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ff13baa8dcc0f30eeb9f58239a7e4e0413550872b74ee778188aa7f4b2fd980
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor med dubbla axlar (i lager) i Tableau

Den här artikeln visar hur man skapar kartor med dubbla axlar (flera lager) i Tableau med hjälp av flera exempel. En karta med två axlar är en karta med två uppsättningar geografiska data ovanpå varandra. Till exempel: en ifylld karta över amerikanska delstater med datapunkter för varje ort i lager ovanpå.

Det finns tre sätt att skapa en dubbelaxlad karta i Tableau:

- [Genom att använda fälten Tableau Latitud (genererat) och Longitud (genererat)](#generated)
- [Genom att använda anpassade latitud- och longitudfält](#customonly)
- [Genom att använda en kombination av fält för Tableau Latitud (genererat) och Longitud (genererat) samt anpassade latitud- och longitudfält](#custom)

Följ stegen nedan för att lära dig hur du skapar en dubbelaxlad karta med respektive metod.

## Skapa en dubbelaxlad karta från fälten Tableau Latitud (genererat) och Longitud (genererat)

1. Öppna Tableau Desktop.
2. I rutan Anslut, under Sparade datakällor, ansluter du till datakällan **Sample-Superstore**.
3. I rutan **Data**, under Dimensioner, dubbelklickar du på Län.
    
    En kartvy skapas.
    
    ![En enkel punktkarta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis1.png)
4. Klicka på listrutan Markeringstyp på kortet Markeringar och välj Karta.
    
    ![Listrutan Markeringstyp med Karttyp valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis2.png)
5. Från rutan **Data**, under Mätvärden, drar du Försäljning till Färg på kortet Markeringar.
    
    Kartan uppdateras för att visa summan av försäljningen per delstat. Delstaterna med högre försäljning är i mörkare blått, medan delstaterna med lägre försäljning är i ljusare blått.
    
    ![En enkel ifylld karta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis3.png)
6. I hyllan **Kolumner**, Ctrl +dra (Cmd +dra på en Mac) fältet Longitud (genererat) för att kopiera det, och placera det sedan till höger om det första Longitud-fältet.
    
    ![Skapa en dubbelaxlad karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis4.gif)
7. Välj den övre fliken **Longitud (genererat)** på kortet Markeringar.
    
    ![En dubbelaxlad karta med två Markeringar-kort.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis5.gif)
8. Från rutan **Data**, under Dimensioner, drar du Region till Färg på kortet Markeringar.
    
    Kartvyn till vänster uppdateras.
    
    ![Två kartor över USA sida vid sida, med olika färgpaletter tillämpade.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis6.png)
9. I hyllan Kolumner högerklickar du på fältet **Longitud (genererat)** till höger och väljer Dubbel axel.
    
    Kartvyerna överlappar nu varandra. Du kanske inte kan se kartan på det understa lagret.
    
    ![En karta som visar försäljning per region i USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis7.png)
10. Se till att den nedre fliken Longitud (genererat) är markerad på kortet Markeringar och klicka sedan på Färg \> Redigera färger.
11. Dialogrutan Redigera färger öppnas. Klicka på listrutan Palett, välj Grå och klicka sedan på OK.
    
    Observera att färgerna på kartan uppdateras.
    
    ![En dubbelaxlad karta över USA som visar försäljning per region.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis8.png)
12. Klicka på Färg igen på kortet Markeringar.
13. Flytta skjutreglaget till ungefär 75% i dialogrutan Färg, som visas under Opacitet.
    
    ![Formatera färger på en dubbelaxlad karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis9.gif)

Kartan med dubbla axlar (lager) är nu klar. För varje region kan du nu se vilka delstater som har högst försäljning.

**Tips**: Om du vill ändra vilken karta som ligger högst upp, ordna då om fälten Longitud (genererat) på kolumnhyllan.

![En karta med en dubbel axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis10.gif)

## Skapa en dubbelaxlad karta från anpassade latitud- och longitudfält

Om datakällan innehåller anpassade latitud- och longitudfält kan du använda dem istället för fälten Tableau Latitud (genererat) och Longitud (genererat) för att skapa en dubbelaxlad karta. Lär dig hur genom att följa stegen nedan.

1. Öppna Tableau och anslut till en datakälla med anpassade latitud- och longitudvärden.
2. Navigera till ett nytt arbetsblad.
3. Högerklicka på det anpassade latitudfältet i rutan **Data** och välj Geografisk roll > Latitud.
    
    ![En snabbmeny för fältet Mätvärde med den geografiska rollen Latitud tillämpad.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis27.png)
    
    Observera att den geografiska rollen Latitud kanske redan har tilldelats till fältet.
4. Högerklicka på det anpassade latitudfältet i rutan **Data** och välj Geografisk roll > Longitud.
    
    Observera att den geografiska rollen Longitud kanske redan har tilldelats till fältet.
5. Från rutan **Data** drar du det anpassade latitudfältet till hyllan Rader.
6. Från rutan **Data** drar du det anpassade longitudfältet till hyllan Kolumner.
7. Från rutan **Data**, under Dimensioner, drar du ett geografiskt fält till Detaljer på kortet Markeringar.
    
    I det här exemplet används det geografiska fältet Land (Namn).
    
    ![En karta över Japan med en blå punkt i mitten.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis29.png)
8. Klicka på listrutan Markeringstyp på kortet Markeringar och välj Karta.
    
    ![Listrutan Markeringstyp med Karttyp valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis2.png)
    
    Kartan uppdateras till en ifylld karta.
9. I hyllan Rader använder du Ctrl +klick (Cmd +klick på en Mac) och drar det anpassade latitudfältet åt höger. Detta kopierar fältet.
    
    En andra, identisk karta skapas och kortet Markeringar uppdateras till att omfatta tre flikar. Den översta fliken är för den översta kartan och den nedersta fliken är för den nedersta kartan.
    
    ![En dubbelaxlad karta över Japan med en karta ovanpå den andra.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis30.png)
10. Klicka på den nedre fliken på kortet Markeringar och ta bort det geografiska fältet genom att dra bort det.
11. Från rutan **Data** drar du ett nytt geografiskt fält till Detalj på kortet Markeringar.
    
    I det här exemplet används Flygplats (ort).
    
    ![En dubbelaxlad karta över Japan med en karta ovanpå den andra. Den ena kartan är en ifylld karta och den andra är en punktkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis31.png)
12. Klicka på Färg på kortet Markeringar och välj en färg för kortet Markeringar. I det här exemplet används färgen orange.
13. Högerklicka på det anpassade latitudfältet till höger och välj Dubbel axel.
    
    De två kartorna har nu kombinerats.
    
    ![En dubbelaxlad karta som visar placeringen av 41 datapunkter i Japan.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis32.png)

## Skapa en dubbelaxlad karta ur en kombination av genererade och anpassade latitud- och longitudfält

Följ stegen i respektive scenario för att lära dig hur du skapar en dubbelaxlad karta ur genererade och anpassade latitud- och longitudfält.

* * *

### Bästa praxis för att skapa dubbelaxlade kartor med två uppsättningar latitud- och longitudfält:

- Fälten Latitud (genererat) och Longitud (genererat) måste placeras i hyllorna Kolumner respektive Rader.
- De anpassade latitud- och longitudfälten måste placeras på Detaljer på kortet Markeringar och sedan konverteras till dimensioner. För mer information, se [steg 11 och 12](#dimension) i Scenario 1.
- Anpassade latitud- och longitudfält måste tilldelas de geografiska rollerna Latitud och Longitud. Mer information finns i [Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm).
- Vid sammanfogning av datakällor, använd en fullständig yttre koppling. Mer information finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm).

* * *

### Scenario 1: Använd genererade och anpassade latitud- och longitudfält från en enda datakälla

1. Öppna Tableau Desktop och anslut till en datakälla.
    
    I det här exemplet används ett Excel-kalkylblad som innehåller lands- och ortsnamn samt anpassade latitud- och longitudkolumner för flygplats runt om i världen.
    
    ![En tabell som visar flygplatsdata, inklusive IATA-kod, namn, ort, land och geografiska koordinater.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis12.png)
2. Navigera till ett nytt arbetsblad.
    
    Observera att det i rutan Data under Åtgärder finns två uppsättningar latitud- och longitudfält: de anpassade latitud- och longitudfälten från datakällan, och de genererade latitud- och longitudfält som Tableau skapar ur dina geografiska fält.
    
    ![Mätvärden i rutan Data, som visar fyra mätvärden med geografiska fält tillämpade.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis13.png)
3. Dra Longitud (generad) till hyllan Kolumner under Mätvärde i rutan **Data**.
4. Dra Latitud (generad) till hyllan Rader under Mätvärde i rutan **Data**.
5. Från rutan **Data**, under Dimensioner, dra en geografisk plats till Detaljer på kortet Markeringar.
    
    I detta exempel används **Land (Namn)**. En kartvy med en datapunkt för varje land i datakällan skapas.
    
    ![En enkel punktkarta över världen.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis11.png)
6. Klicka på listrutan Markeringstyp på kortet Markeringar och välj Karta.
    
    ![Listrutan Markeringstyp med Karttyp valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis14.png)
7. I hyllan Rader använder du Ctrl +klick (Cmd +klick på en Mac) och drar fältet Latitud (genererat) åt höger. Detta kopierar fältet.
    
    En andra, identisk karta skapas och kortet Markeringar uppdateras med två flikar etiketterade med Latitud (genererat). Den översta fliken är för den översta kartan och den nedersta fliken är för den nedersta kartan.
    
    ![Lägg till en dubbel axel på en karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis15.gif)
8. Klicka på den nedre **Latitud (genererat)-fliken** på kortet Markeringar och ta bort Land (namn).
    
    ![En karta med en dubbel axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis16.gif)
9. Från rutan Data, under Mätvärden, drar du det anpassade fältet **Latitud** till Detaljer på kortet Markeringar.
10. Från rutan Data, under Mätvärden, drar du det anpassade fältet **Longitud** till Detaljer på kortet Markeringar.
11. Högerklicka på det anpassade **Latitud-fältet** på kortet Markeringar och välj Dimension.
12. Upprepa steg 11 för det anpassade **Longitud**\-fältet.
    
    ![Konvertera ett mätvärde till en dimension.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis17.gif)
13. Klicka på Färg på kortet Markeringar och välj sedan en ny färg.
    
    I det här exemplet används färgen orange.
14. Högerklicka på fältet Latitud (generad) i hyllan Rader till höger och välj Dubbel axel.
    
    ![Listrutan Latitud med alternativet Dubbel axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis18.png)
    
    De två kartorna har nu kombinerats. Du kan filtrera vyn efter behov eller zooma in till ett visst område.
    
    ![En punktkarta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis19.png)

#### Granska ditt arbete! Se steg 2-14 nedan:

![Skapa en dubbelaxlad karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis20.gif)

* * *

### Scenario 2: Sammanfoga rumsliga data med en oberoende datakälla och plotta data från båda dessa på samma karta

1. Öppna Tableau Desktop och anslut till spatiala data. Mer information finns i [Ansluta till spatialfiler](https://help.tableau.com/current/public/desktop/sv-se/maps_shapefiles.htm#Connect).
    
    I det här exemplet används en formfil med polygondata för delstater i USA.
2. Klicka på Lägg till på sidan Datakälla i rutan Anslutningar.
3. Anslut till en annan datakälla.
    
    I det här exemplet används ett Excel-kalkylblad med anpassade latitud- och longitudkolumner.
4. Anslut den nya datakällan till den spatiala datan med hjälp av en fullständig yttre koppling. Mer information om hur du kan skapa en koppling finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm).
    
    I det här exemplet kopplas Excel-kalkylbladet till formfilen med hjälp av kolumner som innehåller tillståndsnamn från respektive datakälla.
    
    ![En fullständig yttre koppling av två datakällor.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis21.png)
5. Navigera till ett nytt arbetsblad.
    
    Observera att det i rutan Data finns två uppsättningar dimensioner och två uppsättningar mätvärden: en för var och en av dina datakällor.
6. Dra Latitud (generad) till hyllan Rader under Mätvärde i rutan **Data**.
7. Dra Longitud (generad) till hyllan Kolumner under Mätvärde i rutan **Data**.
    
    En tom karta skapas.
8. I rutan **Data** drar du antingen fältet Geometri från din spatialdatakälla eller ett geografiskt fält från din Excel-datakälla till Detalj på kortet Markeringar.
    
    Fältet du väljer är för ditt nedersta datalager. Om du till exempel har polygondata i din spatialfil använder du fältet Geometri så att det nedersta lagret fylls med polygoner. Om du har linjära geometrier i din spatialfil använder du ett geografiskt fält från din Excel-datakälla och formaterar kartan som ska fyllas i eller punktkartan.
    
    I det här exemplet används fältet **Geometri** från formfilen. Kartan uppdateras till en ifylld karta över USA.
    
    ![En ifylld karta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis22.png)
9. I hyllan Rader använder du Ctrl +klick (Cmd +klick på en Mac) och drar fältet Latitud (genererat) åt höger. Detta kopierar fältet.
    
    En andra, identisk karta skapas och kortet Markeringar uppdateras med två flikar etiketterade med Latitud (genererat). Den översta fliken är för den översta kartan och den nedersta fliken är för den nedersta kartan.
10. Klicka på den nedre **Latitud (genererat)-fliken** på kortet Markeringar och ta bort det geografiska fältet.
    
    I detta exempel tas COLLECT(Geometry) bort.
    
    ![En karta med en dubbel axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis23.gif)
11. Högerklicka på det anpassade latitudfältet under Mätvärden i rutan **Data** och välj Geografisk roll > Latitud. Mer information finns i [Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm).
12. Högerklicka på det anpassade longitudfältet under Mätvärden i rutan **Data** och välj Geografisk roll > Longitud.
13. Från rutan **Data**, under Mätvärden, drar du det anpassade fältet **Latitud** till Detaljer på kortet Markeringar.
    
    I det här exemplet heter det anpassade latitudfältet Y.
14. Från rutan **Data**, under Mätvärden, drar du det anpassade fältet Longitud till Detaljer på kortet Markeringar.
    
    I det här exemplet heter det anpassade longitudfältet ”X”.
    
    ![Kortet Markeringar med alternativ för två axlar.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis25.png)
15. Högerklicka på det anpassade latitudfältet på kortet Markeringar och välj Dimension.
16. Upprepa steg 13 för det anpassade longitudfältet.
    
    ![Konvertera ett mätvärde till en dimension.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis24.gif)
17. Klicka på Färg på kortet Markeringar och välj sedan en ny färg.
    
    I det här exemplet används färgen orange.
18. Högerklicka på fältet Latitud (generad) i hyllan Rader till höger och välj Dubbel axel.
    
    De två kartorna har nu kombinerats. Du kan filtrera vyn efter behov eller zooma in till ett visst område.
    
    ![En dubbelaxlad karta över USA. Den ena har markeringstypen Karta och den andra har markeringstypen Automatisk.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis26.png)

#### Granska ditt arbete! Se steg 1-18 nedan:

![Skapa en dubbelaxlad karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_dualaxis27.gif)

## Se även

[Skapa en karta med dubbla axlar från rumsliga data](https://help.tableau.com/current/public/desktop/sv-se/maps_shapefiles.htm#dual)

[Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm)

[Spatialfil](https://help.tableau.com/current/public/desktop/sv-se/examples_spatial_files.htm)

[Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm)