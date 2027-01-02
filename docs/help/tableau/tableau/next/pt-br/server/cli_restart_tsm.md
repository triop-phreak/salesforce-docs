---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cffbc0d6e5eb05119e3723c12865cff178816ded960c59964339824379a47adc
title: tsm restart
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c16b7bce5a4a9e92928e9af94bab801359b5f3884b54ebdad35d8c1bc3c0ade
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# tsm restart

Use o comando `tsm restart` para reiniciar o Tableau Server. O comando interrompe o servidor, se necessário, e então o inicia.

### Sinopse

`tsm restart [global options]`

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

`--password "my password"`

\-s, --server https://<hostname>:8850

Opcional.

Usar o endereço definido para o Gerenciador de serviços do Tableau. A URL deve começar com `https`, incluir a porta 8850 e usar o nome do servidor, não o endereço IP. Por exemplo, `https://<tsm_hostname>:8850`. Se nenhum servidor for especificado, o `https://<localhost | dnsname>:8850` é considerado.

\--trust-admin-controller-cert

Opcional.

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/v0.0/server/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.