---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80b5a7f837ab16b731e120ecd6985f7a06f269c608689b204a4c470f1c7a72b1
title: HTTP 401 - Não autorizado
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8eda597c3879915fc3dfb1e2f3ad26bc64683faecb7f0b803fd86c453ef5953d
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 401 - Não autorizado

Se você receber um **erro 401- Não autorizado**, pode ser por um dos seguintes motivos: 

- Você pode ter configurado o Tableau Server para usar o Active Directory com SSPI. Se o servidor Web usar SSPI, não será necessário configurar a autenticação confiável. É possível inserir exibições, e seus usuários terão acesso a elas desde que sejam usuários licenciados do Tableau Server e membros do seu Active Directory. Para obter mais informações, consulte [tsm authentication sspi <commands>](https://help.tableau.com/current/server-linux/pt-br/cli_authentication_tsm.htm#TSMSspi).
    
    **Observação:** SSPI só pode ser configurado no Tableau Server para Windows.
- Ou um **erro de redirecionamento 302** após a implantação do Tableau Server , é provável que o código do ticket confiável que você escreveu para criar a URL do cliente não tenha sido atualizado para representar o formato da URL do ticket de duas partes. Para obter mais informações, consulte [Obter um ticket do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/trusted_auth_webrequ.htm).