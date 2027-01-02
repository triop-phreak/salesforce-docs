---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cfcbc213efcfd536a4178df03ca1a8a6bdceb3f503f56fce108d335660b1d45
title: tsm configuration
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_configuration_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_configuration_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c48f44eeb7e020ea1778432525da4eab1dfbab7b1534eb2aac76d1afcdbb59e5
description: Reference for tsm configuration commands to get, set, and update Tableau Server configuration keys.
---
[Pular para o conteúdo principal](#main-content)

# tsm configuration

É possível usar os comandos de `tsm configuration` para obter, definir e atualizar os valores de chave de configuração.

## Respostas "Chave desconhecida"

Determinadas chaves de configuração retornarão a resposta “Chave desconhecida” quando você tentar obter o valor atual ou definir um novo valor. Se isso acontecer, verifique se você escreveu a chave corretamente, incluindo a capitalização adequada. Para alterar o valor, use a opção `--force-keys` no comando `tsm configuration set`. Para obter uma lista das chaves de configuração que podem ser alteradas, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

## Respostas com valor "Null"

Certas chaves de configuração têm um valor padrão específico, mas retornarão uma resposta "Null" quando você tentar obter seu valor atual. Essas chaves usam um padrão derivado do código do Tableau Server. Se uma chave estiver listada como tendo um padrão específico nas [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm) e o comando `tsm configuration get` retorna "Null" para o valor atual, o valor padrão é determinado pelo código que executa o Tableau Server. Você pode definir o valor-chave usando`tsm configuration set`, mas isso não é necessário, a menos que você queira alterar o valor.

- [tsm configuration get](#TSMGet)
- [tsm configuration list-dynamic-keys](#TSMListDynamicKeys)
- [tsm configuration set](#TSMSet)

## tsm configuration get

Visualize a configuração e a topologia do servidor atual.

### Sinopse

`tsm configuration get --key <config.key> [global options]`

### Opção

\-k, --key

Obrigatório.

Obtém o valor atual da chave de configuração especificada.

## tsm configuration list-dynamic-keys

Visualize todas as chaves de configuração que podem ser definidas dinamicamente (sem reiniciar o Tableau Server).

### Sinopse

`tsm configuration list-dynamic-keys [global options]`

## tsm configuration set

Define ou importa a configuração ou topologia do servidor.

É opcional colocar `<config.key>` e `<config_value>` entre aspas; se houver espaços, coloque a chave ou o valor entre aspas.

**Observação:** Depois de definir um valor de chave de configuração, aplique as alterações de configuração pendentes usando o comando `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply)`. Até que faça isso, o novo valor não será usado pelo Tableau ou mostrado nos resultados de um comando `tsm configuration get`. Veja as alterações pendentes usando o `tsm pending-changes list`. Para obter mais informações, consulte [tsm pending-changes](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm).

### Sinopse

`tsm configuration set --key <config.key> --value <config_value> [global options]`

### Opções

\-k,--key <config.key>

Obrigatório.

Chave de configuração.

\-v,--value <config\_value>

Obrigatório. A partir das versões de manutenção de março (versões 2021.2.10, 2021.3.9, 2021.4.5 ), se você não incluir essa opção, receberá uma solicitação do valor.

Valor de configuração

\-d

Opcional.

Redefina o valor da configuração como o padrão.

\-frc, --force-keys

Opcional.

Faça com que uma chave seja adicionada à configuração, mesmo que não tenha existido anteriormente.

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