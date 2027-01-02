---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc4905210cd701eebfb95d92b9ffb8b414c55ef5f4df013ddf2b6ab575538855
title: Entidade de web-data-connector-settings
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a372b6d5082a7e151d4940052b044113999accdc37bbf0793f0ff73366275fd
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[Pular para o conteúdo principal](#main-content)

# Entidade de web-data-connector-settings

Esta entidade é usada para gerenciar as configurações do conector de dados da Web (WDC). Para saber mais sobre o uso de WDCs no Tableau Server, consulte [Conectores de dados da Web no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/datasource_wdc.htm) e [tsm data-access](https://help.tableau.com/current/server-linux/pt-br/cli_data-access.htm).

Use o modelo de arquivo de configuração abaixo para criar um arquivo .json. Depois de preencher as opções com os valores correspondentes, passe o arquivo .json e aplique as configurações usando os seguintes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Configurações do conector de dados da Web

As configurações do conector de dados da Web (WDC) no modelo abaixo especificam se os WDCs estão habilitados, se a atualização de WDCs está habilitada e as listas seguras principais e secundárias. As listas seguras indicam quais URLs do WDC são aprovadas para uso na instalação do Tableau Server e os domínios ou URLs nos quais um conector pode enviar e receber solicitações.

### Modelo de configuração

Use este modelo para definir as configurações do WDC.

**Importante:** todas as opções de entidade diferenciam maiúsculas de minúsculas.

Para obter mais explicações sobre arquivos de configuração, entidades e chaves, consulte [Exemplo de arquivo de configuração](https://help.tableau.com/current/server-linux/pt-br/config_file_example.htm).

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*"
          \]
        },
        "https://www.mysite.com:443/coolwdc/": {
          "secondaryWhitelist": \[
          "https://www.mysite.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

### Referência do arquivo de configuração

Esta tabela contém todas as opções que podem ser incluídas no conjunto de entidades `web-data-connector-settings`.

\_type

Obrigatório.

Valor: `webDataConnectorSettingsType`

Não altere.

refreshEnabled

Defina como `false` para desabilitar a atualização de WDCs. O padrão é `true`.

lista autorizada

Obrigatório.

Pode conter um ou mais conjuntos de correspondência de listas seguras e listas seguras secundárias (um conjunto por WDC). A primeira URL fornecida é a lista segura, é nela que você especifica a URL e a porta do WDC, formatados da seguinte maneira:

`<scheme>://<host>:<port>/<path>`

Para muitos WDCs, o valor `<port>` é 443, que é a porta padrão para HTTPS, mas é possível verificar o valor para o seu conector ao analisar os detalhes da fonte de dados no Tableau Server ou no Tableau Cloud.

secondaryWhitelist

Obrigatório.

Especifica os domínios ou URLs aos quais um conector pode enviar solicitações e receber solicitações de, por exemplo, bibliotecas JavaScript externas, REST APIs ou arquivos locais. Para adicionar um domínio inteiro a esta lista de segurança secundária, você pode usar uma expressão curinga `.*` no final da URL, como mostrado no exemplo a seguir:

`https://www.example.com/.*`  

enabled

Defina como `false` para desabilitar o uso de WDCs. O padrão é `true`.