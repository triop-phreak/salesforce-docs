---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 049c76c947b15b3793d31c78007afeaa83326f2b8a3b096a807716c71b46a714
title: Alteração de IdPs no Tableau Server para o OpenID Connect
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server/pt-br/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72a4dd4d342aee1618ecb292c97b0e7e449a86a511495668f1e549ef1a3691d5
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Alteração de IdPs no Tableau Server para o OpenID Connect

Este tópico fornece informações sobre a alteração de um provedor de identidade (IdP), caso você tenha configurado o Tableau Server para usar o OpenID Connect.

## Alteração de provedores

Você pode decidir alterar o IdP que o Tableau Server está configurado para usar. Para fazer isso, siga o mesmo procedimento usado para configurar o primeiro IdP: estabeleça uma conta, obtenha a ID do cliente e o segredo, configure o Tableau Server com essas informações e forneça ao IdP a URL de redirecionamento para o Tableau Server. Para obter mais informações, consulte [Configurar o Tableau Server para OpenID Connect](https://help.tableau.com/current/server/pt-br/openid_auth_server_config.htm).

### Redefinir identificadores de usuário

No entanto, também é necessário realizar uma etapa adicional: apague qualquer identificador de usuário (valores ou reivindicações `sub`) que já foi associado aos usuários do Tableau Server. O novo IdP terá diferentes valores `sub` para cada usuário e é necessário apagar os existentes para que o Tableau Server possa armazenar um novo valor `sub` quando o usuário fizer logon com o novo IdP.

Para limpar os valores sub para usuários, use o comando `tabcmd reset_openid_sub`. É possível redefinir (isto é, apagar) os valores `sub` para um usuário individual, como no exemplo a seguir:

`tabcmd reset_openid_sub --target-username jsmith`

Você também pode apagar o valor sub para todos os usuários com este comando:

`tabcmd reset_openid_sub --all`

**Observação:** limpar identificadores de usuário para membros de um [pool de identidade](https://help.tableau.com/current/server/pt-br/identity_pools.htm) não é aceito.