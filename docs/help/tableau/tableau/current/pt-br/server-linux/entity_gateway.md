---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78bb06fa7d8196da27d8eb87d8626b8f2d31d422b6e281cb9dfeda162a7937e0
title: Entidade gatewaySettings
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/entity_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/entity_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d8ac89edceade83e761096ce5585c8b32a209846ec418d4dbd60884c3352618
description: Reference for the gatewaySettings entity to configure the Tableau Server gateway via JSON.
---
[Pular para o conteúdo principal](#main-content)

# Entidade gatewaySettings

É necessário definir as configurações de gateway do computador do Tableau Server.

Use o modelo de arquivo de configuração abaixo para criar um arquivo json. Depois de preencher as opções com os valores adequados, passe o arquivo json e aplique as configurações com os seguintes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Configurações do gateway

As configurações do gateway no modelo abaixo especificam as definições HTTP do Tableau Server. Recomendamos usar o SSL/TLS. O Tableau Server é inserido no código para usar a porta 443 do SSL/TLS. Portanto, se o SSL for habilitado, não é necessário atualizar a entidade gatewaySettings.

### Modelo de configuração

Use este modelo para definir as configurações do gateway.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/current/server-linux/pt-br/config_file_example.htm).

{
  "configEntities": {
	 "gatewaySettings": {
	  "\_type": "gatewaySettingsType",
	   "port": 80,
	   "sslRedirectEnabled": true,
	   "publicHost": "localhost"
	 }
	}			
 }

### Referência do arquivo de configuração

Esta tabela contém todas as opções que podem ser incluídas no conjunto de entidades `"gatewaySettings"`.

\_type

Obrigatório.

Valor: `"gatewaySettingsType"`

Não altere.

port

Especifica a porta HTTP. A porta 80 é a Padrão.

sslRedirectEnabled

Opções: `true` ou `false`.

publicHost

Especifica o nome de host do serviço http/s.

trustedIPs

Especifica endereços IP confiáveis que se comunicam com o Tableau Server. Os endereços IP confiáveis incluem servidores proxy de upstream e servidores que são usados para autenticação confiável no Server. Consulte [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/proxy.htm) e [Adicionar endereços IP confiáveis ou nomes de host ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trustIP.htm).

Se estiver executando o Tableau Server em um cluster, todos os outros nós do cluster serão incluídos automaticamente no arquivo de configuração correspondente que esta entidade atualiza. Sendo assim, se especificar um novo valor para `trustedIPs`, inclua os endereços IP dos outros nós no valor.

Essa opção tem uma lista de cadeias de caracteres, o que requer passar cada IP ou host entre aspas, separados por uma vírgula (sem espaço) e entre colchetes. Por exemplo: `["192.168.1.101","192.168.1.102","192.168.1.103"]` ou `["webserv1","webserv2","webserv3"]`.

trustedHosts

Especifica endereços IP confiáveis que se comunicam com o Tableau Server. Normalmente este valor contém uma lista de servidor proxy de upstream. Os valores no trustedHosts são usados para determinar os objetivos de solicitação do cliente.

Se estiver executando o Tableau Server em um cluster, todos os outros nós do cluster serão incluídos automaticamente no arquivo de configuração correspondente que esta entidade atualiza. Sendo assim, se especificar um novo valor para `trustedIPs`, inclua os endereços IP dos outros nós no valor.

Essa opção tem uma lista de cadeias de caracteres, o que requer passar cada IP ou host entre aspas, separados por uma vírgula (sem espaço) e entre colchetes. Por exemplo: `["192.168.1.101","192.168.1.102","192.168.1.103"]` ou `["webserv1","webserv2","webserv3"]`.