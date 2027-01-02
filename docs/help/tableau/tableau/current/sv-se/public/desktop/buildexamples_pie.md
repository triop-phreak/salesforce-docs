---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e6066dff68e861fe992a0f1018d5eb57ef1d761b46fa8a612c349e7f025ec5c
title: Skapa ett cirkeldiagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df3ea26f616e31c7e24894ffbaccc9e67dbf189d4dd8b83ce060a7d0e67c1911
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett cirkeldiagram

Använd cirkeldiagram för att visa andelar av en helhet. Bästa praxis är att bara använda cirkeldiagram med ett litet antal sektorer.

De grundläggande byggstenarna för ett cirkeldiagram är följande:

- **Markeringstyp**: Cirkel
- **Färg**: Dimension.
    - Varje medlem av dimensionen visas som en sektor eller trekantig kil i cirkeln. Använd helst en dimension med högst fem unika värden.
- **Vinkel**: Mätvärde. Egenskapen **Vinkel** visas på kortet Markeringar när markeringstypen är inställd på Cirkel.

Så här skapar du ett cirkeldiagram som visar hur olika produktkategorier bidrar till den totala vinsten:

1. Anslut till Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra mätvärdet Vinst till Kolumner och dra dimensionen Kategori till Rader.

I Tableau aggregeras mätvärdet Försäljning som en summa. Som standard visar Tableau ett stapeldiagram.

![Stapeldiagram över vinst efter kategori](/tableau/current/sv-se/public/desktop/sv-se/Img/pie_1_10.0.png)5. Klicka på Visa mig i verktygsfältet och välj sedan diagramtypen cirkeldiagram. Cirkeldiagram har minst en dimension och ett eller två mätvärden. Aggregerade fält, såsom resultatkvot, bidrar inte till dessa krav.

![Menyn Visa mig visar flera diagramtyper](/tableau/current/sv-se/public/desktop/sv-se/Img/pie_2.png)

Tre saker händer när du klickar på cirkelikonen i Visa mig:

- Markeringstypen ändras till **Cirkel**.
- Mätvärdet **Vinst** som du placerade på hyllan **Kolumner**, och som hade aggregerats som SUM, flyttas till egenskapen **Storlek** och till egenskapen **Vinkel** på kortet Markeringar.
- Dimensionen **Kategori** som du placerade på hyllan **Rader** flyttas till egenskapen **Färg** på kortet Markeringar.

![Ett cirkeldiagram](/tableau/current/sv-se/public/desktop/sv-se/Img/pie_3_10.0.png)

Resultatet är en ganska liten cirkel. Så här gör du diagrammet större:

1. Gå till menyn Anpassa i verktygsfältet och välj Hela vyn.
2. Klicka på egenskapen **Storlek** på kortet Markeringar och dra skjutreglaget tills cirkeldiagrammet har önskad storlek.

12. Lägg till etiketter genom att dra dimensionen Kategori från rutan Data till Etikett på kortet Markeringar.

![Ett cirkeldiagram med etiketter för underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/pie_4.png)

**Obs!** Cirkeldiagram kan också användas som markeringstyp i en visualisering. Mer information finns i [Sektormarkering](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm#PieMark).