---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9953ba05ea58eaf7ffc9bd2df04d764af25ecd44095796fea06edb19a0ad8972
title: tsm email
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/cli_email.md
canonical_url: https://help.tableau.com/current/server/pt-br/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8970319c997cd1e8d495c6286c730c0612b420cc6b878f43cb5d304a39e60658
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Pular para o conteúdo principal](#main-content)

# tsm email

Use o comando `tsm email` para exibir e testar a configuração SMTP.

Para obter mais informações sobre a configuração do SMTP, consulte [Configurar o SMTP](https://help.tableau.com/current/server/pt-br/config_smtp.htm).

## tsm email test-smtp-connection

Execute este comando para testar a conexão STMP. Ao ser executado, o TSM tentará estabelecer uma conexão com o servidor SMTP configurado para o Tableau Server. O TSM também retornará um status de conexão e os detalhes da configuração do SMTP.

Em alguns casos, o comando retornará um status falso-positivo. Por exemplo, se o servidor Postfix SMTP estiver definido para exigir TLS, mas o Tableau Server não estiver configurado para TLS, a conexão será estabelecida e o TSM relatará uma conexão bem-sucedida. No entanto, nesse cenário, na verdade, o Postfix rejeita a mensagem de e-mail após a conexão do TSM.

### Sinopse

`tsm email test-smtp-connection [global options]`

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