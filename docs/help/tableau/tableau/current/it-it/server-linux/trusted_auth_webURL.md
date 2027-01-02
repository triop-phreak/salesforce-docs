---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77f8b6aced5887693b0cd3009908e79c2b1a04abe2d50890932a691a75d3dd8b
title: Visualizzare la vista con il ticket
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea713565f532551076b42f8572ba9e63028846c0a531827c617a0183d23e59ea
description: Display an embedded view using a trusted ticket.
---
[Passa al contenuto principale](#main-content)

# Visualizzare la vista con il ticket

Dopo aver [creato la richiesta POST](https://help.tableau.com/current/server-linux/it-it/trusted_auth_webrequ.htm), devi scrivere codice che fornisce il server Web con la posizione della vista e il ticket di Tableau Server. Queste informazioni verranno utilizzate per visualizzare la vista. Il modo in cui devi specificare le informazioni è diverso se la vista è incorporata e se Tableau Server esegue più siti.

**Nota:** i ticket attendibili devono essere riscattati per le viste. Quindi, dopo la creazione di una sessione, per impostazione predefinita gli utenti autenticati con ticket attendibili hanno accesso solo alle viste. Non possono accedere a cartelle di lavoro, pagine di progetto o altro contenuto ospitato nel server. Questo valore predefinito può essere modificato utilizzando l'opzione tsm `wgserver.unrestricted_ticket`.

## Esempi di vista di Tableau Server

Di seguito è riportato un esempio di come specificare una vista alla quale gli utenti possono accedere solo tramite Tableau Server (la vista non è incorporata):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Se Tableau Server esegue [più siti](https://help.tableau.com/current/server-linux/it-it/sites.htm) e la vista si trova in un sito diverso da quello predefinito, devi aggiungere `t/<site_id>` al percorso. Ad esempio:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Utilizza la stessa capitalizzazione usata nell’URL di Tableau Server.

## Esempi di vista incorporata

Di seguito sono riportati alcuni esempi di come specificare le viste incorporate. In relazione al codice di incorporamento puoi scegliere tra i due approcci indicati di seguito. Indipendentemente da quello che scegli, devi fornire alcune informazioni specifiche dell’autenticazione attendibile. Per maggiori informazioni, consulta [Scrittura del codice di incorporamento](https://help.tableau.com/current/pro/desktop/it-it/help.htm#embed_code.htm).

**Nota:** nei seguenti esempi sono utilizzati parametri per codice di incorporamento. Per maggiori informazioni, consulta [Parametri del codice di incorporamento per le viste](https://help.tableau.com/current/pro/desktop/it-it/help.htm#embed_list.htm) nella guida di Tableau.

### Esempi di tag script

**Parametro ticket**

In questo esempio è utilizzato il parametro di oggetto `ticket`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Ecco come diventa l’esempio precedente per un Tableau Server con più siti per il quale la vista viene pubblicata nel sito `Sales`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Parametro path**

Anziché utilizzare `ticket`, puoi usare il parametro `path` per specificare in modo esplicito il percorso completo della vista. Se usi `path`, non devi usare anche il parametro `name`, che è in genere un parametro obbligatorio nel codice di incorporamento JavaScript di Tableau:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Ecco lo stesso esempio, ma per un server a più siti. Nota che in questo caso si usa `/t/<site_id>`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Esempio di tag iFrame

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>