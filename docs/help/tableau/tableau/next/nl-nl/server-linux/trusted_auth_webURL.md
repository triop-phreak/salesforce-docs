---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03ba4585bfe2b4e9a88330a57d0fefde579e06605020a3621661ae1e1b4aa10d
title: De weergave weergeven met het ticket
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ed0003f206b29d54628f387582a0f98e68567bd81302501fd91e9537cafa620
description: Display an embedded view using a trusted ticket.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De weergave weergeven met het ticket

Nadat u [het POST-verzoek hebt gemaakt](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_webrequ.htm), moet u code schrijven die de webserver voorziet van de locatie van de weergave en het ticket van Tableau Server. Deze informatie wordt gebruikt om de weergave weer te geven. Hoe u dit opgeeft, hangt ervan af of de weergave is ingesloten en of Tableau Server meerdere sites uitvoert.

**Opmerking:** Vertrouwde tickets moeten worden benut voor weergaven. Nadat een sessie is gemaakt, hebben gebruikers die zijn geverifieerd met vertrouwde tickets vervolgens standaard alleen toegang tot weergaven. Ze hebben geen toegang tot werkmappen, projectpagina's of andere inhoud die op de server is gehost. Deze standaardinstelling kan worden gewijzigd met behulp van de tsm-optie `wgserver.unrestricted_ticket`.

## Voorbeelden van Tableau Server-weergaven

Hier is een voorbeeld van hoe u een weergave kunt opgeven waartoe gebruikers alleen toegang hebben via Tableau Server (de weergave is niet ingesloten):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Als Tableau Server [meerdere sites](https://help.tableau.com/v0.0/server-linux/nl-nl/sites.htm) uitvoert en de weergave zich op een andere site bevindt dan de standaardsite, moet u `t/<site_id>` aan het pad toevoegen. Bijvoorbeeld:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Gebruik hetzelfde hoofdlettergebruik als in de URL van Tableau Server.

## Voorbeelden van ingesloten weergaven

Hier volgen enkele voorbeelden van hoe u ingesloten weergaven kunt opgeven. Omdat er twee benaderingen zijn die u kunt gebruiken bij insluitcode, worden beide manieren hieronder beschreven. Ongeacht welke u gebruikt, zijn een aantal gegevens uniek voor vertrouwde verificatie die u moet opgeven. Zie [Insluitcode schrijven](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#embed_code.htm) voor meer informatie.

**Opmerking:** In de onderstaande voorbeelden worden insluitcodeparameters gebruikt. Zie [Codeparameters insluiten](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#embed_list.htm) in de Help van Tableau voor meer informatie.

### Voorbeelden van scripttags

**Ticketparameter**

In dit voorbeeld wordt gebruik gemaakt van de `ticket`\-objectparameter:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Dit is hoe het bovenstaande voorbeeld eruitziet voor een Tableau Server met meerdere sites, waarbij de weergave op de `Sales`\-website is gepubliceerd:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Padparameter**

In plaats van `ticket` te gebruiken, kunt u de `path`\-parameter gebruiken om het volledige pad van de weergave expliciet aan te geven. Wanneer `path` wordt gebruikt, hebt u niet ook de `name`\-parameter nodig, wat meestal een vereiste parameter is in de Tableau JavaScript-insluitcode:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Hier is hetzelfde voorbeeld, maar dan voor een server met meerdere sites. Merk op dat hier `/t/<site_id>` wordt gebruikt:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Voorbeeld van iFrame-tag

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>