---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e92ca4c131c9457325ca493176395f104c5cd20aaacd0b2cc0cac8e44b90a414
title: tsm register
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc9b7633be5a05bd31ff68de5abd86445744904749fd8c6da165522ebc00e003
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Pular para o conteúdo principal](#main-content)

# tsm register

É possível usar o comando `tsm register` para registrar o Tableau Server. Esse comando permite exibir o modelo do arquivo de registro (por meio da opção `--template`) ou fornecer o caminho para um arquivo de registro completo (por meio da opção `--file`). É obrigatório o uso de uma dessas duas opções ao chamar o comando `tsm register`.

### Sinopse

`tsm register --template | --file <registration-filename> [global options]`

### Opções

\--file <registration-filename>

Obrigatório.

Caminho para o arquivo que contém os dados de registro.

\--template

Obrigatório.

Exibe o modelo do arquivo de registro.

### Campos de registro

O arquivo de registro contém estes campos.

`first_name`

O nome da pessoa que está registrando Tableau Server.

`last_name`

O sobrenome da pessoa que está registrando Tableau Server.

`phone`

O número de telefone da pessoa de contato referente a este registro.

`email`

O endereço de e-mail da pessoa de contato referente a este registro.

`company`

O nome da organização que está registrando Tableau Server.

`industry`

O setor da organização.

`company_employees`

O número de funcionários na organização.

`department`

O departamento da pessoa que está registrando Tableau Server dentro da organização.

`title`

O cargo da pessoa que está registrando Tableau Server.

`city`

A cidade em que a organização ou o indivíduo está localizado.

`state`

O estado ou província onde a organização ou o indivíduo está localizado.

`zip`

O código postal ou CEP onde a empresa ou o registro individual está localizado.

`country`

O país em que a organização ou o indivíduo está localizado.

`opt_in`

Indica sua preferência para receber comunicações de marketing do Tableau. O valor padrão é `false` para muitos países. Leis específicas de cada país podem afetar o padrão para esse campo. Para obter mais informações, consulte [Informações de privacidade](https://www.salesforce.com/ap/company/privacy/) no site do Salesforce.

`eula`

Confirma que você aceita o Contrato de licença do usuário final (EULA). O valor padrão é `accept`. Você deve aceitar o EULA para usar o Tableau Server. Se você não aceitar, não poderá executar o Tableau Server.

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