---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90b8184f8863b80a0d9aad70aa258539fc340026358f4228cb87afe3753d4c6d
title: tsm version
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server/pt-br/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da005d9f4ce9428f352b8c7faf452dbfee165d18f729c70c360338b16e0c8363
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

`--password "my password"`

\-s, --server https://<hostname>:8850

Opcional.

Usar o endereço definido para o Gerenciador de serviços do Tableau. A URL deve começar com `https`, incluir a porta 8850 e usar o nome do servidor, não o endereço IP. Por exemplo, `https://<tsm_hostname>:8850`. Se nenhum servidor for especificado, o `https://<localhost | dnsname>:8850` é considerado.

\--trust-admin-controller-cert

Opcional.

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/current/server/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.