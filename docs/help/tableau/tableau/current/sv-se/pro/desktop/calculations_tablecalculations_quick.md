---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d52dcf05c2a1052176c74c7b415139083e0d2120e1777bae1e524e385645dfd4
title: Snabba tabellberäkningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e04059c7fdb8dbb0174c0178f83229e96c4a6e1701aedf1e7f73f8b86ba039a
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Snabba tabellberäkningar

Med snabba tabellberäkningar lägger du enkelt till vanliga tabellberäkningar i visualiseringen med hjälp av de vanligaste inställningarna för beräkningstypen. Den här artikeln innehåller exempel på tillägg av snabba tabellberäkningar i visualiseringar.

Följande snabba tabellberäkningar är tillgängliga i Tableau:

- Löpande totalsumma
- Skillnad
- Procentuell skillnad
- Procent av totalvärde
- Rankning
- Percentil
- Glidande medelvärde
- Totalsumma år för år
- Genomsnittlig tillväxtnivå
- Tillväxt år för år
- Tillväxt ÅFA

Mer information om dessa finns i [Olika sorters tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations_definebasic_runningtotal.htm).

## Hur skiljer sig snabba tabellberäkningar från vanliga?

Snabba tabellberäkningar är tabellberäkningar som du snabbt lägger till i Tableau-visualiseringar. De läggs till i visualiseringen med hjälp av de vanligaste inställningarna för vald beräkningstyp för att du ska kunna fortsätta med din analys. Det går att tillämpa samma inställningar i vanliga tabellberäkningar, men då måste de läggas till manuellt.

## Tillämpa en snabb tabellberäkning på visualiseringen

Följ dessa steg för att lära dig tillämpa en snabb beräkning till en visualisering:

### Konfigurera visualiseringen

1. Öppna Tableau Desktop och anslut till datakällan **Sample-Superstore** som medföljer Tableau och navigera till ett nytt arbetsblad.
2. Från rutan **Data** drar du Orderdatum till hyllan Kolumner.
3. Dra Län till hyllan Rader.
4. Dra Försäljning till Text på kortet Markeringar.
5. Dra Vinst till Färg på kortet Markeringar.
6. Klicka på listrutan Markeringstyp på kortet Markeringar och välj Kvadrat.
    
    ![En listruta på kortet Markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/quicktablecalc1.png)

Visualiseringen uppdateras och ser ut så här:

![Ett färgdiagram med försäljningsdata per delstat och år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/quicktablecalc2.png)

### Tillämpa den snabba tabellberäkningen

1. Högerklicka på SUMMA (Vinst) på kortet Markeringar och välj Snabba tabellberäkningar > Glidande medelvärde.
    
    **Obs!** Det går bara att utföra snabba tabellberäkningar på mätvärdena i vyn.
    
    En deltasymbol visas i fältet för att indikera att en snabb tabellberäkning läggs till i fältet. Det glidande medelvärdet för vinsten under åren återspeglas med färgerna i visualiseringsuppdateringen.

![Snabb tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/quicktablecalc3.gif)

### (Valfritt) Anpassa den snabba tabellberäkningen

1. Högerklicka på SUMMA (Vinst) på kortet Markeringar och välj Redigera tabellberäkning.
2. Konfigurera följande alternativ i dialogrutan som visas:

- Beräkningstyp
- Hur värdena ska aggregeras
- Hur beräkningen ska behandlas (adressering och delning av beräkningen)

Mer information om de här alternativen finns i [Olika sorters tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations_definebasic_runningtotal.htm) och [Grunderna: adressering och partitionering](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations.htm#Basics)

Visualiseringen uppdateras om du utför ändringar i beräkningen. Beräkningsbehandlingen visas med hjälp av markeringar och numrering. På följande bild behandlas till exempel beräkningen för varje status i hela tabellen.

![Dialogrutan Tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/quicktablecalc4.png)

Om du ändrar den här inställningen uppdateras och synliggörs detta i visualiseringen.

![Dialogrutan Tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/quicktablecalc5.png)

## Se även

[Om beräkningar: Tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_understand_types.htm#Table)

[Omvandla värden med tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations.htm)

[Anpassa tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations_custom.htm)