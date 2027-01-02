---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5282afbadb466acb07c0e431957bc90fb31d6da73a8a32e545a3f2c79bc7cbe
title: Entidade kerberosSettings
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a5d96db824d45daf5dc14fb467095bf7084d553e383299b664e33a79c3065c2
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Pular para o conteúdo principal](#main-content)

# Entidade kerberosSettings

Antes de configurar a autenticação do Kerberos, revise [Requisitos do Kerberos](https://help.tableau.com/v0.0/server-linux/pt-br/kerberos_requ.htm).

Use o modelo de arquivo de configuração abaixo para criar um arquivo json. Depois de preencher as opções com os valores adequados, passe o arquivo json e aplique as configurações com os seguintes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Modelo de configuração

Use esse modelo para configurar as definições do Kerberos.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/v0.0/server-linux/pt-br/config_file_example.htm).

Após finalizar a configuração inicial da autenticação do Kerberos, use a subcategoria [tsm authentication kerberos <commands>](https://help.tableau.com/v0.0/server-linux/pt-br/cli_authentication_tsm.htm#TSMKerb) para definir valores adicionais.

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