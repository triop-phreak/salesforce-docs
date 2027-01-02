---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6eb5a1f41fc71234bc2d5242b221cf108f2af6f2f3d44a6715634d64b1596711
title: tsm status
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb706b554a1a786e269ff640cbd54b93cb54580271f8a88a30d94a9c01caa4e0
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[Pular para o conteúdo principal](#main-content)

# tsm status

Você pode usar o comando `tsm status`para exibir o status do Tableau Server e serviços individuais (processos) executados como parte do Tableau Server.

### Sinopse

`tsm status [global options]`

### Opções

\-v, --verbose

Opcional.

Exibe o status para cada nó no cluster do Tableau Server.

`tsm status` retornará um destes possíveis status para um nó do Tableau Server:

- `RUNNING`: o nó está em execução sem status de erro para todos os serviços ou processos.
- `DEGRADED`: o nó está sendo executado com um ou mais serviços primários, como o repositório, em um estado de erro. Se você tiver uma única instância do serviço de mensagens e ela falhar, o Tableau Server continuará funcionando, mas o status será exibido como degradado e as mensagens de eventos poderão ser perdidas. Para obter mais informações, consulte [Serviço de mensagens do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_messaging_service.htm).
- `ERROR`: todos os serviços ou processos primários estão em estado de erro no nó.
- `STOPPED`: o nó é interrompido, sem status de erro.

Ao executar `tsm status` com a opção `--verbose`, o TSM retornará um status para cada serviço individual (processo). As possíveis mensagens de status incluem:

- `is running`: o serviço está em execução.
- `status is unavailable`: o status não pode ser determinado, assim como ocorre quando os serviços estão em inicialização.
- `is in a degraded state`: o serviço está em execução, mas retorna erros. Este status indica que o serviço não foi instalado corretamente, não foi configurado ou falhou de alguma forma.
- `is in an error state`: o serviço está em execução, mas retorna erros. Este status indica que o serviço não foi instalado corretamente ou não foi configurado.
- `is synchronizing`: o processo de armazenamento de arquivos está sincronizando com outra instância do Armazenamento de arquivos.
- `is decommissioning`: o processo de armazenamento de arquivos está sendo desativado.
- `is running (Active Repository)`: o repositório ativo está em execução. Este é o status esperado.
- `is running (Passive Repository)`: o repositório passivo está em execução. Este é o status esperado quando há dois repositórios configurados.
- `is stopped`: o serviço é interrompido. Isso não significa que um serviço esteja em um estado de erro ou problema. Alguns serviços só são executados quando necessário (o serviço de manutenção de banco de dados, por exemplo).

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