---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfdf630b98a60f626d54e5e270d974600f0dc5af70060cd183c6c0519afb6f02
title: Visa vyn med autentiseringen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56a95d13fc6a0e2e26c58767822dcb5b7b2a4d74d42cf753df317dde918376ec
description: Display an embedded view using a trusted ticket.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa vyn med autentiseringen

När du har [skapat POST-begäran](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_webrequ.htm) måste du skriva kod som förser webbservern med vyns plats och autentiseringen från Tableau Server. Den använder den här informationen för att visa vyn. Hur du anger den beror på om vyn är integrerad och om Tableau Server kör flera webbplatser.

**Obs!** Betrodda biljetter måste lösas in för vyer. När en session har skapats är standardalternativet sedan att användare som autentiserats med betrodda biljetter endast får tillgång till vyer. De har inte åtkomst till arbetsböcker, projektsidor eller annat innehåll som hanteras på servern. Standardalternativet kan ändras med hjälp av tsm-alternativet `wgserver.unrestricted_ticket`.

## Exempel på vyer i Tableau Server:

Här följer ett exempel på hur man anger en vy som användare endast kan komma åt via Tableau Server (vyn är inte inbäddad):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Om Tableau Server kör [flera webbplatser](https://help.tableau.com/current/server-linux/sv-se/sites.htm) och vyn finns på en annan webbplats än standardwebbplatsen, måste du lägga till `t/<site_id>` till sökvägen. Exempel:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Använd samma stora bokstäver som du ser i webbadressen i Tableau Server.

## Exempel på inbäddad vy

Här följer några exempel på hur man anger inbäddade vyer. Då det finns två tillvägagångssätt du kan använda med inbäddningskod, anges båda sätten nedan. Oavsett vilken du använder finns det viss information som måste tillhandahållas och som är unik för betrodd autentisering. Se [Skriva inbäddad kod](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#embed_code.htm) för mer information.

**Obs!** Exemplen nedan använder inbäddade kodparametrar. Se [Inbädda kodparametrar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#embed_list.htm) i Tableau-hjälpen för mer information.

### Exempel på skripttagg

**Parametern ticket**

Det här exemplet använder objektparametern `ticket`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Så här ser exemplet ovan ut för en Tableau Server med flera webbplatser, där vyn publiceras på webbplatsen `Sales`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Parametern path**

Istället för att använda `ticket` kan du använda parametern `path` för att ange vyns fullständiga sökväg. När `path` används behöver du inte även parametern `name`, som vanligtvis är en obligatorisk parameter i Tableau JavaScript-inbäddningskod:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Här är samma exempel, men för en server på flera platser. Observera att `/t/<site_id>` används här:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Exempel på iFrame-tagg

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>