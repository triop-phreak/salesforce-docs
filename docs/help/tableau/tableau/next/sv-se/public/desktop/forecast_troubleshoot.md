---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a923038e703af2cdc6b91f79d3ae11a361fc3ff15cba13215cc77115ad7d5b01
title: Felsöka prognostisering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9be12a4ff181a6576cf6362f27d6c558977ab0d3dad6224b36922a6eb2b90066
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka prognostisering

Det här ämnet diskuterar vissa problem som kan uppstå när du använder prognoser i Tableau.

## Prognoser med null-värde

En prognos med null-värde händer när du använder prognoser och ändrar vyn på ett sätt som är inkompatibelt med prognosen. Den mest uppenbara indikationen på att du har en prognos med null-värde är att ingen prognosdata visas i vyn och texten Ingen prognos visas. Hovra med muspekaren över det här meddelande för att se varför Tableau inte kan skapa en prognos:

![En prognos kan inte beräknas eftersom alternativet Fyll i saknade värden med nollor inte har valts.](/tableau/next/sv-se/public/desktop/sv-se/Img/forecast_null_indicator2.png)

En annan indikation är att fältet Prognosindikator på kortet Markeringar visar faktiska värden, men inga uppskattade värden:

![En blå kvadrat representerar de faktiska värdena i en prognosindikator.](/tableau/next/sv-se/public/desktop/sv-se/Img/forecast_null_indicator.png)

Du kan diagnostisera en prognos med null-värde genom att öppna dialogrutan Beskriv prognos via menyn Analys (**Analys** > **Prognos** > Beskriv prognos) för att se felmeddelandet. Se sedan [Lösa prognostiseringsfel](https://help.tableau.com/v0.0/public/desktop/sv-se/forecast_resolve_errors.htm) för en föreslagen lösning.

Tableau visar också felmeddelandet i dialogrutan Prognosalternativ (**Analys** > **Prognos** > Prognosalternativ).

Då en prognos inte kan bearbetas för en tidsserie med datumvärden som är null i mitten, kan åtgärder som filtrerar data, antingen explicit eller implicit, utlösa en prognos med null-värde. Kommandona Behåll endast och Utesluta på verktygstipsen är exempel på åtgärder som kan filtrera data implicit – i vissa fall tas dessa kommandon bort när en prognos visas. Om du till exempel har en tidsserie med försäljningar för varje kvartal från 2008 till 2012 och exkluderar försäljningsvärdet för andra kvartalet 2010 får du en prognos med null-värde då tidsserien inte är kontinuerlig. Om du istället utesluter första kvartalet 2008 har du kortat ned tidsserien men den förblir kontinuerlig. En giltig prognos är därför fortfarande möjlig.