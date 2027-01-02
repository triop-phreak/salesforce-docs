---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2ecc2e389b6c4aeec6a20c888f2050e614d7e68cfa3a35656370545c1f75239
title: tsm pending-changes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_pending-changes.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baabc39866bc842349fb61e0988ece3d9a907ad175d59f1ff35c2abce0b42ddb
description: Reference for tsm pending-changes commands to apply, discard, or list pending Tableau Server changes.
---
[Pular para o conteúdo principal](#main-content)

# tsm pending-changes

Use os comandos `tsm pending-changes` para aplicar, descartar ou visualizar alterações de configuração e de topologia pendentes no Tableau Server.

As senhas e os segredos inseridos durante a configuração do TSM são criptografados após salvá-los. Os segredos permanecem criptografados até, durante e depois de você aplicar as alterações pendentes. Para obter mais informações sobre o armazenamento de segredos, consulte [Gerenciar segredos do servidor](https://help.tableau.com/current/server-linux/pt-br/security_secret_storage.htm#Understa).

- [tsm pending-changes apply](#pending-changes-apply)
- [tsm pending-changes discard](#pending-changes-discard)
- [tsm pending-changes list](#pending-changes-view)

## tsm pending-changes apply

Use o comando `tsm pending-changes apply` para aplicar alterações de configuração ou topologia pendentes do Tableau Server.

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt.

### Sinopse

`tsm pending-changes apply [global options]`

### Opções

\-iw, --ignore-warnings

Opcional.

Ignore restrições em nível de alerta.

\--ignore-prompt

Opcional.

Cancela o prompt de reinicialização. Isso cancela apenas o prompt. O comportamento de reinicialização fica inalterado.

\--request-timeout <tempo limite em segundos>

Opcional.

Aguarde o tempo predefinido para que o comando seja concluído. O valor padrão é 1800 (30 minutos).

## tsm pending-changes discard

Usa o comando `tsm pending-changes discard` para descartar alterações de configuração ou topologia pendentes do Tableau Server.

### Sinopse

`tsm pending-changes discard [options] [global options]`

### Opções

\--config-only

Opcional.

Descarta apenas as alterações de configuração pendentes.

\--topology-only

Opcional.

Descarta apenas as alterações de topologia pendentes.

## tsm pending-changes list

Lista as alterações de configuração e topologia pendentes para o Tableau Server. As alterações que não exijam uma reinicialização do servidor serão listadas como não exigindo uma reinicialização. Se nenhuma das alterações pendentes exigir uma reinicialização, uma mensagem será exibida dizendo que as alterações não requerem uma reinicialização do servidor. Se alguma alteração na lista exigir uma reinicialização, toda a lista de alterações pendentes resultará em uma reinicialização. Para obter mais informações sobre configuração dinâmica ou alterações de topologia, consulte [Alterações de topologia dinâmica do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_hot_topo.htm).

### Sinopse

`tsm pending-changes list [options] [global options]`

### Opções

\--config-only

Opcional.

Lista apenas as alterações de configuração pendentes.

\--topology-only

Opcional.

Lista apenas as alterações de topologia pendentes.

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