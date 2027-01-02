---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54e3ec33cd897e9e07a79d053dd0a6e681bda75377ddcf58bd420c143071d2f3
title: tsm initialize
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df9b497a17aeb8abd9e0ad9309127aff2d5eaf36c130045d8f35a013e987f470
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Pular para o conteúdo principal](#main-content)

# tsm initialize

É possível usar o comando `tsm initialize` para inicializar o Tableau Server.

**Observação:** é obrigatória a aplicação ou o descarte das alterações pendentes antes de executar o `tsm initialize` ou a inicialização falhará. Aplique as alterações pendentes por meio do comando `[tsm pending-changes apply](https://help.tableau.com/v0.0/server/pt-br/cli_pending-changes.htm#pending-changes-apply)`. Descarte quaisquer alterações pendentes que não queira aplicar por meio do `[tsm pending-changes discard](https://help.tableau.com/v0.0/server/pt-br/cli_pending-changes.htm#pending-changes-discard)`.

### Sinopse

`tsm initialize [options] [global options]`

### Opções

\-r,--start-server

Opcional. Deixa o servidor em execução após a conclusão da inicialização.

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