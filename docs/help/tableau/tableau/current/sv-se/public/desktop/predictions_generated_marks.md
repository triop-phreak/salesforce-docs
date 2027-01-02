---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84a803969e87c5b107ca70f0769a2b49b648e3521340e4e0dbe0ecde4ec1030a
title: Prediktiv modellering med genererade markeringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/predictions_generated_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/predictions_generated_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a029c8c9f5fe39cb801d847fbdbf0bc335cd45e608ff1a54eea3526da2271ec5
description: Use predictive modeling with generated marks to predict missing values.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Prediktiv modellering med genererade markeringar

Om du har använt Tableau ett tag har du säkert hört frasen ”dataförtätning”. Detta syftar på en process där markeringar genereras av Tableau och läggs till i vyn, fastän dessa markeringar inte stöds av poster i den underliggande datakällan. Detta kan utföras för att förlänga datumaxeln eller, om du arbetar med [funktioner för prediktiva modeller](https://help.tableau.com/current/pro/desktop/sv-se/predictions_overview.htm), för att visa prognoser.

**Titta på en video**: Titta på följande presentation från TC19 för en djupgående diskussion om dataförtätning: [You Did What to Your Data? A Deep Dive into Imputing and Densifying Data](https://tc19.tableau.com/learn/sessions/zen-master-you-did-what-your-data-deep-dive-imputing-and-densifying-data).

Läs mer: Läs följande blogginlägg om [dataförtätning](https://www.dataplusscience.com/DataDensification.html) från [Data Plus Science](https://www.dataplusscience.com/).

## Beräkna prognoser om saknade värden

Till exempel kanske du vill lägga till prognoser för framtida datum. Som standard visas inte [saknade värden](https://help.tableau.com/current/pro/desktop/sv-se/missing_values.htm) i Tableau, men du kan generera dessa markeringar genom följande steg:

1. Högerklicka (kontroll-klicka på Mac) på datumet eller klassrubriken.
2. Välj Visa saknade värden.
    
    ![fältsnabbmeny med Visa saknade värden valt](/tableau/current/sv-se/public/desktop/sv-se/Img/predict_densify1.png)

Men detta räcker inte för att du ska kunna göra prognoser för de markeringar som genererats. Om du har försökt att utföra en beräkning på dem (oavsett om det var en prognosberäkning eller inte) returnerade Tableau [null-värden](https://help.tableau.com/current/pro/desktop/sv-se/datafields_specialvalues.htm#null-numbers-and-dates-and-negative-values-on-log-axes). Detta var väntat eftersom de markeringarna baseras på saknade värden som inte finns.

Du kan göra prognoser på dessa saknade värden genom att öppna menyn Analys längst upp och sedan välja Härled egenskaper från saknade värden.

![Menyn Analys med Härled egenskaper från saknade värden valt](/tableau/current/sv-se/public/desktop/sv-se/Img/predict_densify2.png)

**Obs!** Som standard är Härled egenskaper från saknade värden inaktiverad, även när Visa saknade värden är aktiverad. Alla fält och axlar som kan expanderas med Visa saknade värden kan tillämpa den här inställningen.

## Exempel på prognoser för genererade markeringar

Nu ska vi utforska beteendet vidare. Vi jämför tre olika illustrationer som visar hur inställningarna Visa saknade värden och Härled egenskaper från saknade värden kan påverka visualiseringen, beroende på om en eller båda är aktiverade eller inaktiverade. Följ med genom att ladda ner följande arbetsbok från Tableau Public (på engelska): [Predictions on Missing Values](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictionsonMissingValues/ShowMissingValuesONInferProperitesfromMissingValuesON).

Vi har inkluderar prognoser med ATTR(DAY(\[Orderdatum\])) som prediktor. Det är inte den bästa prediktorn för dessa data (och ger otillräckliga prognoser), men för den här artikeln ger den en bra bild av Härled egenskaper från saknade värden.

Varje visualisering innehåller samma fyra mätvärden på hyllan Rader, enligt nedan:

- Rad 1: `SUM([Profit])`
- Rad 2: `RUNNING_SUM(SUM([Profit]))`
- Rad 3: `ATTR(DAY([Order Date]))`
- Rad 4: `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DAY([Order Date])))`

### Illustration 1

![Illustration 1](/tableau/current/sv-se/public/desktop/sv-se/Img/predict-infer1.png)

På bilden ovan är både Visa saknade värden och Härled egenskaper från saknade värden inaktiverade, vilket är standardinställningen i Tableau.

Du skulle se samma visualisering om Härled egenskaper från saknade värden var aktiverad och Visa saknade värden var inaktiverad. Det beror på att Härled egenskaper från saknade värden är beroende av att Visa saknade värden är aktiverad.

### Illustration 2

![Illustration 2](/tableau/current/sv-se/public/desktop/sv-se/Img/predict-infer2.png)

På bilden ovan är Visa saknade värden aktiverad och Härled egenskaper från saknade värden inaktiverad. Som standard är Härled egenskaper från saknade värden inaktiverad, även när Visa saknade värden är aktiverad.

Observera att vi i den här situationen inte beräknar ett värde för ATTR på DAY(\[Orderdatum\]) för de värden som saknas (rad 3). Vi genererar en prognos för förtätade datum, men de är identiska för alla datum som saknas eftersom vi inte kan härleda den faktiska ATTR(DAY(\[Orderdatum\])) som visas på rad 3. Dessa markeringar beräknas därför som om DAY(\[Orderdatum\]) är null.

### Illustration 3

![Illustration 3](/tableau/current/sv-se/public/desktop/sv-se/Img/predict-infer3.png)

På den här bilden är både Visa saknade värden och Härled egenskaper från saknade värden aktiverade, vilket visar hur inställningen Härled egenskaper från saknade värden fungerar.

Som du ser kan vi, eftersom vi kan härleda ATTR(DAY(\[Orderdatum\])) (rad 3), använda detta i prognoser i rad 4 och därmed få en jämn och fin prognoskurva.