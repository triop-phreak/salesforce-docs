---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc9c573e11ba121753486af970099659454248bbf5bd78cafd0cc4e468c2a102
title: Etiketter med anpassade kategorier
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_labels_custom_categories.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_labels_custom_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23eedad269d4f8e6df7617fff2f8ab5be908a5d07766ed6cc3351df87ddf74c5
description: Create custom categories for data labels.
products:
  - Data Cloud
  - Tableau Server
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Etiketter med anpassade kategorier

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Tableau erbjuder flera dataetiketter – certifierings-, kvalitetsvarnings- och känslighetsetiketter – som omfattar en mängd olika sätt att klassificera data. Ändå kan det finnas tillfällen då användare behöver andra etiketter och kategorier för att matcha andra användningsfall. Från och med Tableau Cloud från oktober 2023 och Tableau Server 2023.3 kan användare klassificera resurser med hjälp av etiketter med anpassade kategorier som en administratör har definierat. En administratör kan till exempel skapa en kategori som heter ”Avdelning” med etiketter för försäljnings-, service- och driftavdelningarna och som därefter är redo att användas för resurser.

Etiketter med anpassade kategorier kräver en Data Management\-licens med Tableau Catalog aktiverat och kan kopplas till samma typer av resurser som andra dataetiketter kan. Etiketter med anpassade kategorier visas dock inte för resurser nedströms på det sätt som datakvalitetsvarnings- och känslighetsetiketter gör.

Obs! Om du är administratör och vill skapa anpassade kategorier och etiketter finns det mer information i [Hantera dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels_manage.htm).

## Koppla etiketter med anpassade kategorier till en resurs

Obs! Från och med Tableau Cloud från februari 2024 och Tableau Server 2024.2 lägger du till och tar bort etiketter med anpassade kategorier med hjälp av den sammanslagna dialogrutan Dataetiketter i stället för olika dialogrutor för olika etiketter. Mer information om dialogrutan Dataetiketter finns i [Dialogrutan Dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels.htm#data-labels-dialog).

Så här kopplar du en etikett med en anpassad kategori till en resurs:

### I Tableau Cloud och Tableau Server 2024.2 och senare

1. Sök efter eller navigera till resursen. Stegen varierar beroende på vilken typ av resurs du vill lägga till etiketten för:
    - Datakälla eller virtuell anslutning – på sidan Utforska väljer du Alla datakällor eller Alla virtuella anslutningar.
    - Virtuell anslutningstabell – på sidan Utforska väljer du Alla virtuella anslutningar och väljer den virtuella anslutning som innehåller den virtuella anslutningstabellen du vill certifiera. Välj sedan den virtuella anslutningstabellen.
    - Databas eller tabell – navigera till databasen eller tabellen på sidan Utforska. Du kan också gå till sidan Externa resurser och välja Databaser och filer eller Tabeller och objekt.
    - Kolumn – navigera till tabellen på sidan Utforska. Du kan också gå till sidan Externa resurser, välja Tabeller och objekt och navigera till tabellen. Leta sedan upp kolumnen i listan.
2. Välj åtgärdsmenyn (…) bredvid resursen och välj sedan Dataetiketter > Alla dataetiketter.
3. Välj den lodräta fliken till vänster i dialogrutan som motsvarar den anpassade etikettkategorin. Om du vet vad den etikett du vill ha heter kan du också söka efter den längst upp i dialogrutan.
4. Markera kryssrutan bredvid de etiketter som du vill koppla till resursen.
5. Om du vill kan du ange ett meddelande som ska visas för användarna. Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. Om du vill visa textformateringstips håller du muspekaren över informationsikonen (i) ovanför knappen Spara.
6. Upprepa steg 3 till 5 för varje etikett som du vill lägga till.
7. Välj Spara.  
    ![Dialogrutan Dataetiketter med fliken Anpassad kategori](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_data_labels_dialog_custom_category.png)

### I Tableau Server 2023.3

1. Välj åtgärdsmenyn (…) bredvid resursen och välj sedan Dataetiketter > Fler dataetiketter.
2. Välj listrutan Etiketter. Etikettnamnen är ordnade efter etikettkategori och du kan bläddra igenom dem.  
    ![Välja en etikett i dialogrutan Fler dataetiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_custom_category_add_1_246.png)
3. Välj etiketten som ska kopplas och därefter Lägg till bredvid listrutan Etiketter. Etiketten visas i listan Tillämpade etiketter till höger i dialogrutan.
4. Om du vill lägga till ett valfritt etikettmeddelande för den aktuella resursen väljer du pennan i kolumnen Meddelanden (valfritt) och därefter Spara.  
    ![Lägga till ett meddelande i dialogrutan Fler dataetiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_custom_category_add_2_246.png)
5. Upprepa steg 2 till 5 för varje etikett som du vill lägga till.
6. Stäng dialogrutan när du är klar med att lägga till etiketter. (Välj X i dialogrutans övre högra hörn eller välj något utanför dialogrutan för att stänga den.)

## Ta bort etiketter med anpassade kategorier från en resurs

Obs! Från och med Tableau Cloud från februari 2024 och Tableau Server 2024.2 lägger du till och tar bort etiketter med anpassade kategorier med hjälp av den sammanslagna dialogrutan Dataetiketter i stället för olika dialogrutor för olika etiketter. Mer information om dialogrutan Dataetiketter finns i [Dialogrutan Dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels.htm#data-labels-dialog).

Så här tar du bort en etikett med en anpassad kategori från en resurs:

### I Tableau Cloud och Tableau Server 2024.2 och senare.

1. Sök efter eller navigera till resursen. Stegen varierar beroende på vilken typ av resurs du vill lägga till etiketten för:
    - Datakälla eller virtuell anslutning – på sidan Utforska väljer du Alla datakällor eller Alla virtuella anslutningar.
    - Virtuell anslutningstabell – på sidan Utforska väljer du Alla virtuella anslutningar och väljer den virtuella anslutning som innehåller den virtuella anslutningstabellen du vill certifiera. Välj sedan den virtuella anslutningstabellen.
    - Databas eller tabell – navigera till databasen eller tabellen på sidan Utforska. Du kan också gå till sidan Externa resurser och välja Databaser och filer eller Tabeller och objekt.
    - Kolumn – navigera till tabellen på sidan Utforska. Du kan också gå till sidan Externa resurser, välja Tabeller och objekt och navigera till tabellen. Leta sedan upp kolumnen i listan.
2. Välj åtgärdsmenyn (…) bredvid resursen och välj sedan Dataetiketter > Alla dataetiketter.
3. Välj den lodräta fliken till vänster i dialogrutan som motsvarar den anpassade etikettkategorin. Du kan också använda den lodräta fliken Valda etiketter för att visa alla etiketter som är kopplade till resursen. Om du vet vad den etikett du vill ha heter kan du också söka efter den längst upp i dialogrutan.
4. Avmarkera kryssrutan bredvid de etiketter som du vill ta bort från resursen.
5. Upprepa steg 3 och 4 för varje etikett som du vill ta bort.
6. Välj Spara.

### I Tableau Server 2023.3

1. Välj åtgärdsmenyn (…) bredvid resursen och välj sedan Dataetiketter > Fler dataetiketter.
2. I delen Tillämpade etiketter i dialogrutan väljer du papperskorgen på raden för etiketten som du vill ta bort.  
    ![Ta bort en etikett i dialogrutan Fler dataetiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_custom_category_remove_246.png)
3. Upprepa steg 2 för varje etikett som du vill ta bort.
4. Stäng dialogrutan när du är klar med att ta bort etiketter. (Välj X i dialogrutans övre högra hörn eller välj något utanför dialogrutan för att stänga den.)

## Var visas etiketter med anpassade kategorier?

Anpassade etiketter visas för resurser när du navigerar i Tableau Cloud och Tableau Server.

![Etiketter med anpassade kategorier visas på tabellsidan](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_custom_category_masthead.png)

I webbredigering kan du välja en datakälla eller en kolumn och sedan välja Kataloginformation för att se alla dess etiketter.

Till skillnad från kvalitetsvarnings- och känslighetsetiketter visas inte etiketter med anpassade kategorier nedströms från resurser som de är kopplade till. Anta till exempel att din organisation har en anpassad etikettkategori med namnet ”Avdelning”, som en anpassad etikett med namnet ”Försäljning” tillhör. Om du kopplar etiketten ”Försäljning” till en tabell som heter ”Order” visas etiketten bara i tabellen ”Order” och inte i arbetsböcker nedströms från den.

## Vem kan lägga till anpassade kategorietiketter?

För att kunna lägga till en etikett med en anpassad kategori för en resurs (eller för att ta bort en från en resurs) måste du antingen

- vara server- eller platsadministratör eller
- ha kapaciteten att skriva över resursen.

## Anpassa en etikett med en anpassad kategori

Mer information om hur administratörer kan skapa eller redigera anpassade kategorier och etiketter som visas i dialogrutan Fler dataetiketter finns i [Hantera dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels_manage.htm).