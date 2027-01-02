---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e38d1c00bff2e97c98c1bd3239c6a11442c62c44214506e0af16f09c215301f2
title: Uppdatera parametrar i en Tableau-databerättelse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f10e9dd8ea70685f51a8fc7dcd90ddd0fa24474692efea3ee8e1a817b46c1b1c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera parametrar i en Tableau-databerättelse

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Om du har lagt till en parameter till din instrumentpanel och använder Databerättelser, kommer du att märka att din visualisering uppdateras genom att klicka på parametern, men inte berättelsen. Detta sker då parametern inte uppdaterar underliggande data, såsom ett filter gör.

För att uppdatera din Tableau-databerättelse med parameterdata lägger du till en knapp ”Uppdatera” på din instrumentpanel som uppdaterar din berättelse så att den passar din parameter.

1. Skapa ett nytt blad i din arbetsbok.
2. Skapa ett Beräknat fält i det nya bladet med följande information:

> > Namn: Uppdatera
> > 
> > Innehåll: ”uppdatera”

![Ett beräknat fält vid namn ”Uppdatera” och som innehåller ordet ”uppdatera”](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_parameter_calcfield.png)

1. Klicka på OK och dra sedan det nya beräknade fältet (Uppdatera) till ditt nya blad.
2. Högerklicka på fältet och klicka på Visa rubrik för att dölja rubriken.

![Menyn för Uppdatera öppen med ”Visa rubrik” vald.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_parameter_showheader.png)

1. Välj en form för din knapp.

![Menyn för Markering öppen med Fyrkant vald.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_parameter_shape.png)

1. Återgå till din instrumentpanel och dra bladet som innehåller uppdateringsknappen till din instrumentpanel bredvid parametern.
2. Hovra över knappen, välj Fler alternativ och klicka på Titel för att dölja titeln.
3. Hovra över knappen och klicka på Använd som filter.

![Objektet väljs, filterikonen klickas och ”Använd som filter” väljs.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_parameter_refreshfilter.png)

1. Justera din parameter och klicka sedan på den nya uppdateringsknappen. Knappen uppdaterar din berättelse så att den passar parametern.