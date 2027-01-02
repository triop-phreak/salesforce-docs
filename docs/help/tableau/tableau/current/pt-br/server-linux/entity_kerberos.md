---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f0df84aada585be2aaf7d8a8eecc33892d332743b8702766aa3e71490f98f03
title: Entidade kerberosSettings
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fa8cfe7de53094083dcf84800ac3ed055a53a5ca82bdcdb18a7f46291e8d322
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Pular para o conteúdo principal](#main-content)

# Entidade kerberosSettings

Antes de configurar a autenticação do Kerberos, revise [Requisitos do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_requ.htm).

Use o modelo de arquivo de configuração abaixo para criar um arquivo json. Depois de preencher as opções com os valores adequados, passe o arquivo json e aplique as configurações com os seguintes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Modelo de configuração

Use esse modelo para configurar as definições do Kerberos.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/current/server-linux/pt-br/config_file_example.htm).

Após finalizar a configuração inicial da autenticação do Kerberos, use a subcategoria [tsm authentication kerberos <commands>](https://help.tableau.com/current/server-linux/pt-br/cli_authentication_tsm.htm#TSMKerb) para definir valores adicionais.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## Referência do arquivo de configuração

A lista a seguir inclui todas as opções que podem ser incluídas com o conjunto de entidades `"kerberosSettings"`.

Opção

Valor

enabled

Opções: `true` ou `false`.

Habilita a autenticação do Kerberos.

keytabFile

Obrigatório.

Caminho para um arquivo keytab válido do Kerberos.

dBClasses

Lista separada por vírgulas de classes de banco de dados para credenciais globais. Pode ser exigida para conexões com fontes de dados Cloudera.