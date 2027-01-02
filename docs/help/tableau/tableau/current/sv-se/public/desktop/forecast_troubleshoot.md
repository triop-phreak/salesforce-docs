---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce7f59cc91ce865a294714f4a9b6150216e8f43c6d7cf9c5205d5600f7f292b1
title: Felsöka prognostisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d489e37c0350c77c1e8713c683144fcec2d746b03a7c1e6e2607f78c59d02107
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

![En prognos kan inte beräknas eftersom alternativet Fyll i saknade värden med nollor inte har valts.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast_null_indicator2.png)

En annan indikation är att fältet Prognosindikator på kortet Markeringar visar faktiska värden, men inga uppskattade värden:

![En blå kvadrat representerar de faktiska värdena i en prognosindikator.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast_null_indicator.png)

Du kan diagnostisera en prognos med null-värde genom att öppna dialogrutan Beskriv prognos via menyn Analys (**Analys** > **Prognos** > Beskriv prognos) för att se felmeddelandet. Se sedan [Lösa prognostiseringsfel](https://help.tableau.com/current/public/desktop/sv-se/forecast_resolve_errors.htm) för en föreslagen lösning.

Tableau visar också felmeddelandet i dialogrutan Prognosalternativ (**Analys** > **Prognos** > Prognosalternativ).

Då en prognos inte kan bearbetas för en tidsserie med datumvärden som är null i mitten, kan åtgärder som filtrerar data, antingen explicit eller implicit, utlösa en prognos med null-värde. Kommandona Behåll endast och Utesluta på verktygstipsen är exempel på åtgärder som kan filtrera data implicit – i vissa fall tas dessa kommandon bort när en prognos visas. Om du till exempel har en tidsserie med försäljningar för varje kvartal från 2008 till 2012 och exkluderar försäljningsvärdet för andra kvartalet 2010 får du en prognos med null-värde då tidsserien inte är kontinuerlig. Om du istället utesluter första kvartalet 2008 har du kortat ned tidsserien men den förblir kontinuerlig. En giltig prognos är därför fortfarande möjlig.