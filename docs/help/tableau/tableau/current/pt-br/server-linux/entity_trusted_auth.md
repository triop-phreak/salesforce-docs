---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb90815faaf17c37d36aae3830929d57f9a0e6cc39f1077081259f123a77c372
title: Entidade trustedAuthenticationSettings
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/entity_trusted_auth.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/entity_trusted_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0359f98399ae4d689afa916a1ac29669094d0c40981140d85cdd1c788b443d43
description: Reference for the trustedAuthenticationSettings entity to configure trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Entidade trustedAuthenticationSettings

Antes de configurar a autenticação confiável, consulte [Autenticação confiável](https://help.tableau.com/current/server-linux/pt-br/trusted_auth.htm).

Use o modelo de arquivo de configuração abaixo para criar um arquivo json. Depois de preencher as opções com os valores adequados, passe o arquivo json e aplique as configurações com os seguintes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Modelo de configuração

Use este modelo para definir as configurações de autenticação confiável.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/current/server-linux/pt-br/config_file_example.htm).

Depois de concluir a configuração inicial da autenticação confiável, use a subcategoria [tsm authentication trusted <commands>](https://help.tableau.com/current/server-linux/pt-br/cli_authentication_tsm.htm#TSMTrusted) para definir mais valores.

{
"configEntities": {
	"trustedAuthenticationSettings": {
		"\_type": "trustedAuthenticationSettingsType",
		"trustedHosts": \["webserv1","webserv2","webserv3"\]
		}
	}
}

## Referência do arquivo de configuração

A lista a seguir inclui todas as opções que podem ser incluídas com o conjunto de entidades `"trustedAuthenticationSettings"`.

trustedHosts

Obrigatório.

Os endereços IP ou nomes do host de servidores da Web que solicitam tíquetes confiáveis do Tableau Server.

Essa opção tem uma lista de cadeias de caracteres, o que requer passar cada IP ou host entre aspas, separados por uma vírgula (sem espaço) e entre colchetes. Por exemplo: `["192.168.1.101","192.168.1.102","192.168.1.103"]` ou `["webserv1","webserv2","webserv3"]`.

Os valores que você especificar sobrescrevem qualquer configuração anterior. Portanto, é obrigatória a inclusão da lista completa de hosts ao configurar esse valor.

tokenLength

Opcional.

O valor pode ser definido como qualquer inteiro entre 9 e 255, inclusive.

Determina o número de caracteres em cada ticket confiável. A configuração padrão de `24` caracteres fornece 144 bits de aleatório. Esta opção é ignorada, a menos que `useV2Tickets` esteja definido como `true`, o que não é uma prática recomendada.

logLevel

Opcional.

`all` | `debug` | `info` | `warn` | `error` | `fatal` | `off`

Padrão: `info`

Especifica o nível de registro para processos relacionados à criação e recuperação de tickets confiáveis. Consulte [Alterar níveis de registro](https://help.tableau.com/current/server-linux/pt-br/logs_debug_level.htm).

timeoutInSeconds

Opcional.

Padrão: `180`

Especifica a duração (em segundos) para invalidar tickets confiáveis após sua criação.

tryCount

Opcional.

Inteiro.

Padrão: `10`

Especifica a quantidade de tentativas para criar uma entrada de ticket confiável.

use9DigitToken

Opcional.

`true` | `false`

Padrão: `false`

Quando definido como `true`, os tickets têm nove dígitos (como na versão 8.0 e anterior) e a opção `tokenLength` é ignorada. Esta opção é usada para o suporte temporário do código herdado.

**Aviso**: definir esta opção como `true` prejudica muito o poder de segurança da autenticação de tíquete confiável.

useV2Tickets

Opcional.

`true` | `false`

Padrão: `false`

Especifica se o Tableau Server deve retornar um formato de URL herdado para solicitações de tíquete confiáveis. O formato de URL herdado inclui uma cadeia de 24 caracteres codificada com Base64. A partir do Tableau Server 10.3, a URL retornada foi atualizada e inclui uma UUID codificada Base64 e uma cadeia de 24 caracteres aleatória e segura. Somente defina a opção como `true` se tiver implementado tíquetes confiáveis com código personalizado que exige o formato de URL herdado. Em vez disso, recomendamos atualizar o seu código personalizado para aceitar o novo formato de URL.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr></tr></tbody></table>