---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd9e9a821108b4b11757832d4ca5bde9c4657b031e5b7c090733dc7386c3c7d2
title: Prognostisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 551a5e2c8f769828c1340a4e7fdfebe84a64fd05df92cc0079cef4a90c4133ac
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Prognostisering

Du kan lägga till en prognos i en vy när det finns minst en datumdimension och ett mätvärde i vyn. Om du är intresserad av prediktiv modellering, som också är tillgängligt i Tableau, bör du läsa [Så fungerar funktioner för prediktiva modeller i Tableau](https://help.tableau.com/current/public/desktop/sv-se/predictions_overview.htm).

Du aktiverar prognostisering genom att högerklicka (Ctrl-klicka på Mac) på visualiseringen och välja Prognos >Visa prognos eller välja Analys >Prognos >Visa prognos.

När det inte finns någon datumdimension kan du lägga till en prognos om det finns ett dimensionsfält i vyn som har heltalsvärden. Läs [Prognostisering när det inte finns något datum i vyn](https://help.tableau.com/current/public/desktop/sv-se/forecast_no_date.htm).

Du kan förutsäga kvantitativa tidsseriedata med exponentiella utjämningsmodeller i Tableau Desktop. Med exponentiell utjämning ges nyligen gjorda observationer relativt större vikt än tidigare observationer. Dessa modeller fångar upp utvecklingen eller säsongsvariationerna i dina data och extrapolerar dem till framtiden. Prognoserna är helt automatiska, men kan ändå konfigureras. Många prognosresultat kan bli fält i dina visualiseringar.

När en prognos visas syns framtida värden för mätvärdet intill de faktiska värdena.

## Begränsningar för prognostisering

Prognoser stöds inte för flerdimensionella datakällor. I Tableau Desktop stöds flerdimensionella datakällor endast i Windows.

Du kan publicera en vy som innehåller en prognos och se prognosen när du visar eller redigerar vyn på webben, men du kan inte ändra eller lägga till en prognos när du redigerar en vy på webben.

Dessutom kan du inte lägga till en prognos i en vy om den innehåller något av följande:

- Tabellberäkningar
- Uppdelade mätvärden
- Procentberäkningar
- Slutsummor eller delsummor
- Datumvärden med aggregering inställd på Exakt datum

## Andra artiklar i det här avsnittet