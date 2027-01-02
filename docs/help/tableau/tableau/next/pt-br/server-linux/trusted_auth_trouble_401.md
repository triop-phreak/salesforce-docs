---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a68b21b2f8e7f80b8ad67f5835bd6d8bfe270c5f051731112b551ac81c6efe3
title: HTTP 401 - Não autorizado
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 326969a7ff3fa9c2ff0c5cddd6615bb5751e8f2f6f481f5abe3b7c1b1487ef4d
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 401 - Não autorizado

Se você receber um **erro 401- Não autorizado**, pode ser por um dos seguintes motivos: 

- Você pode ter configurado o Tableau Server para usar o Active Directory com SSPI. Se o servidor Web usar SSPI, não será necessário configurar a autenticação confiável. É possível inserir exibições, e seus usuários terão acesso a elas desde que sejam usuários licenciados do Tableau Server e membros do seu Active Directory. Para obter mais informações, consulte [tsm authentication sspi <commands>](https://help.tableau.com/v0.0/server-linux/pt-br/cli_authentication_tsm.htm#TSMSspi).
    
    **Observação:** SSPI só pode ser configurado no Tableau Server para Windows.
- Ou um **erro de redirecionamento 302** após a implantação do Tableau Server , é provável que o código do ticket confiável que você escreveu para criar a URL do cliente não tenha sido atualizado para representar o formato da URL do ticket de duas partes. Para obter mais informações, consulte [Obter um ticket do Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_webrequ.htm).