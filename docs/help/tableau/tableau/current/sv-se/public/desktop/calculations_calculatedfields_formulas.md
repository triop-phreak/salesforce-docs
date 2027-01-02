---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3de59fe849006db6f2fbd8efac0b1532b58875a195fa781380a43c28c8b6dc17
title: Skapa ett enkelt beräknat fält
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84f9b8ea48fcb380921edd9856378bbfb995d25553b116dec4b6e75eaa7c2d95
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett enkelt beräknat fält

Ibland saknar datakällan fält (eller kolumner) som du behöver för din analys. Datakällan kan till exempel innehålla fält med värden för försäljning och vinst, men inte för Vinstkvot. Om så är fallet kan du skapa ett beräknat fält för resultatförhållandet med hjälp av data från fälten Försäljning och Vinst.

I det här avsnittet lär dig skapa ett enkel beräknat fält med hjälp av ett exempel.

## Steg 1: Skapa det beräknade fältet

1. I ett arbetsblad i Tableau väljer du Analys > Skapa beräknat fält.
2. Ge det beräknade fältet ett namn i Beräkningsredigeraren som öppnas. I det här exemplet kallar vi det beräknade fältet **Vinstkvot**.

## Steg 2: Ange en formel

1. I beräkningsredigeraren anger du följande formel:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    Formler använder en kombination av funktioner, fält och operatörer. Mer information om hur du skapar formler i Tableau finns i [Skriva beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions_operators.htm) och [Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm).
2. Klicka på **OK** när du är klar. Det nya beräknade fältet läggs till i rutan Data med ett likhetstecken (=) framför datatypsikonen för att tala om att det är ett beräknat fält.

Du är nu redo att använda det beräknade fältet i vyn.

## Granska ditt arbete! Se hur du skapar ett enkelt beräknat fält i praktiken:

## Se även

[Komma igång med beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_create.htm)

[Skriva beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions_operators.htm)

[Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm)

[Skapa LOD-uttryck i Tableau](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod.htm)

[Omvandla värden med tabellberäkningar](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm)