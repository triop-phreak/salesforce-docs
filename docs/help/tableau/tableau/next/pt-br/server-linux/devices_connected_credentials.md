---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1cd8923fc0a6e140bb6f5488bdb031bcc59c9f0b7c4453243594aafbf6be36b
title: Desabilitar a autenticação do cliente
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a22240575d0352426340db530cbed949068850c2be4da728b011843554f1c93f
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Desabilitar a autenticação do cliente

Depois que os clientes conectados do Tableau (por exemplo, Tableau Desktop, Tableau Mobile, Tableau Prep Builder etc.) e os tokens de acesso pessoal (PATs) fazem logon com êxito no Tableau Server, eles são autenticados automaticamente no futuro. As sessões de clientes conectados e os PATs são gerenciados por tokens de atualização.

Por padrão, os tokens de atualização de são redefinidos depois de um ano. Se um token de atualização não for usado em 14 dias, ele vai expirar. Como um administrador do servidor, você pode alterar esses valores ao definir as opções `refresh_token.absolute_expiry_in_seconds` e `refresh_token.idle_expiry_in_seconds`. Consulte [Opções do tsm configuration set](https://help.tableau.com/v0.0/server-linux/pt-br/cli_configuration-set_tsm.htm).

Como administrador do Tableau Server, você também pode desabilitar a autenticação automática do para clientes conectados. Neste caso, a expiração da sessão é regida unicamente pelo comportamento da sessão do Tableau Server, que gerencia sessões de criação na Web. Consulte [9.Verificar a configuração de tempo da sessão](https://help.tableau.com/v0.0/server-linux/pt-br/security_harden.htm#9.). As sessões de criação na Web não são consideradas como um "cliente conectado" e não usam tokens de atualização do .

Para desconectar imediatamente os clientes conectados do Tableau Server e exigir que os usuários façam logon cada vez que se conectarem:

1. Entre no Tableau Server como administrador de servidor.
2. No menu do site, clique em Gerenciar todos os sites e clique em Configurações > Geral.
3. Em Clientes conectados, desmarque a caixa de seleção Permitir que os clientes se conectem automaticamente ao Tableau Server.
4. Clique no botão Salvar na parte superior ou inferior da página.

**Observação:** essa configuração descrita acima só se aplica a clientes conectados e não afeta a criação e o resgate de PATs.