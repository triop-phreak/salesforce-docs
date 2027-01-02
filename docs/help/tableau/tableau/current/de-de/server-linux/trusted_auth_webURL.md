---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1ce848c2a21822ca509685be0371d9f2c058ef38f6307008f41ec678df48069
title: Anzeigen der Ansicht mit dem Ticket
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c96850493ba63357f71172d7d779414de099d9a7456f29abcf6069901e3cb4f
description: Display an embedded view using a trusted ticket.
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen der Ansicht mit dem Ticket

Nachdem Sie die [POST-Anforderung erstellt haben](https://help.tableau.com/current/server-linux/de-de/trusted_auth_webrequ.htm), müssen Sie einen Code schreiben, der dem Webserver den Speicherort der Ansicht und des Tickets von Tableau Server angibt. Diese Informationen werden zum Anzeigen der Ansicht verwendet. Die Art der Angabe hängt davon ab, ob die Ansicht eingebettet ist und ob Tableau Server mehrere Websites ausführt.

**Hinweis:** Vertrauenswürdige Tickets müssen für Ansichten eingelöst werden. Nachdem eine Sitzung erstellt wurde, haben mit vertrauenswürdigen Tickets authentifizierte Benutzer standardmäßig nur Zugriff auf Ansichten. Sie können nicht auf Arbeitsmappen, Projektseiten oder andere auf dem Server gehostete Inhalte zugreifen. Dieser Standard kann mit der tsm-Option `wgserver.unrestricted_ticket` geändert werden.

## Beispiele für Tableau Server-Ansichten

Dies ist ein Beispiel zur Angabe einer Ansicht, auf die Benutzer nur über Tableau Server Zugriff haben (die Ansicht ist nicht eingebettet):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Wenn Tableau Server [mehrere Websites](https://help.tableau.com/current/server-linux/de-de/sites.htm) ausführt und sich die Ansicht auf einer anderen Site befindet als auf der Standardsite, müssen Sie `t/<site_id>` zum Pfad hinzufügen. Beispiel:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Verwenden Sie dabei die gleiche Groß- und Kleinschreibung, die in der Tableau Server-URL verwendet wird.

## Beispiele für eingebettete Ansichten

Hier sind einige Beispiele zur Angabe von eingebetteten Ansichten. Da es zwei Vorgehensweisen für eingebetteten Code gibt, sind unten beide Möglichkeiten aufgeführt. Unabhängig davon, welche Sie verwenden, gibt es einige Informationen speziell für die vertrauenswürdige Authentifizierung, die Sie angeben müssen. Weitere Informationen finden Sie unter [Schreiben von Einbettungscode](https://help.tableau.com/current/pro/desktop/de-de/help.htm#embed_code.htm)

**Hinweis:** In den nachstehenden Beispielen werden Parameter für Einbettungscodes verwendet. Weitere Informationen finden Sie im Abschnitt [Parameter für Einbettungscodes](https://help.tableau.com/current/pro/desktop/de-de/help.htm#embed_list.htm) in der Tableau-Hilfe.

### Script-Tag-Beispiele

**Ticketparameter**

In diesem Beispiel wird der Objektparameter `ticket` verwendet:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

So würde das oben angegebene Beispiel aussehen, wenn Tableau Server mehrere Websites ausführt und die Ansicht auf der `Sales`\-Site veröffentlicht wird.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Pfadparameter**

Anstatt `ticket`, können Sie auch den `path`\-Parameter verwenden, um den vollständigen Pfad der Ansicht explizit anzugeben. Bei der Verwendung von `path` müssen Sie außerdem den Parameter `name` angeben, der normalerweise ein erforderlicher Parameter im Tableau JavaScript-Einbettungscode ist:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Hier dasselbe Beispiel für einen Server mit mehreren Sites. Beachten Sie, dass hier `/t/<site_id>` verwendet wird:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Beispiel für ein iFrame-Tag

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>