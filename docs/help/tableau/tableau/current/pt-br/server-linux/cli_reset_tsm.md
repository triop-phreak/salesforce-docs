---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21a93db7c28fd5bc5cd5eb79d66c14eb3542a0dbd5e3e52d61d8850d14a37814
title: tsm reset
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3e92f41bb0f4f09fa4ceef0afe35a94c71f53d808344b393e68a1f35464c4bf
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Pular para o conteúdo principal](#main-content)

# tsm reset

Use o comando `tsm reset` para limpar o usuário administrador inicial para que possa inserir um novo. Depois de executar o `tsm reset`, é necessário executar novamente o comando `tabcmd [initialuser](https://help.tableau.com/current/server-linux/pt-br/tabcmd_cmd.htm#initialu)` para criar um novo administrador inicial. O novo nome não pode ser o mesmo nome de usuário do antigo usuário administrador.

Para usar o usuário administrador inicial existente:

1. Execute `tsm reset` para redefinir o usuário inicial existente.
2. Execute `tabcmd initialuser` para criar um novo administrador inicial.
3. Execute `tsm reset` para redefinir o novo usuário administrador.
4. Execute `tabcmd initialuser` para recriar o administrador inicial original.

Se a sua organização estiver usando o Active Directory ou o LDAP para o repositório de identidades do Tableau, a conta e a senha especificadas deverão corresponder a uma conta no diretório.

### Sinopse

`tsm reset[option] [global options]`

### Opção

\-d,--delete-all-sessions

Opcional.

Excluir todas as sessões de usuário ativo quando o servidor for redefinido.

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