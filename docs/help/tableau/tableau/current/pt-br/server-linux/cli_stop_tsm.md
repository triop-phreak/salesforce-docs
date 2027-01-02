---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 569fd09dca76951a8878d5bf44e8727b07e67dea85f2566ca6ee46f6f19ba43c
title: tsm stop
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fadd68d98f2b1f29c78ca4718d0be026871673c8e8e0f6157d4274ec4901ac29
description: Reference for the tsm stop command to stop Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# tsm stop

É possível usar o comando `tsm stop` para interromper o Tableau Server. Se o Tableau Server já estiver interrompido, esse comando não faz nada.

### Sinopse

`tsm stop [option] [global options]`

### Opções

\--ignore-node-status <nodeID>

Opcional.

Ignore o status do nó ou dos nós especificados ao determinar se houve uma interrupção do servidor. Essa opção é útil para a remoção de um nó danificado. Separe vários nós por vírgulas.

Por exemplo, se os nós 2, 3 e 5 não estiverem respondendo corretamente: `tsm stop --ignore-node-status node2,node3,node5`

**Observação:** opção adicionada na versão 2020.1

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