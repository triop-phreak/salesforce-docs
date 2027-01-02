---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b31a10e3cd43a3c4918e963cadd325bdc7d834555ae5615b8ae1d2dec7b71076
title: Verktygsdimensioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d171103ee8b8955ce09b8cceaad8bd2d92a25b7899fbc814d127dd24908986b1
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Verktygsdimensioner

**Obs!** Följande gäller bara vissa flerdimensionella datakällor.

Oracle Essbase-databaser har ibland specialdimensioner som används för att modellera jämförande värden, som till exempel Faktiskt kontra Budgeterat eller Aktuellt år kontra Föregående år. Dessa dimensioner är verktygsdimensionerna och upprättas ofta som Scenario eller År. Som exempel visas medlemmarna av en Scenariodimension nedan.

![Ett vågrätt stapeldiagram som visar försäljningen för Gen2-scenarier efter faktiska värden, budgeterade värden, varians och variansprocent.](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension1.png)

I ovanstående vy ser du Faktisk försäljning, Budgeterad försäljning och så vidare. Men du kanske vill jämföra Faktisk försäljning med Budgeterad försäljning i ett jämförande stapeldiagram? I så fall måste du konfigurera Scenariodimensionen så att den används som verktygsdimension. När du ställer in en dimension som verktygsdimension kan du sedan ange vilka medlemmar av verktygsdimensionen som du ska använda för varje mätvärde i vyn. I exemplet nedan visas ett jämförande stapeldiagram över faktisk försäljning kontra budgeterad försäljning efter region.

![Ett vågrätt stapeldiagram som jämför försäljningen efter region.](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension2.png)

Du kan se att mätvärdet Försäljning används två gånger i vyn: en gång för att visa faktisk och en gång för att visa budgeterad.

**Använda dimensionen som verktygsdimension:**

1. Högerklicka på dimensionen i rutan Data och välj **Ställ in som verktygsdimension**.
    
    ![En meny med alternativet ”Ställ in som verktygsdimension” valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension3.png)
    
    Dimensionen i rutan Data (i det här exemplet Scenario) kan inte längre användas som ett dimensionsfält i vyn. Området Mätvärden och rutan Data indikerar att det finns en verktygsdimension (i det här exemplet indikerar (efter Scenario) verktygsdimensionen).
    
    ![Rutan Data med en scenariotabell och mätvärden efter scenario.](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension4.png)
2. Dra ett mätvärde till vyn.
3. Öppna fältmenyn för mätvärdet i vyn och välj den medlem av verktygsdimensionen som du vill fästa mätvärdet till.
    
    ![En meny med alternativ för fältet ”Försäljning” med markören över alternativet ”Budget”.](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension5.png)

**Ta bort en verktygsdimension:**

Öppna listrutemenyn högst upp i rutan Data och välj **Rensa verktygsdimension**.

![En snabbmeny för dimensioner med alternativet att rensa verktygsdimensionen (scenario).](/tableau/current/sv-se/pro/desktop/sv-se/Img/utility_dimension6.png)

När du tar bort verktygsdimensionen är mätvärden som hänvisar till den i vyn inte länge giltiga.