---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98fac4a1365f9bcd15725dec3cd8b86a1738a2a007173984d91990c14f457419
title: Conectores criados com o SDK do Web Data Connector 3.0
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29d598513bebfe90129042e555220860eaeec0c992b92434bed9e04c54c51e33
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Conectores criados com o SDK do Web Data Connector 3.0

O Web Data Connector 3.0 é a versão mais recente do conector de dados da Web, a solução do Tableau para conexão com dados em aplicativos e serviços da Web expostos por meio de APIs em vez de drivers ODBC/JDBC.

O SDK do Web Data Connector 3.0 fornece as ferramentas necessárias para criar seu próprio conector personalizado para dados da Web.Além disso, os conectores criados por parceiros podem ser usados no Tableau Exchange.

**Observação:** o Web Data Connector 3.0 fazia parte da versão 2022.3 do Tableau.

## Sobre o Web Data Connector 3.0

Diferentemente das iterações anteriores do conector de dados da Web e análogo ao SDK do Tableau Connector, o Web Data Connector 3.0 permite criar um conector personalizado para dados da Web e empacotar o conector como um arquivo .taco.Os conectores WDC 3.0 podem ser usados como qualquer conector baseado em driver criado usando o Tableau Connector SDK e não exigem que você hospede o conector em seu próprio servidor web.

Assim como outros conectores .taco, os conectores WDC 3.0 são arquivos .jar empacotados e assinados contendo um conjunto de arquivos XML e Javascript/TypeScript.Esses arquivos definem a aparência e o comportamento do conector, incluindo:

- Uma IU de conector baseada na Web
- Chamadas de API para recuperar dados do seu aplicativo ou endpoint de serviço
- Instruções para mapear os dados recuperados em extrações do Tableau

### Limitações do conector WDC 3.0

- Ao usar uma fonte de dados do WDC 3.0 em uma conexão no Tableau, _não_ há suporte para adicionar várias conexões a outras fontes de dados.
- O Web Data Connector 3.0 permanece somente para extração, mas permite que você visualize seus dados e publique sua análise como qualquer outra fonte de dados.

## Crie seu próprio conector

Para começar a criar seu próprio conector personalizado, consulte a [documentação oficial do Web Data Connector 3.0](https://help.tableau.com/current/api/webdataconnector/pt-br/index.html) .

## Use um conector criado com o SDK do Web Data Connector 3.0

Depois de criar um conector com o SDK do Web Data Connector 3.0, siga estas etapas para usá-lo com o Tableau:

1. Baixe o arquivo do conector, \[connector name\].taco.
2. Coloque o arquivo .taco no seguinte diretório (localização padrão):
    - Para 2021.2 e mais recente:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Para o Tableau Prep Builder</th><th>Para o Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\Meu repositório do Tableau\Connectors</li><li>macOS - /Users/[user]/Documents/Meu repositório do Tableau/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\Meu repositório do Tableau Prep\Connectors</li><li>MacOS: /Users//Documents/Meu repositório do Tableau Prep/Connectors</li></ul></td><td><ul><li><p>Windows: C:\Program Files\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Para 2021.1 e anteriores:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Para o Tableau Prep Builder</th><th>Para Tableau Server, Tableau Prep Conductor, Criação de fluxo do Tableau Prep</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\Meu repositório do Tableau\Connectors</li><li>macOS - /Users/[user]/Documents/Meu repositório do Tableau/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\Meu repositório do Tableau Prep\Connectors</li><li>MacOS: /Users//Documents/Meu repositório do Tableau Prep/Connectors</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Para habilitar seu conector para preparação, você também precisa adicionar o taco aos seguintes locais:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Criação de fluxo do Tableau Prep: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Observação:** após instalar o conector, ele aparecerá na lista de conectores no Tableau.

Ao encontrar um problema com a biblioteca do WDC, o simulador ou qualquer uma das amostras de desenvolvedor, [envie uma questão no Github](https://github.com/tableau/wdc3/issues).

## Conectar o Tableau aos dados

1. Inicie o Tableau e, em Conectar, selecione o nome do conector que você acabou de instalar.Para obter uma lista de conectores de dados completa, selecione Mais, em Para um servidor.
2. Digite as informações solicitadas e depois selecione Fazer logon.
3. Aguarde enquanto o conector recupera seus dados no Tableau.
4. Selecione a guia de planilha para iniciar a sua análise.

## Ordem de carregamento para conectores

Se um conector tiver a mesma classe de um conector já registrado, o novo conector será rejeitado.Os conectores carregados primeiro têm precedência quando dois conectores compartilham nomes de classe.

O Tableau carrega conectores por diretório na seguinte ordem:

1. Conectores Tableau inseridos
2. Conectores localizados em `C:\Program Files\Tableau\Connectors` (Windows) ou`/opt/tableau/connectors` (Linux)
3. Conectores localizados em `My Tableau Repository/Connectors`
4. (Opcional) Conectores no caminho dev especificado por `-DConnectPluginsPath`

## Problemas conhecidos (Tableau Server somente)

Ao tentar se conectar a um conector baseado em WDC 3.0 no Tableau Server, os usuários podem ver a mensagem de erro "O Tableau Server (versão <número da versão>) encontrou um erro ao trabalhar com esta planilha".

Esse erro ocorre porque o conector baseado no Conector de dados da Web 3.0 com o qual a pasta de trabalho foi criada não é compatível com um Tableau Server de vários nós.Isso foi resolvido em uma versão de manutenção.Para obter mais informações, consulte o artigo da base de conhecimento [Ao criar um site usando conectores baseados em WDC 3.0, você recebe HTTP 503 junto com o erro "encontrou um erro"](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/public/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) - Encontre informações e ferramentas para construir e testar seu próprio conector personalizado.
- [Usar conectores criados por parceiros no Tableau Exchange](https://help.tableau.com/current/public/desktop/pt-br/gallery_connectors.htm) - Encontre e instale um conector do Tableau Exchange.