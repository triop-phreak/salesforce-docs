---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b10a726c993ac59ac5a21db4bf4c4193d56c3b85adef67f96702cb0522a07180
title: tsm user-identity-store
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_user-identity_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_user-identity_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d595bfaf76d3ed2f7983e4f3f66511fb4606d16dc95038041f8e4bdc07d93f0
description: Reference for tsm user-identity-store commands to modify identity store settings after install.
---
[Pular para o conteúdo principal](#main-content)

# tsm user-identity-store

É necessário usar os comandos `tsm user-identity-store` para modificar as configurações do armazenamento de identidades do Tableau Server após a configuração inicial.

A configuração inicial do armazenamento de identidades é parte do processo de instalação. Consulte [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm).

Para uma introdução aos conceitos do armazenamento de identidades, consulte [Repositório de identidades](https://help.tableau.com/current/server-linux/pt-br/plan_identity_store.htm).

Para a tabela de referência de configuração do LDAP/Active Directory, consulte [Referência de configuração do armazenamento de identidades externo](https://help.tableau.com/current/server-linux/pt-br/ldap_config.htm).

- [get-group-mappings](#TSMGroupMap)
- [get-user-mappings](#TSMUserMap)
- [list](#TSMUIList)
- [set-connection](#TSMSetConnection)
- [set-group-mappings](#TSMSetGroupMap)
- [set-user-mappings](#TSMSetUserMap)
- [verify-group-mappings](#TSMverify-group-mappings)
- [verify-user-mappings](#TSMIDverify-user-mappings__[options])

## tsm user-identity-store get-group-mappings \[options\]

Exibe os mapeamentos do grupo do repositório de identidades .

### Sinopse

tsm user-identity-store get-group-mappings \[global options\]

## tsm user-identity-store get-user-mappings \[options\]

Exibe os mapeamentos do usuário do repositório de identidades.

### Sinopse

tsm user-identity-store get-user-mappings \[global options\]

## tsm user-identity-store list \[options\]

Lista a configuração de identidade de usuário.

### Sinopse

tsm user-identity-store list \[options\] \[global options\]

### Opções

\-v, --verbose

Opcional.

Lista todos os parâmetros de configuração.

## tsm user-identity-store set-connection \[options\]

Define parâmetros de conexão do repositório de identidades.

### Sinopse

tsm user-identity-store set-connection --kerbkeytab <kerbkeytab> \[options\] \[global options\]

### Opções

\-b,--bind <username and password | Kerberos>

Opcional.

Define o tipo de associação LDAP.

\-d,--domain <domain>

Opcional.

Nome de domínio.

\-hn,--hostname <hostname>

Opcional.

O nome de host do servidor LDAP. Você pode inserir um nome de host ou endereço IP para este valor. O host especificado aqui será usado para consultas de usuário/grupo no domínio primário. No caso em que as consultas de usuário/grupo estejam em outros domínios, o Tableau Server consultará o DNS para identificar o controlador de domínio apropriado.

\-kc,--kerbconfig <kerbconfig>

Opcional.

Caminho do arquivo de configuração do Kerberos.

\-kp,--kerbprincipal <kerbprincipal>

Opcional.

Kerberos Principal.

\-kt,--kerbkeytab <kerbkeytab>

Obrigatório.

Caminho do arquivo keytab do Kerberos.

\-l,--port <port>

Opcional.

Define o valor da porta LDAP.

\-lp,--ldappassword <ldappassword>

Opcional.

Senha LDAP.

\-lu,--ldapusername <ldapusername>

Opcional.

Define o valor de nome de usuário LDAP.

\-n,--nickname <nickname>

Opcional.

Nome NetBIOS (apelido).

## tsm user-identity-store set-group-mappings \[options\]

Define os mapeamentos do grupo de repositório de identidades e configura os diretórios LDAP que implementam um esquema arbitrário ou personalizado.

### Sinopse

tsm user-identity-store set-group-mappings \[options\] \[global options\]

### Opções

\-b,--basefilter <groupbasefilter>

Opcional.

Define o valor BaseFilter do grupo.

\-cn,--classnames <group\_classnames>

Opcional.

Substitui os valores padrão de nome da classe do usuário (contém a cadeia de caracteres "groupo”) pelos valores definidos aqui. É possível fornecer vários nomes de classe separados por vírgulas.

\-d,--description <description>

Opcional.

Descrição do grupo.

\-e,--groupemail <groupemail>

Opcional.

Valor de e-mail do grupo.

\-m,--member <member>

Opcional.

Define os membros do grupo.

\-n,--groupname <groupname>

Opcional.

Nome do grupo.

## tsm user-identity-store set-user-mappings \[options\]

Define os mapeamentos do usuário de repositório de identidades e configura os diretórios LDAP que implementam um esquema arbitrário ou personalizado.

### Sinopse

tsm user-identity-store set-user-mappings --certificate <certificate> \[options\] \[global options\]

### Opções

\-c,--certificate <certificate>

Opcional.

Localização do arquivo de certificado dos usuários.

\-cn,--classnames <user\_classnames>

Opcional.

Substitui os valores padrão de nome da classe do usuário ("user” e "inetOrgPerson”) pelos valores definidos aqui. É possível fornecer vários nomes de classe separados por vírgulas.

\-dn,--displayname <displayname>

Opcional.

Nome de exibição do usuário.

\-e,--email <email>

Opcional.

Endereço de e-mail do usuário.

\-jp,--jpegphoto <jpegfile>

Opcional.

Localização da imagem jpeg do usuário.

\-m,--memberof <groupname>

Opcional.

Grupo do qual o usuário é um membro.

\-t,--thumbnail <thumbnail>

Opcional.

Localização da miniatura do usuário.

\-ub,--basefilter <userbasefilter>

Opcional.

BaseFilter do usuário.

\-uu,--ldapusername <ldapusername>

Opcional.

Nome de usuário.

## tsm user-identity-store verify-group-mappings \[options\]

Valida a configuração para o mapeamento de grupos LDAP.

**Nota:** este comando usa as credenciais armazenadas em `[wgserver.domain.username](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserver-domain-username)` e `[wgserver.domain.password](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Se essas chaves não estiverem configuradas, o comando falhará mesmo se Tableau Server for conectado com êxito ao Active Directory.

### Sinopse

tsm user-identity-store verify-group-mappings --verify <group\_name> \[global options\]

### Opções

\-v,--verify <group\_name>

Opcional.

Nome do grupo a ser pesquisado.

## tsm user-identity-store verify-user-mappings \[options\]

Valida a configuração para o mapeamento de usuários LDAP.

**Nota:** este comando usa as credenciais armazenadas em `[wgserver.domain.username](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserver-domain-username)` e `[wgserver.domain.password](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Se essas chaves não estiverem configuradas, o comando falhará mesmo se Tableau Server for conectado com êxito ao Active Directory.

### Sinopse

tsm user-identity-store verify-user-mappings --verify <user\_name> \[global options\]

### Opções

\-v,--verify <user\_name>

Opcional.

Nome do usuário a ser pesquisado.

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