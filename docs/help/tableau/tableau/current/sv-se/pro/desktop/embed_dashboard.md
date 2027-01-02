---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f2cab9d62f4007f158dbd5315099a5bc6353073759f826a1a3659fc72b84853
title: Bädda in instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/embed_dashboard.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/embed_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38cee76a4e17cc2df06dc3d50b78b29dfbcde6b53e3c51b7e2b01a59e894d189
description: Inbäddningskoden för Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bädda in instrumentpaneler

> [!TIP]
> 
> Inbäddningskoden för Tableau Server 2022.3 och senare och Tableau Cloud har ändrats till att använda Embedding API v3. Aktuell information om enhetsspecifika layouter och instrumentpanelsstorlek finns i [Konfigurera inbäddningsobjekt och -komponenter](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_configure.html#table-of-properties-and-values-for-embedded-objects-and-components) i [Embedding API-hjälpen](https://help.tableau.com/current/api/embedding_api/sv-se/index.html). Informationen i det här ämnet gäller tidigare versioner av inbäddning (med hjälp av Tableau JavaScript API v1 och v2).

Bädda in instrumentpaneler med tidigare versioner av inbäddning

Du kan bädda in en Tableau-instrumentpanel på din webbplats eller wikisida och du kan låta den visas i olika layouter beroende på iframe-storleken.

- Om du vill att rätt layout ska visas automatiskt för användarna, oavsett vilken enhet de använder, måste du skapa enhetsspecifika layouter för instrumentpanelen i Tableau Desktop. När du gör det visar Tableau Server och Tableau Cloud automatiskt korrekt layout baserat på iframe-storleken, förutsatt att du använder 100 % för iframe-bredden och -höjden i stället för exakta pixelvärden (se nedan).
- Om du vill att en viss layout alltid ska visas, oavsett vilken iframe-storleken är, så använd parametern `device` i inbäddningskoden.

I följande exempel visar inbäddningskoden en instrumentpanel med en bredd på 800 pixlar och en höjd på 600 pixlar. De exakta bredd- och höjdvärdena ingår i standardinbäddningskoden som du får när du klickar på knappen Dela högst upp i en vy eller instrumentpanel:

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' **style='width: 800px; height: 600px;'** >
  <object class='tableauViz' width='**800**' height='**600**' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />		
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

I det här exemplet, där instrumentpanelen använder enhetsspecifika layouter, har typattributen för div-klassen tagits bort och objektklassvärdena för bredd och höjd har ersatts med 100 %. I de flesta fall visas korrekt layout, det vill säga om inte även bredd och höjd kontrolleras någon annanstans i CSS.

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' >
  <object class='tableauViz' width='**100%**' height='**100%**' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />		
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

Om korrekt layout inte visas kan det bero på att den HTML-sida som du använder för inbäddning har en `<!DOCTYPE html>`\-tagg, och att den taggen förhindrar objekt i sidans brödtext från att ändra storlek till 100 % (läs mer i [Information om full stackspill](https://stackoverflow.com/questions/1966300/height-100-is-not-working-in-html-when-using-doctype-how-i-can-fix-this)). En lösning är att lägga till följande rader i HTML-sidans brödtext:

<style>
  html, body { height: 100% }
</style>

I följande exempel förutsätts att den inbäddade instrumentpanelen har enhetsspecifika layouter. Parametern `device` är inställd på `phone`. Detta innebär att oavsett på vilken enhet instrumentpanelen visas, så kommer den layout som skapats för telefoner att vara den som visas.

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder'>
  <object class='tableauViz' width='100%' height='100%' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />
  <param name='device' value='**phone**' />			
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

## Iframe-dimensioner och enhetslayouter

Vilken layout en instrumentpanel visas med på en enhet beror på det minsta måttet (höjd eller bredd) på iframe-ramen där Tableau-vyn visas. Ibland kan en typisk dator-, surfplatte- eller telefonlayout visas på andra typer av enheter. En surfplattelayout kan till exempel användas på en dator med en liten skärm eller om webbläsarfönstret är litet.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Om det minsta måttet på iframe-ramen är&nbsp;…</th><th style="text-align: left;">Så används den här enhetslayouten&nbsp;…</th></tr><tr><td>Upp till 500&nbsp;pixlar</td><td>Telefon</td></tr><tr><td>Mellan 501 och 800&nbsp;pixlar</td><td>Surfplatta</td></tr><tr><td>Större än 800&nbsp;pixlar</td><td>Skrivbord</td></tr></tbody></table>

Information om hur du kan skapa en instrumentpanel som använder enhetsanpassade layouter finns i [Skapa kontrollpanellayouter för olika enhetstyper](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_dsd_create.htm).