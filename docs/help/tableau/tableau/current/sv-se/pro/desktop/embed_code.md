---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27aa7ee66fc7e33e8659d102517df2c15dbb36d35c1f6198da411454fb270d30
title: Skriva inbäddad kod för vyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/embed_code.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/embed_code.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb77be327677128176a1d96dfc9e005c28955bbbbb684add8b4133d93b6887e7
description: Inbäddningskoden för Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skriva inbäddad kod för vyer

> [!TIP]
> 
> Inbäddningskoden för Tableau Server 2022.3 och senare och Tableau Cloud har ändrats till att använda Embedding API v3. Aktuell information om hur du bäddar in en vy med Embedding API v3 finns i [Grundläggande inbäddning](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_basic.html) i [Embedding API-hjälpen](https://help.tableau.com/current/api/embedding_api/sv-se/index.html). Informationen i det här ämnet gäller tidigare versioner av inbäddning (med hjälp av Tableau JavaScript API v1 och v2).

Skriva inbäddningskod för tidigare versioner av inbäddning

Om du skriver egen inbäddad kod kan du välja mellan två metoder:

- **Använd Tableau JavaScript:** Det här är den rekommenderade metoden. Använd den inbäddade kod som Tableau genererar som utgångspunkt för din egen kod och lägg till eller redigera objektparametrar som styr verktygsfältet, flikar och mer. Den inbäddade standardkoden, som bygger på en Tableau JavaScript-fil, är också det enda sättet att styra inläsningsordningen för flera inbäddade vyer.
- **Ange URL:en för vyn:** Bädda in en vy genom att använda en iframe eller bildtagg, där källan är URL:en som du får när du klickar på Dela för en vy och sedan klickar på Kopiera länk. Den här metoden är bra om du inte kan använda JavaScript på din webbplats. Det kan också finnas tillfällen då en URL är det enda du kan ange.

När du bäddar in en vy bör du definiera bredden och höjden på området som vyn ska visas i. Annars väljer webbläsaren på klienten en bredd och höjd helt godtyckligt.

**Obs!** Om du behöver ange servernamnet för Tableau Cloud i inbäddad kod (t.ex. för att peka på platsen för JavaScript-API:et) använder du URL:en **https://online.tableau.com**.

## Använda Tableau JavaScript

Följande kod är ett exempel på inbäddad kod som genereras när du klickar på Dela för en publicerad vy. Specialtecken i `host_url`\-parametern är URL-kodade, och tecknen i `site_root`\- och `name`\-parametrarna använder NCR-notation (numeriska teckenreferenser) för HTML.

Exempel för Tableau Server:

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='http%3A%2F%2Fmyserver%2F' /> 
							<param name='site\_root' value=&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
						<param name='toolbar' value='yes' /></object></div>

Exempel för Tableau Cloud:

<script type='text/javascript' src='https://online.tableau.com/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='https%3A%2F%2Fonline.tableau.com%2F' /> 
							<param name='site\_root' value='&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
							<param name='toolbar' value='yes' />
							</object>
						</div> 

Källan för `<script>`\-taggen är URL:en för Tableau Server JavaScript- och Tableau Cloud JavaScript-filen **viz\_v1.js**. JavaScript-filen hanterar monteringen av den fullständiga URL:en för vyn som visas för användarna. `name`\- och `site_root`\-objektparametrarna är de enda obligatoriska parametrarna. Alla andra parametrar är valfria.

## Ange URL:en för vyn

Här är ett exempel på hur du bäddar in samma vy med hjälp av en iframe, där källan är URL:en som du får när du klickar på Dela för en vy och sedan på Kopiera länk.

Exempel för Tableau Server:

<iframe src="http://myserver/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe> 

Exempel för Tableau Cloud:

<iframe src="https://online.tableau.com/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe>

URL-parametern `embed` är obligatorisk. Om du vill kan du lägga till parametrar som bland annat styr verktygsfälts- och återställningsalternativen. Du kan också tillämpa filter på URL:en som styr vilka specifika data som visas när en vy blir inläst.

> [!TIP]
> 
> **Tips:** Lägg till HTML-attributet `allowfullscreen="true"` i iframe-elementet när du använder den här metoden, så att knappen för helskärmsläge aktiveras för vyn.