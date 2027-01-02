---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29087f7d9cae59dc38b2b4890187cf704f04d38085638f0c5d5d0118953ed15a
title: tsm version
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af6a2d6d0ba6a322fba62add289cfa906998d9af3f56e72b228ad527280c85f0
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# tsm version

É possível usar o comando `tsm version` para obter as versões do TSM e do Tableau Server.

### Sinopse

`tsm version [global options]`

## Opções globais

\-h, --help

Opcional.

Exibir a ajuda do comando.

\-p, --password <senha>

Obrigatório, com `-u` ou `--username` se não tiver sessões ativas.

Especificar a senha do usuário especificado no `-u` ou `--username`.

Se a senha tiver espaços ou caracteres especiais, coloque-a entre aspas:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Opcional.

Usar o endereço definido para o Gerenciador de serviços do Tableau. A URL deve começar com `https`, incluir a porta 8850 e usar o nome do servidor, não o endereço IP. Por exemplo, `https://<tsm_hostname>:8850`. Se nenhum servidor for especificado, o `https://<localhost | dnsname>:8850` é considerado.

\--trust-admin-controller-cert

Opcional.

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/v0.0/server-linux/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.