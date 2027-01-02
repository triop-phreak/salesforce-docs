---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e345bd3b2a088eb9c7901ba88e6d18b9704cd4c91c5ff3c8ca2b2c4d812275b5
title: tsm login
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09c4580adf34ba80db029a09d1664015471fa08f500135d05ba1d57e684841c0
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Pular para o conteúdo principal](#main-content)

# tsm login

Use o comando `tsm login` para conectar o Tableau Services Manager de um nó remoto.

Se a conta que está conectado for um membro do grupo TSM autorizado, não será necessário fornecer credenciais para executar comandos ao executar o CLI do tsm localmente. Para obter mais informações, consulte [Autenticação com a CLI tsm](https://help.tableau.com/v0.0/server-linux/pt-br/tsm.htm#Authenti).

### Sinopse

`tsm login [global options]`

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