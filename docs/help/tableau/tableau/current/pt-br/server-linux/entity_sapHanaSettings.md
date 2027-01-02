---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb527fe03a30a4bcf084f7eb5d04604ea496af67b8db97cc370f619d8ff2e78b
title: Entidade sapHanaSettings
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1572d91187a2d651af29314faf5ecc8faf72651ec689a99cf14b05398dff6e0
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Pular para o conteúdo principal](#main-content)

# Entidade sapHanaSettings

Use a entidade sapHanaSettings para configurar a delegação SAML para SAP HANA.

Consulte [Configurar SSO para SAP HANA](https://help.tableau.com/current/server-linux/pt-br/config_sap_hana_sso.htm) antes de continuar.

Use o modelo de arquivo de configuração abaixo para criar um arquivo json. Depois de preencher as opções com os valores adequados, passe o arquivo json e aplique as configurações com os seguintes comandos:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Configurações SAML  do SAP HANA

As configurações no modelo abaixo especificam as configurações do Tableau Server em um cenário de delegação SAML com SAP HANA.

### Modelo de configuração

Use este modelo para definir as configurações de autenticação confiável.

Todos os referenciados em configEntities devem estar no computador local. Não especifique caminhos UNC.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/current/server-linux/pt-br/config_file_example.htm).

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### Referência do arquivo de configuração

Esta tabela contém todas as opções que podem ser incluídas no conjunto de entidades `"gatewaySettings"`.

enabled

Obrigatório.

Valores: `true` ou `false`

usernameFormat

Valores: `username`, `domain_and_username`, ou `email`

Especifica o formato de credencial do nome de usuário.

usernameCase

Valores: `lower`, `upper`, ou `preserve`

Especifica o caso de nome da entrada do usuário.

certFile

Especifica o caminho do arquivo e o nome do arquivo de certificado no computador local.

Por exemplo, `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Especifica o caminho do arquivo e o nome da chave de certificado no computador local.

Por exemplo, `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.