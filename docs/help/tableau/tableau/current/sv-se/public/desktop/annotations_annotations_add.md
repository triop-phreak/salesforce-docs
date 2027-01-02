---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35e3aacde0eff468d26dcb53888dad76dc4016b08248e5227ceab3a356bec9e6
title: Lägga till kommentarer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4a700e725795875d667874d8e34b26f9b5d1e3210578b02dc79a48667169ad6
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till kommentarer

Du kan lägga till kommentarer i en visualisering för att märka ut en specifik markering, en specifik punkt, till exempel en plats på en karta, eller i ett område, såsom ett kluster av spridda markeringar.

**Obs!** I webbredigering kan du skapa och ta bort kommentarer genom att högerklicka på vyn (i ett arbetsblad eller en instrumentpanel) och därefter välja kommentar för punkten eller markeringen. Högerklicka på kommentaren igen om du vill redigera eller ta bort den. Det går för närvarande inte att formatera och flytta kommentarer på webben.

Om du vill lägga till och formatera andra textelement i en visualisering läser du [Formatera enskilda delar av vyn](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_titlecaption.htm).

## Lägga till en kommentar

Så här lägger du till en kommentar i din visualisering:

1. Högerklicka (Kontroll-klicka på Mac) på en datapunkt eller en plats i visualiseringen där du vill lägga till en kommentar i ett arbetsblad och välj Kommentera. Därefter väljer du vilken typ av kommentar du vill lägga till.
    
    Det finns tre typer av kommentarer i Tableau:
    
    - Markering – Välj det här alternativet om du vill lägga till en kommentar som är kopplad till den valda markeringen. Det här alternativet är bara tillgängligt om en datapunkt (markering) har valts.
    - Punkt – Välj det här alternativet om du vill kommentera en specifik punkt i vyn.
    - Område – Välj det här alternativet för att kommentera ett område i visualiseringen, till exempel ett kluster av utstickare eller en målregion.
2. Skriv in den text du vill visa i kommentaren, i dialogrutan Redigera kommentar som öppnas.  
      
    Infoga dynamiska variabler i kommentarstexten med menyn Infoga. Kommentaren kan till exempel visa datavärden som uppdateras när underliggande data ändras. De dynamiska variabler som finns tillgängliga beror på om du kommenterar en markering, en punkt eller ett område.
3. Klicka på OK när du är klar.
    
    Visualiseringen uppdateras med din kommentar.
    
    ![Processen för att kommentera en markering.](/tableau/current/sv-se/public/desktop/sv-se/Img/annotate1.gif)

## Redigera en kommentar

Så här redigerar du en kommentar:

1. Högerklicka (Kontroll-klicka på Mac) på kommentaren i visualiseringen och välj Redigera.
2. Redigera kommentarstexten, i dialogrutan Redigera kommentar som öppnas, och klicka sedan på **OK**.
    
    ![Processen för att redigera en markeringskommentar.](/tableau/current/sv-se/public/desktop/sv-se/Img/annotate2.gif)

## Omorganisera en kommentar

När du har lagt till en kommentar kan du flytta runt den, ändra storlek på den, justera linjen och flytta på texten. Varje typ av kommentar kan omorganiseras och ändras på olika sätt. I det här avsnittet diskuteras vi omorganisering, storleksändring och innehållsändring för alla typer av kommentarer.

Markeringskommentar

När du väljer en markeringskommentar markeras brödtexten och linjen och flera handtag för storleksändring visas. Använd dessa handtag för att ändra storleken på brödtext och linje.

![Handtag för storleksändring för vald kommentar.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark1.png)

#### Flytta om brödtexten

- Klicka på och dra kommentaren till en ny position.
    
    ![Handtag för storleksändring för vald kommentar.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark2.png)

#### Ändra storlek på brödtexten

- Klicka på handtaget för storleksändring av brödtexten och dra det åt vänster och höger. Texten och höjden justeras automatiskt för att passa.
    
    ![Handtag för storleksändring för vald kommentar som dras åt vänster eller höger.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark4.png)

#### Ändra storlek på linjen

- Klicka på handtaget för storleksändring av linjen och dra i det ![Texthandtag.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark5.png)
    
    ![En vald kommentar vars storlek ändras.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark6.png)

Punktkommentarer

En punktkommentar markerar en specifik punkt i vyn, till exempel en referenslinje eller ett värde på en axel. Punktkommentarer visas som text med en linje. När du väljer en punktkommentar visas flera handtag för storleksändring. Använd dessa handtag för att flytta om och ändra storleken på brödtext och linje.

![En visualisering med en punktkommentar.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_point1.png)

#### Flytta om brödtexten:

- Klicka på och dra kommentaren till en ny position. När du flyttar på brödtexten ändras linjens storlek automatiskt, så att den fortsätter att peka på den specifika punkt som du har valt.
    
    ![Ikoner som visar hur en kommentar flyttas.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_point2.png)

#### Ändra storlek på brödtexten:

- Klicka på handtaget för storleksändring ![Handtag för storleksändring.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark3.png) och dra det åt vänster och höger. Texten och höjden justeras automatiskt för att passa.
    
    ![En textruta vars storlek ändras.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_point3.png)

#### Flytta på linjens slutpunkt:

- Klicka på linjens slutpunkt ![Handtag för storleksändring.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark3.png) och dra i den, så att den pekar på en ny plats.
    
    ![En textruta där linjens slutpunkt flyttas. ](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_point4.png)

Områdeskommentarer

En områdeskommentar är ett sätt att markera eller märka ut ett område i vyn. Områdeskommentarer är inte kopplade till någon särskild markering. I själva verket används dessa kommentarer ofta för att märka ut flera markeringar. När du väljer en områdeskommentar visas flera handtag för storleksändring och två texthandtag. Använd dessa handtag för att flytta om och ändra storleken på ruta och text.

![Ett punktdiagram med en röd kantlinje som markerar en grupp datapunkter.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_area1.png)

#### Flytta om rutan

- Klicka på rutan med den valda kommentaren och dra den till en ny position.

![Ett diagram med en områdeskommentar som markerar en grupp datapunkter.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_area2.png)

#### Ändra storlek på rutan

- Klicka på ett av handtagen för storleksändring av rutan och dra i det ![Handtag för storleksändring.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark3.png)

![Ett punktdiagram med en röd kantlinje som markerar en grupp datapunkter, där handtaget i det nedre högra hörnet är det som används för att ändra storlek.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_area3.png)

#### Flytta om texten

- Klicka på texthandtaget i mitten ![Texthandtag.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark5.png) och dra det till en ny position.

![Ett punktdiagram med en röd kantlinje som markerar en grupp datapunkter, där handtagen på kantlinjen visar var du kan dra för att ändra storlek.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_area4.png)

#### Ändra storlek på textbredden

- Klicka på det högra texthandtaget ![Texthandtag.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_mark5.png) och dra det åt vänster och höger. Texthöjden justeras automatiskt för att passa bredden.

![Ett punktdiagram med en röd kantlinje som markerar en grupp datapunkter, där rutans kant dras åt höger för att ändra dess storlek.](/tableau/current/sv-se/public/desktop/sv-se/Img/resize_area5.png)

## Formatera kommentarer

Du kan ändra texten, brödtexten och linjen i en kommentar. Du kan till exempel ange om brödtexten ska ha en ruta, en enkel kant eller inte visas alls. Dessutom kan du ange om linjerna på markerings- och punktkommentarer ska sluta med en pil, en punkt eller en enkel linje.

**Så här formaterar du kommentarer:**

1. Välj en eller flera kommentarer, högerklicka (Kontroll-klicka på Mac) på en av de valda kommentarerna och välj sedan Format.
    
    Rutan Format öppnas på arbetsytans vänstra sida, över rutan **Data**.
2. I rutan Format använder du listrutorna för att ange teckensnittsegenskaper, textjustering, linjestil och skuggning.
    
    ![Processen för att redigera en markeringskommentar.](/tableau/current/sv-se/public/desktop/sv-se/Img/annotate3.gif)

## Ta bort en kommentar

För att ta bort kommentarer från visualiseringen:

1. Välj en eller flera kommentarer i visualiseringen.
2. Högerklicka (Kontroll-klicka på Mac) på en av de valda kommentarerna och välj Ta bort.

## Se även

[Visa, dölj och formatera markeringsetiketter](https://help.tableau.com/current/public/desktop/sv-se/annotations_marklabels_showhideworksheet.htm)