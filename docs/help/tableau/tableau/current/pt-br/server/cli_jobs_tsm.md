---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c264f59058f386bb4d3ce707806f3fd32fa9b989e96263e00e26e655c33e11c6
title: tsm jobs
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server/pt-br/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6674c7e2ef6057268985686bea90cbedb30734fde6277af735c1b3a52d57b65
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[Pular para o conteúdo principal](#main-content)

# tsm jobs

É possível usar os comandos `tsm jobs` para listar, se reconectar a e cancelar trabalhos.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

Cancela um trabalho no servidor. Qualquer trabalho pode ser cancelado antes de começar a ser executado (quando enfileirado). Apenas determinados trabalhos podem ser cancelados enquanto já estão em execução: Limpeza, Descomissionamento de Armazenamento de Arquivo, Gerar Backup, Reiniciar Servidor, Iniciar Servidor. Para obter mais informações sobre cancelar trabalhos, consulte [Cancelar trabalhos do TSM](https://help.tableau.com/current/server/pt-br/tsm-jobs-cancel.htm).

### Sinopse

`tsm jobs cancel --id <jobID> [global options]`

### Opções

\-i,--id <jobID>

Obrigatório.

Id do trabalho a ser cancelado.

## tsm jobs list

Lista trabalhos assíncronos no servidor.

### Sinopse

`tsm jobs list [--status <status>] [global options]`

### Opções

\-t,--status <status>

Opcional.

Filtra trabalhos que correspondem ao status fornecido.

## tsm jobs reconnect

Reconecta a um trabalho assíncrono para exibir seu progresso. Se nenhuma Id de trabalho for especificada, ele se reconecta ao trabalho mais recente.

### Sinopse

`tsm jobs reconnect[--id <jobID>] [global options]`

### Opções

\-i,--id <jobID>

Opcional.

Especifica a id do trabalho que deve ser reconectado.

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