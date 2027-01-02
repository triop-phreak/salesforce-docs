---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b3dbf53afa7fe0dc67181291f788b640b3d537507f0fb7d3930bbe6a576a77a
title: "Snabbstart: ytdiagram"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fb60c105b720ad3aa944b08f57f176f14a329c7e6a5a24ef27345593af69834
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett områdesdiagram

Ett ytdiagram är ett linjediagram där området mellan linjen och axeln är skuggat med en färg. Den här typen av diagram används ofta för att representera ackumulerade totalsummor över tid och är det vanligaste sättet att visa staplade linjer.

De grundläggande byggblocken för ett ytdiagram är följande:

- **Markeringstyp**: Område
- **Hyllan Kolumner**: Dimension
- **Hyllan Rader**: Mätvärde
- **Färg**: Dimension

Du kan skapa ett ytdiagram med diskreta eller kontinuerliga dimensioner.

- _Kontinuerliga_ dimensioner visualiserar data med en linjär, kontinuerlig axel. De här diagrammen är praktiska om du vill visa trender och proportionella förändringar, särskilt när datapunkterna inte är jämnt fördelade.
- _Diskreta_ dimensioner visualiserar data med diskreta, kategoriska rubriker. De här diagrammen är praktiska när du vill visa inkrementella data, till exempel räkenskapsperioder.

Mer information om diskreta och kontinuerliga datatyper finns i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).

Följ de här stegen för att skapa ett områdesdiagram:

1. Anslut till **Superstore**\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Navigera till ett nytt arbetsblad.
3. Från rutan **Data** drar du Orderdatum till hyllan Kolumner.
4. Högerklicka på YEAR(Orderdatum) på hyllan Kolumner och välj Månad.
    
    ![Filtermeny med alternativet Månad markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/area_charts1.2.png)
5. Från rutan **Data** drar du Mängd till hyllan Rader.
6. Från rutan**Datum** drar du Leveransläge till Färg på kortet Markeringar.
7. På kortet Markeringar klickar du på listmenyn Markeringstyp och väljer Yta.
    
    ![Typer av diagram på menyn Markeringar med typen Område valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/area_charts2.png)

Visualiseringen uppdateras till följande:

![Ett staplat ytdiagram som visar antalet beställningar över tid segmenterat efter leveranssätt.](/tableau/current/sv-se/public/desktop/sv-se/Img/area_charts1.png)

Du kan lägga till formatering i ett ytdiagram. Du kan till exempel redigera färgförklaringen och aktivera markeringsetiketter och kantlinjer. Mer information finns i [Formatera på arbetsbladsnivå](https://help.tableau.com/current/public/desktop/sv-se/formatting_worksheet.htm).

Du kan också använda framhävningsåtgärder med ytdiagram. Om du till exempel väljer en färg i förklaringen eller aktiverar framhävningen så framhävs hela ytan i stället för bara linjen. Mer information finns i [Framhävningsåtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_highlight.htm).