---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 823a88175bb6ba6d8b5d8306669171e57f7af68cefe89270c1c5500a97ce6cc5
title: Skapa ett cirkeldiagram
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f56d7c1f8940f2a0886b115f98fc5c15e3efd6dee95731d8fde162226acd5ed2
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

![Stapeldiagram över vinst efter kategori](/tableau/next/sv-se/public/desktop/sv-se/Img/pie_1_10.0.png)5. Klicka på Visa mig i verktygsfältet och välj sedan diagramtypen cirkeldiagram. Cirkeldiagram har minst en dimension och ett eller två mätvärden. Aggregerade fält, såsom resultatkvot, bidrar inte till dessa krav.

![Menyn Visa mig visar flera diagramtyper](/tableau/next/sv-se/public/desktop/sv-se/Img/pie_2.png)

Tre saker händer när du klickar på cirkelikonen i Visa mig:

- Markeringstypen ändras till **Cirkel**.
- Mätvärdet **Vinst** som du placerade på hyllan **Kolumner**, och som hade aggregerats som SUM, flyttas till egenskapen **Storlek** och till egenskapen **Vinkel** på kortet Markeringar.
- Dimensionen **Kategori** som du placerade på hyllan **Rader** flyttas till egenskapen **Färg** på kortet Markeringar.

![Ett cirkeldiagram](/tableau/next/sv-se/public/desktop/sv-se/Img/pie_3_10.0.png)

Resultatet är en ganska liten cirkel. Så här gör du diagrammet större:

1. Gå till menyn Anpassa i verktygsfältet och välj Hela vyn.
2. Klicka på egenskapen **Storlek** på kortet Markeringar och dra skjutreglaget tills cirkeldiagrammet har önskad storlek.

12. Lägg till etiketter genom att dra dimensionen Kategori från rutan Data till Etikett på kortet Markeringar.

![Ett cirkeldiagram med etiketter för underkategorier.](/tableau/next/sv-se/public/desktop/sv-se/Img/pie_4.png)

**Obs!** Cirkeldiagram kan också användas som markeringstyp i en visualisering. Mer information finns i [Sektormarkering](https://help.tableau.com/v0.0/public/desktop/sv-se/viewparts_marks_marktypes.htm#PieMark).