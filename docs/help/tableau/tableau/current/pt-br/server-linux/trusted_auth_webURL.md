---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cb032fbb6014875cdb993b79cf956f79553e5f2cbbd3faed5c9a2e5c2898120
title: Ver a exibição com o ticket
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07ee273f6223d98aa4258749e963e4848c5214526d0a3354ff382cd2e9f7fa1d
description: Display an embedded view using a trusted ticket.
---
[Pular para o conteúdo principal](#main-content)

# Ver a exibição com o ticket

Depois de [criar a solicitação POST](https://help.tableau.com/current/server-linux/pt-br/trusted_auth_webrequ.htm), você deverá gravar o código que fornece ao servidor Web o local da exibição e o ticket do Tableau Server. Ele usará essas informações para mostrar a exibição. A maneira como você especifica isso depende se a exibição é inserida e se o Tableau Server está executando vários sites.

**Observação:** os tíquetes confiáveis devem ser resgatados para exibições. Depois que uma sessão é criada, os usuários autenticados com tíquetes confiáveis têm acesso às exibições somente por padrão. Eles não podem acessar pastas de trabalho, páginas de projeto ou outro conteúdo hospedado no servidor. Esse padrão pode ser alterado usando a opção tsm `wgserver.unrestricted_ticket`.

## Exemplos de exibição do Tableau Server

Este é um exemplo de como especificar uma exibição que os usuários acessam somente via Tableau Server (a exibição não é inserida):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Se o Tableau Server estiver executando [vários sites](https://help.tableau.com/current/server-linux/pt-br/sites.htm) e a exibição estiver em um site diferente do site Padrão, você precisará adicionar `t/<site_id>` ao caminho. Por exemplo:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Use a mesma capitalização vista por você na URL do Tableau Server.

## Exemplos de exibição inserida

Estes são alguns exemplos de como especificar exibições inseridas. Como há duas abordagens que você pode adotar para o código inserido, as duas maneiras são descritas abaixo. Independentemente do que for usado, haverá algumas informações exclusivas da autenticação confiável que você deverá fornecer. Para obter mais informações, consulte [Escrever código inserido](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#embed_code.htm).

**Observação:** os exemplos a seguir usam parâmetros de código inserido. Para obter mais informações, consulte [Parâmetros de código inserido](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#embed_list.htm) na Ajuda do Tableau.

### Exemplos de marca de script

**Parâmetro de tíquete**

Este exemplo usa o parâmetro do objeto `ticket`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Aqui está como o exemplo acima ficaria em um Tableau Server com vários sites, onde a exibição está publicada no site `Sales`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Parâmetro de caminho**

Em vez de usar `ticket`, você pode usar o parâmetro `path` para indicar explicitamente o caminho completo da exibição. Quando `path` é usado, você também não precisa do parâmetro `name`, que é geralmente um parâmetro obrigatório no código inserido do Tableau JavaScript:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Este é o mesmo exemplo, só que para um servidor com vários sites. Observe que `/t/<site_id>` é usado aqui:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Exemplo de marca iFrame

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>