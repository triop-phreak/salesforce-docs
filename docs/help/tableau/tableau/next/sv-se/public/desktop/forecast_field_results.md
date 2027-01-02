---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 798c10d91b64812a2f349a5c2f8dadb43af40941bc8506d5f8c97369006d4cf8
title: Prognostisera fältresultat
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/forecast_field_results.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/forecast_field_results.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8148938a9361e7d385bcb434e1461ae0394af97fc103404c4c6e9c7f7a727d4
description: Understand the forecast result types you can display in a view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Prognostisera fältresultat

Tableau erbjuder flera olika typer av prognosresultat. Högerklicka (kontroll-klicka på Mac) på mätvärdesfältet, välj **Prognosresultat** och sedan ett av alternativen, för att se dessa resultattyper i vyn.

Alternativen är:

- Faktisk och prognos – visar det faktiska datumet förlängt med prognostiserade data.
- Trend – visar prognosvärdet med säsongskomponenten borttagen.
- Precision – visar prognosen för intervallavståndet från prognosvärdet för den konfigurerade förtroendenivån.
- Precision % – visar precisionen som en procentsats av prognosvärdet.
- Kvalitet – visar kvaliteten på prognosen på en skala från 0 (sämst) till 100 (bäst). Detta mätvärde skalas som MASE, baserat på MASE (genomsnittligt absolut skalat fel) för prognosen, vilket är förhållandet mellan prognosfel och felen i en naiv prognos som antar att värdet för den aktuella perioden är detsamma som värdet för nästa period. Den faktiska ekvationen som används för kvalitet är:
    
    100 \* MAX(1 - MASE, 0)
    
    Kvaliteten för en naiv prognos skulle vara 0. Fördelen med MASE-mätvärdet framför den vanligare MAPE är att MASE definieras för tidsserier som innehåller noll, medan MAPE inte gör det. Dessutom väger MASE olika fel lika mycket medan MAPE väger positiva och/eller extrema fel tyngre.
- Övre prognosintervall – Visar ett konfidensintervall på 90, 95 eller 99 över prognosvärdet (om konfidensintervallet är 90 kommer det sanna framtida värdet alltså att ligga över det övre prognosintervallet i 10 % av fallen), om man antar en modell av hög kvalitet. Konfidensintervallets procentsats styrs av inställningen för prognosintervall i dialogrutan Prognosalternativ. Se [Konfigurera prognosalternativ](https://help.tableau.com/v0.0/public/desktop/sv-se/forecast_options.htm).
- Lägre prediktionsintervall – visar 90, 95 eller 99 förtroendenivåer under prognosvärdet. Det faktiska intervallet kontrolleras av inställningen för prediktionsintervallet i dialogrutan Prognosalternativ.
- Indikator – visar strängen **Faktisk** för rader som redan fanns på arbetsbladet när prognosen var inaktiv och **Uppskattning** för rader som har lagts till efter att prognosen aktiverades.
- Ingen – visar inte prognosdata för det här mätvärdet.

Prognosbeskrivningens information ingår även i arbetsbladets beskrivning. Se [Skaffa information om fält och blad i en arbetsbok](https://help.tableau.com/v0.0/public/desktop/sv-se/inspectdata_describe.htm).

## Prognostisera ett nytt mätvärde

När du lägger till ett nytt mätvärde i en visualisering som redan har aktiverat prognoser försöker Tableau förutse framtida värden.

## Ändra typen av prognosresultat

Högerklicka (kontroll-klicka på Mac) på mätvärdesfältet, välj Prognosresultat och sedan en resultattyp, för att ändra typen av prognosresultat för en åtgärd.

![En listrutemeny med alternativ för att redigera typen av prognosresultat.](/tableau/next/sv-se/public/desktop/sv-se/Img/forecast_results_type.png)