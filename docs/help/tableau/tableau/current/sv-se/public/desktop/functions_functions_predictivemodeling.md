---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf88392bebc8ad291e09d6a9f7bee8db4438e5652e1b6c5508542eb1e0fa867a
title: Funktioner för prediktiv modell
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_functions_predictivemodeling.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_functions_predictivemodeling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 301d3edfbd090eba1c4574d4c7518e0e18e7abcf1a7c10f8ca73d8a02e940b56
description: Reference for predictive modeling functions MODEL_PERCENTILE and MODEL_QUANTILE.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Funktioner för prediktiv modell

Den här artikeln introducerar prediktiva modelleringsfunktioner och deras användning i Tableau. Den visar också med ett exempel hur du skapar tabellberäkningar med hjälp av prediktiva modelleringsfunktioner.

## Varför använda prediktiva modelleringsfunktioner

Med prediktiva modelleringsfunktioner kan du snabbt generera förutsägelser som kan ändras, visualiseras och exporteras som data med hjälp av [tabellberäkningar](https://help.tableau.com/sv-se/current/pro/desktop/sv-se/calculations_tablecalculations.htm).

Innan kan du ha behövt integrera Tableau med R och Python för att utföra avancerade statistiska beräkningar och visualisera dem i Tableau. Nu kan du välja mål och prediktorer genom att uppdatera variablerna och visualisera flera modeller med olika kombinationer av prediktorer. Data kan filtreras, aggregeras och transformeras vid alla detaljnivåer där indata och förutsägelser automatiskt omberäknas för att matcha indata i vyn.

Mer Information om prediktiva modelleringsfunktioner i Tableau finns i [Så fungerar funktioner för prediktiva modeller i Tableau](https://help.tableau.com/current/public/desktop/sv-se/predictions_overview.htm)

## Funktioner för prediktiv modellering i Tableau

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Returnerar sannolikheten (mellan 0 och 1) att det förväntade värdet är mindre än eller lika med den observerade markeringen, definierad av måluttrycket och andra prediktorer. Det här är funktionen för a-posteriori-fördelning, även kallad kumulativ fördelningsfunktion.</td></tr><tr><td>Exempel</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_QUANTILE(
						<br>model_specification (optional), 
						<br>quantile, 
					    <br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Returnerar ett numeriskt målvärde inom det troliga intervallet, som definieras i måluttrycket och andra prediktorer, i en angiven kvantil. Det här är a-posteriori-kvantilen.</td></tr><tr><td>Exempel</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

## Skapa en förutsägelseberäkning

Följ stegen nedan för att läsa hur du skapar en enkel förutsägelseberäkning med hjälp av funktionen MODEL\_QUANTILE. För ett mer detaljerat exempel, se [Exempel – analysera den förväntade livslängden för kvinnor med funktioner för prediktiv modellering](https://help.tableau.com/current/public/desktop/sv-se/predictions_example.htm)

### Steg 1: Skapa en visualisering

1. I Tableau Desktop ansluter du till den sparade datakällan **Urval - Superstore**, som ingår i Tableau.
2. Navigera till ett arbetsblad.
3. Från **Data**\-fönstret drar du dimensionen Beställningsdatum till hyllan Kolumner.
4. Öppna snabbmenyn för mätvärdet för att ändra nivå till Månad och År:
    
    ![En listrutemeny som visar olika alternativ för datumformatering.](/tableau/current/sv-se/public/desktop/sv-se/Img/predict-pill-list-level.png)
5. Dra Försäljning till hyllan Rader.

### Steg 2: Skapa det beräknade fältet

1. Klicka för att Öppna menyn Analys längst upp och välj sedan Skapa beräknat fält.
2. Gör följande i beräkningsredigeraren:

- Namnge beräkningen: **Förutsäg försäljningsmedian.**
- Ange följande formel:
    
    MODEL\_QUANTILE(0.5, SUM(\[Sales\]),ATTR(DATETRUNC('month', \[Order Date\])))
    
    Kom ihåg: Funktionen MODEL\_QUANTILE tar en given kvantil och förutsäger värden baserat på de prediktorer du matar in.
    
    Vi går igenom det:
    
    - I det här fallet är kvantilen = 0,5, vilket förutser medianen.
    - Vi vill förutsäga försäljning så måluttrycket är SUM(\[Försäljning\]).
    - Vi vill basera förutsägelsen på tidigare prestanda så vi inkluderar datum som en prediktor, vilket är det sista argumentet i beräkningen.

4. Klicka på OK när du är klar.

Prognosberäkningen läggs nu till som ett beräknat fält i rutan Data.

### Steg 3: Lägg till prognosberäkningen i vyn

1. Dra prognosberäkningen till hyllan Rader till höger om SUM(Försäljning).
2. Högerklicka (Ctrl-klicka på Mac) på mätvärdet och välj Dubbel axel.
3. Justera de två axlarna i ett dubbelaxeldiagram som använder samma skala genom att högerklicka (Ctrl-klicka på Mac) på den sekundära axeln, i det här fallet Förutsäg medianförsäljning och välj Synkronisera axel. Detta justerar skalan på de två axlarna.

![Ett linjediagram som jämför beräknad medianförsäljning med faktisk försäljning från 2017 till 2021.](/tableau/current/sv-se/public/desktop/sv-se/Img/viz-with-prediction.png)

Svårare än så är det inte. Se hur du kan utöka en datumaxel och förutsäga framtiden genom att läsa [Funktioner för prediktiv modellering i tidsserievisualiseringar](https://help.tableau.com/current/public/desktop/sv-se/predictions_future.htm).

## Regler för förutsägelseberäkningar

- Du kan inte blanda aggregerade och ej aggregerade argument. Om måluttrycket är ett aggregat så måste prediktorn också vara det.
- Funktionerna används bäst för att förutsäga värden för enskilda poster, i visualiseringar där varje markering representerar en diskret entitet som en person, en produkt, en försäljning osv.
- Funktionerna används bäst för att förutsäga värden för aggregerade måluttryck med SUM och COUNT.
- Funktionerna rekommenderas inte för att förutsäga värden för aggregerade måluttryck med AVG, MEDIAN, MIN eller MAX.
- Funktionerna ska använda prediktorer som har samma detaljnivå eller högre som visualiseringen.