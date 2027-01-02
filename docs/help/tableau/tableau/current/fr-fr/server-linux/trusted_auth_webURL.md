---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feda1e875e2e071e31ebdef43b1c28ee545596aa059ac654aed84a8218c4b838
title: Afficher la vue à l’aide du ticket
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f2b66e45a5a9056b6877a672e977c059f9e05dc044bf0e192db58d7d40e0524
description: Display an embedded view using a trusted ticket.
---
[Passer au contenu principal](#main-content)

# Afficher la vue à l’aide du ticket

Une fois que vous [avez créé la requête POST](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_webrequ.htm), vous devez écrire le code fournissant au serveur Web l’emplacement de la vue et le ticket à partir de Tableau Server. Ces informations sont utilisées pour afficher la vue. La façon dont vous spécifiez ces informations varie si la vue est intégrée et si Tableau Server exécute plusieurs sites.

**Remarque :** les tickets de confiance doivent être échangés contre des vues. Ensuite, après la création d’une session, les utilisateurs authentifiés au moyen de tickets de confiance ont accès aux vues uniquement par défaut. Ils ne peuvent pas accéder aux classeurs, pages de projet ou autres contenus hébergés sur le serveur. Cette valeur par défaut peut être modifiée à l’aide de l’option tsm `wgserver.unrestricted_ticket`.

## Exemples de vues de Tableau Server

Voici un exemple illustrant la façon de spécifier une vue accessible aux utilisateurs seulement via Tableau Server (la vue n’est pas intégrée) :

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Si Tableau Server exécute [plusieurs sites](https://help.tableau.com/current/server-linux/fr-fr/sites.htm) et que la vue se trouve sur un site autre que le site Par défaut, vous devez ajouter `t/<site_id>` au chemin d’accès. Par exemple :

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Respectez les majuscules présentes dans l’URL de Tableau Server.

## Exemples de vues intégrées

Voici quelques exemples illustrant la façon de spécifier des vues intégrées. Étant donné que vous pouvez suivre deux approches différentes en matière de code intégré, celles-ci sont décrites ci-dessous. Quelle que soit celle que vous reteniez, vous devez fournir des informations propres à l’authentification de confiance. Pour plus d’informations, consultez [Écriture de code intégré](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#embed_code.htm).

**Remarque :** les exemples ci-dessous utilisent des paramètres de code intégrés. Pour plus d’informations, consultez [Paramètres de code intégrés](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#embed_list.htm) dans l’aide de Tableau.

### Exemples de balises Script

**Paramètre de ticket**

Cet exemple utilise le paramètre d’objet `ticket` :

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Voici à quoi ressemble l’exemple ci-dessus lorsque Tableau Server exécute plusieurs sites et que la vue est publiée sur le site `Sales` :

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Paramètre de chemin d’accès**

Au lieu d’utiliser`ticket`, vous pouvez utiliser le paramètre `path` pour indiquer explicitement le chemin complet de la vue. Lorsque `path` est utilisé, vous n’avez pas besoin du paramètre `name`, qui est généralement obligatoire dans le code intégré JavaScript Tableau.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Voici le même exemple, mais pour un serveur multisite. Notez que `/t/<site_id>` est utilisé ici :

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Exemple de balise iFrame

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>