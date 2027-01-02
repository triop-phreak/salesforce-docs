---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b835c17ac6119f510b5174a73aed4a0e7171e4f623f6e8d2f22080995c22e96c
title: Skaffa information om fält och blad i en arbetsbok
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46cb87131b888bbf20e32555a6a8eb66c63b15649dbe66465cde4cbe402a5ce8
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skaffa information om fält och blad i en arbetsbok

När du vill se detaljer om de element som används i en visualisering väljer du menyn **Arbetsblad** och klickar sedan på **Beskriv blad**.

Om du vill ha mer information om ett fält (till exempel dataroll, datatyp, domän, aggregering, beräkningsformel) klickar du på **Beskrivning** i snabbmenyn i fönstret **Data** . Du kan sedan dela dessa detaljer med någon annan genom att kopiera sammanfattningstexten.

**Obs!** Relaterad information finns i de här blogginläggen från Tableau Visionaries Ryan Sleeper (PlayfairData) och Bridget Cogley (TableauFit): [3 Ways the Describe Feature Can Help You Use Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) (Tre sätt som du har nytta av beskrivningsfunktionen för att använda Tableau) och [10 Intro Tips to Tableau When You’re Handed Someone Else’s Workbooks](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/) (Tio introduktionstips om Tableau för när du får någon annans arbetsböcker).

## Visa bladinformation

Klicka på Arbetsblad > Beskriv blad när du redigerar en visualisering för att visa en beskrivning av arbetsboken, datakällan, fälten eller layouten för det aktuella arbetsbladet. Den här sammanfattningen innehåller texten på första raden, men tillhandahåller annan viktig sammanfattningsinformation. Du kan sedan kopiera och klistra in den här informationen i andra program.

![Beskriv ett kalkylblad via fliken Arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/describesheet.gif)

**Obs**! Om du har aktiverat trendlinjer innehåller dialogrutan Beskriv blad information om trendlinjemodellen. Du hittar mer information i [Bedöma signifikans hos trendlinje](https://help.tableau.com/current/public/desktop/sv-se/trendlines_add.htm#significance). Om du har aktiverat prognos innehåller dialogrutan Beskriv blad information om uppskattade data. Mer information finns i [Prognosbeskrivningar](https://help.tableau.com/current/public/desktop/sv-se/forecast_describe.htm).

## Visa fältinformation

När du klickar på Beskriv i snabbmenyn för ett fält i rutan Data kan du visa en beskrivning av arbetsboken, datakällan, fälten och layouten för det aktuella arbetsbladet. Den här sammanfattningen innehåller texten på första raden, men tillhandahåller annan viktig sammanfattningsinformation. Du kan sedan kopiera och klistra in den här informationen i andra program.

![Beskriv ett fält i rutan Data.](/tableau/current/sv-se/public/desktop/sv-se/Img/describefield.gif)

## Hitta ett fält i rutan Data

Utifrån ett fält i en vy kan du enkelt hitta samma fält i rutan Data. Det kan vara praktiskt när du behöver arbeta med ett visst fält i en lång lista med fält eller när flera fält har likartade namn.

Så här hittar du ett fält i rutan Data:

1. Högerklicka på fältet i vyn för att öppna listrutemenyn.
2. Välj **Sök i rutan Data**.

Fältet i rutan Data framhävs på samma sätt som när du klickar på det.

![listrutemenyn för fältet Genre och samma fält framhävt i rutan Data](/tableau/current/sv-se/public/desktop/sv-se/Img/inspectdata_find-in-data-pane.png)