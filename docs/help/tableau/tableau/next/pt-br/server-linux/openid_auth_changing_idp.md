---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0efc93ff9ad6a6df538ebe0d4ca28a9ddce8c4ef3a1f04a923f3cc08a2de7c99
title: Alteração de IdPs no Tableau Server para o OpenID Connect
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ac7b296698cfa0dcec6f4d80919234ca0f70473539fe6f0281edb50476a5278
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Alteração de IdPs no Tableau Server para o OpenID Connect

Este tópico fornece informações sobre a alteração de um provedor de identidade (IdP), caso você tenha configurado o Tableau Server para usar o OpenID Connect.

## Alteração de provedores

Você pode decidir alterar o IdP que o Tableau Server está configurado para usar. Para fazer isso, siga o mesmo procedimento usado para configurar o primeiro IdP: estabeleça uma conta, obtenha a ID do cliente e o segredo, configure o Tableau Server com essas informações e forneça ao IdP a URL de redirecionamento para o Tableau Server. Para obter mais informações, consulte [Configurar o Tableau Server para OpenID Connect](https://help.tableau.com/v0.0/server-linux/pt-br/openid_auth_server_config.htm).

### Redefinir identificadores de usuário

No entanto, também é necessário realizar uma etapa adicional: apague qualquer identificador de usuário (valores ou reivindicações `sub`) que já foi associado aos usuários do Tableau Server. O novo IdP terá diferentes valores `sub` para cada usuário e é necessário apagar os existentes para que o Tableau Server possa armazenar um novo valor `sub` quando o usuário fizer logon com o novo IdP.

Para limpar os valores sub para usuários, use o comando `tabcmd reset_openid_sub`. É possível redefinir (isto é, apagar) os valores `sub` para um usuário individual, como no exemplo a seguir:

`tabcmd reset_openid_sub --target-username jsmith`

Você também pode apagar o valor sub para todos os usuários com este comando:

`tabcmd reset_openid_sub --all`

**Observação:** limpar identificadores de usuário para membros de um [pool de identidade](https://help.tableau.com/v0.0/server-linux/pt-br/identity_pools.htm) não é aceito.