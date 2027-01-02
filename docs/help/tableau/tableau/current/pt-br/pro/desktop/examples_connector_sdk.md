---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56ab16f342750052296f1ea9536c3bf0980b314bed4b44029c34e313d37c29bc
title: Conectores criados com o Tableau Connector SDK
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b90cf85e5ca656dbf78b24aee8fea02db0875c900f1fb93c0dc507961b406cf9
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Conectores criados com o Tableau Connector SDK

O Tableau tem ótima conectividade que permite visualizar dados de praticamente qualquer lugar.Além de suas dezenas de conectores embutidos e conectores adicionais criados por parceiros (disponíveis na [Galeria do Tableau Exchange](https://extensiongallery.tableau.com/)), o Tableau oferece as ferramentas para criar um conector personalizado com o Tableau Connector SDK.

**Observação:** os conectores criados usando o Tableau Connector SDK às vezes são chamados de plugins porque eles "conectam" o Tableau para que você possa se conectar aos seus dados.

## Sobre o Tableau Connector SDK e arquivos conectores

Você pode usar o Tableau Connector SDK para criar e personalizar um conector.Conectores criados por parceiros (sejam eles criados por você ou por outra pessoa) normalmente aceitam a maioria dos mesmos recursos que conectores incorporados do Tableau.Isso inclui [a definição de uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm), [visualização de seus dados](https://help.tableau.com/current/pro/desktop/pt-br/getstarted_buildmanual_ex1basic.htm), [publicação para um servidor](https://help.tableau.com/current/pro/desktop/pt-br/publish_overview.htm) (se o servidor tiver o conector) e assim por diante.

Cada conector é composto por um conjunto de arquivos XML e JavaScript, fechados em um único arquivo .jar em pacotes e uma extensão de arquivo ".taco".Este arquivo .TACO é assinado pelo desenvolvedor usando uma autoridade de certificado público confiável. Os arquivos XML e JavaScript são arquivos de configuração que descrevem:

- Elementos de interface do usuário necessários para coletar a entrada do usuário e criar uma conexão com uma fonte de dados
- Qualquer dialeto ou personalizações necessárias para a conexão
- Como conectar usando o driver ODBC ou JDBC.

Um conector desenvolvido usando o Tableau Connector SDK é apropriado para se conectar a um driver ODBC ou JDBC que interfaces usando SQL.A tecnologia subjacente funciona bem com bancos de dados de relacionamento.

## Suporte para conectores criados por parceiros

Os conectores criados por parceiros não são aceitos diretamente pelo Tableau.No entanto, se precisar de ajuda, existem alguns lugares onde você pode procurar mais informações.

- Algumas páginas de parceiros no Tableau Exchange fornecem um link de Suporte direto para ajuda.
- Procure um link de suporte ou arquivo README na página Baixar driver associada ao seu conector.
- Entre em contato com os criadores do conector através do link do Site do desenvolvedor no Tableau Exchange.

## Crie seu próprio conector

Para criar seu próprio conector personalizado, use as ferramentas e instruções no repositório do [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) no GitHub.

**Observação:** ao encontrar um problema com o SDK ou qualquer uma das amostras de desenvolvedor, [envie um problema no GitHub](https://github.com/tableau/connector-plugin-sdk/issues).

## Enviar um conector para o Tableau Exchange

Se você quiser enviar seu conector para o Tableau Exchange, siga as etapas descritas no SDK do Tableau Connector ([](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission)https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Usar um conector criado com o Tableau Connector SDK

Depois de criar um conector com o Tableau Connector SDK, siga estas etapas para usá-lo com o Tableau:

1. Baixe o arquivo do conector, \[connector name\].taco.
2. Coloque o arquivo .taco no seguinte diretório (localização padrão):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Para o Tableau Prep Builder</th><th>Para Tableau Server, Tableau Prep Conductor, Criação de fluxo do Tableau Prep</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\Meu repositório do Tableau\Connectors</li><li>macOS - /Users/[user]/Documents/Meu repositório do Tableau/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\Meu repositório do Tableau Prep\Connectors</li><li>MacOS: /Users//Documents/Meu repositório do Tableau Prep/Connectors</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. Antes de se conectar, instale o driver ODBC ou JDBC.Siga as instruções de instalação do driver fornecidas pela fonte de dados.

Uma vez instalado o conector, ele aparecerá na lista de conectores no Tableau.

## Conectar o Tableau aos dados

1. Inicie o Tableau e, em Conectar, selecione o nome do conector que você acabou de instalar.Para obter uma lista de conectores de dados completa, selecione Mais, em Para um servidor.
2. Digite as informações solicitadas e depois selecione Fazer logon.
3. Aguarde enquanto o conector recupera seus dados no Tableau.
4. Selecione a guia de planilha para iniciar a sua análise.

## Sobre a ordem de carregamento para conectores

Se um conector tiver a mesma classe de um conector já registrado, o novo conector será rejeitado.Isso significa que os conectores carregados primeiro têm precedência, quando dois conectores compartilham o mesmo nome de classe.

O Tableau carrega conectores por diretório na seguinte ordem:

1. Conectores Tableau inseridos
2. Conectores localizados em `C:\Program Files\Tableau\Connectors` (Windows) ou`/opt/tableau/connectors` (Linux)
3. Conectores localizados em `My Tableau Repository/Connectors`
4. (Opcional) Conectores no caminho dev especificado por `-DConnectPluginsPath`

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) - Encontre informações e ferramentas para construir e testar seu próprio conector personalizado.
- [Usar conectores criados por parceiros no Tableau Exchange](https://help.tableau.com/current/pro/desktop/pt-br/gallery_connectors.htm) - Encontre e instale um conector do Tableau Exchange.