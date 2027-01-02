---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6532221dde324fca0da4a9910173e27c040d0625cafd7d996755067c219ab425
title: tsm start
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b026329ba8024da4c0240be7bf0bdfad38aefa65568216d03907755f0c338497
description: Reference for the tsm start command to start Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# tsm start

É possível usar o comando `tsm start` para iniciar o Tableau Server. Se o servidor já estiver em execução, esse comando não faz nada.

### Sinopse

`tsm start [option][global options]`

### Opção

\--request-timeout <tempo limite em segundos>

Opcional.

Aguarde o tempo predefinido para que o comando seja concluído. O valor padrão é 1800 (30 minutos).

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

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/current/server-linux/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.