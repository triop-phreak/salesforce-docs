---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99d8459c8f092029dbb857f8b67e8d347b9b25335348b7d7c912a3822efcf212
title: Skapa ett paketerat bubbeldiagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 928ac6a3e4f3968a8a2b7b5564f9ca9cfd6e2af4ef1a05aa2d36ba0ffddd30e5
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett paketerat bubbeldiagram

Använd paketerade bubbeldiagram för att visa data i ett kluster av cirklar. Dimensionerna definierar de enskilda bubblorna och mäter storleken och färgen på de enskilda cirklarna.

De grundläggande byggstenarna för ett paketerat bubbeldiagram är följande:

- **Markeringstyp**: Cirkel
- **Detalj**: Dimension
- **Storlek**: Mätvärde
- **Färg**: Dimension eller Mätvärde
- **Etikett (valfritt)**: Dimension eller mätvärde

Så här skapar du ett bubbeldiagram som visar försäljnings- och vinstinformation för olika produktkategorier:

1. Anslut till Urval – Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Kategori till Kolumner. En horisontell axel visar produktkategorier.
3. Dra mätvärdet Försäljning till Rader. Mätvärdet sammanställs som en summa och en vertikal axel visas. Tableau bygger ett stapeldiagram, vilket är standard när det finns en dimension på hyllan Kolumner och ett mätvärde på hyllan Rader.
4. Klicka på Visa mig i verktygsfältet och välj sedan diagramtypen paketerade bubblor.
    
    ![Rutan Visa mig med flera alternativ för visualiseringstyp. Packade bubblor har valts och texten lyder ”För packade bubblor kan du prova 1 eller flera dimensioner, 1 eller 2 mätvärden”](/tableau/current/sv-se/public/desktop/sv-se/Img/bubbles_1.png)
    
    Tableau bygger det här paketerade bubbeldiagrammet:
    
    ![Bubbeldiagram med tre separata cirklar märkta med följande kategorier: möbler, kontorsmaterial och teknik.](/tableau/current/sv-se/public/desktop/sv-se/Img/bubbles_2_10.0.png)
5. Dra Region till Detalj på kortet Markeringar om du vill inkludera fler bubblor i vyn.
    
    ![Bubbeldiagram med fyra separata cirklar för var och en av följande kategorier: möbler, kontorsmaterial och teknik.](/tableau/current/sv-se/public/desktop/sv-se/Img/bubbles_3_10.0.png)

Sedan lägger vi till ytterligare ett informationsskikt i vyn.

1. Dra Vinst till Färg på kortet Markeringar:
    
    ![Bubbeldiagram med separata cirklar sorterade efter region – östra, centrala, södra och västra – för var och en av följande kategorier: möbler, kontorsmaterial och teknik. Bubblornas färg varierar för att spegla mätvärdet SUM(Vinst).](/tableau/current/sv-se/public/desktop/sv-se/Img/bubbles_4_10.0.png)
2. Dra Region till **Etikett** på kortet Markeringar för att klargöra vad varje bubbla representerar.
    
    ![Bubbeldiagram med fyra separata cirklar för var och en av följande kategorier: möbler, kontorsmaterial och teknik. Bubblornas färg varierar för att spegla mätvärdet SUM(Vinst).](/tableau/current/sv-se/public/desktop/sv-se/Img/bubbles_5_10.0.png)
    
    Bubblornas storlek visar försäljningen för olika regions- och kategorikombinationer. Bubblornas färg visar vinsten (ju mörkare blå färg, desto större vinst).
    
    Information om hur du formaterar markeringsetiketter finns i [Visa, dölj och formatera markeringsetiketter](https://help.tableau.com/current/public/desktop/sv-se/annotations_marklabels_showhideworksheet.htm).

Om du vill utveckla den här vyn ytterligare kan du redigera färgerna för Vinst för att visa negativ vinst i en annan färg. Du kan också skapa ett beräknat fält som visar vinst delat med försäljning (d.v.s. vinstmarginal) och sedan släppa det på Färg i stället för absolut vinst. Du hittar mer information i [Färgpaletter och effekter](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties_color.htm).