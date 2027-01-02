---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c72b956fbaecaab4b3d903d8a5c262eee097ba22c0578b5382fa80617390cca
title: Öka och minska detaljnivån i hierarkin för en flerdimensionell datakälla
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6206b1985188478c9afb4216ca26973a8bb3f999773fd99e63291aa791a620a6
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Öka och minska detaljnivån i hierarkin för en flerdimensionell datakälla

**Obs!** Följande gäller bara vissa flerdimensionella datakällor.

Flerdimensionella datakällor innehåller hierarkier. Ett av de smidigaste sätten att navigera genom hierarkier på är att öka eller minska detaljnivån. Om du till exempel synar de totala försäljningssummorna för olik år kan du sedan öka detaljnivån och visa försäljning för alla de enskilda månaderna varje år. Om du synar de totala försäljningssummorna för alla månader kan du minska detaljnivån och visa försäljningen för varje år.

## Hierarkier i flerdimensionella datakällor

**När du är ansluten till flerdimensionella datakällor kan du inte skapa eller anpassa hierarkier i Tableau.** Hierarkier måste skapas i kuben **innan** du ansluter den till Tableau.

Hierarkier visas med följande ikon i rutan Data: ![cube\_hierarchy1.png](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy1.png)

Nedan ser du ett exempel på en hierarki:

![Utökad hierarki för Produktkategorier med produktkategorier, underkategorier och produktnamn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy2.1.png)

**Obs!** Du kan endast minska eller öka detaljnivån i fält som är del av hierarkin.

## Minska eller öka detaljnivån för **alla** dimensionsmedlemmar i en hierarki

Minska eller öka detaljnivån för alla dimensionsmedlemmar i en hierarki:

- På någon av hyllorna Kolumner eller Rader, eller på kortet Markeringar, klickar du på plustecknet (+) på ett fält för att öka detaljnivån, eller på minustecknet (-) för att minska detaljnivån.
    
    ![ Minska eller öka detaljnivån för alla dimensionsmedlemmar i en hierarki.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy5.gif)

## Minska eller öka detaljnivån för enskilda dimensionsmedlemmar i en hierarki

Minska eller öka detaljnivån för enskilda dimensionsmedlemmar i en hierarki:

- Högerklicka på ett tabellhuvud och välj Öka detaljnivån eller Minska detaljnivån.
    
    ![Minska eller öka detaljnivån för enskilda dimensionsmedlemmar i en hierarki.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy6.gif)
    
    Detta kallas ofta icke-enhetlig ökad detaljnivå, eftersom du endast exponerar de berörda medlemmarna i stället för att exponera alla medlemmar i en given nivå.
    
    Till exempel kan du se skillnaden mellan ökad detaljnivå för alla dimensionsmedlemmar och ökad detaljnivå för enskilda dimensionsmedlemmar nedan.
    
    **Enskild dimensionsmedlem: Cyklar**
    
    ![En tabell som visar försäljningsbelopp kategoriserade efter produktkategorier och underkategorier.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy3.png)
    
    **Alla dimensionsmedlemmar**
    
    ![En tabell som visar försäljningsbelopp kategoriserade efter produktunderkategorier.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cube_hierarchy4.png)

En anledning till att använda en icke-enhetlig ökad detaljnivå är om din datakälla har en ojämn hierarki (asymmetrisk layout). Det kan också hända att du bara vill visa de underordnade elementen för den berörda medlemmen.

**Obs!** Ökad och minskad detaljnivå leder till att data filtreras.