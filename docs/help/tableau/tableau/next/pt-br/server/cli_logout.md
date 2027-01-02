---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 555ad4cb70ed6765b0de24ca2fada64af27d1bc40ae1f1fb5283cb048a6a31d6
title: tsm logout
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68bee282bf1a7ff8854a6e5ac1afc12628e38b9db1800118e637809465d2c390
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Pular para o conteúdo principal](#main-content)

# tsm logout

É possível usar o comando `tsm logout` para sair do Tableau Services Manager (TSM).

### Sinopse

`tsm logout [global options]`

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