---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4a339720a8f429c5d0e8812dcd8468fbe81c89b7e60ecd34058ebfdc34f6927
title: "Criadores: conectar a dados na Web"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 741886783dcf88c7b4f1aa4ed9bc5271de6791c96f152364131e932ba5a60e82
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Criadores: conectar a dados na Web

Antes de criar uma pasta de trabalho e uma exibição na Web, para analisar seus dados na Web, é necessário conectar-se aos seus dados.O Tableau suporta a conexão a fontes de dados da Web publicadas pelo Tableau Desktop ou, diretamente, a dados por meio do Tableau Cloud, Tableau Server ou Tableau Public.

A partir de 2019.3, o Tableau Catalog está disponível como parte da oferta do Data Management para Tableau Server e Tableau Cloud.Quando o Tableau Catalog estiver habilitado no ambiente, além de navegar e conectar-se a dados do Explorer, você também pode fazer isso em mais tipos de dados, como bancos de dados e tabelas, do Tableau Catalog. Para obter mais informações sobre o Tableau Catalog, consulte "Sobre Tableau Catalog" na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).A partir de 2021.4, o Data Management inclui conexões virtuais, um ponto de acesso central aos dados.Para obter mais informações sobre as “Conexões virtuais e as políticas de dados”, consulte a ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm).

## Abrir a página Conectar-se a dados

Na Web, você usa a página Conectar-se a dados para acessar os dados.Depois de fazer logon no Tableau Cloud ou Tableau Server, você pode abrir esta página de duas maneiras:

- Página inicial \> Nova > Pasta de trabalho
- Explorer > Nova \> Pasta de trabalho

Se você estiver no Tableau Public, poderá abrir esta página no seu perfil de autor:

- Meu perfil \> Criar uma visualização

A caixa de diálogo Conectar-se a dados exibe uma lista rolável de conteúdo misto popular.Se você tem uma licença do Data Management, pode se conectar aos dados com uma conexão virtual e, se tem Data Management com o Tableau Catalog ativado, também pode se conectar a ativos externos, como bancos de dados, arquivos e tabelas.

O campo de pesquisa responsivo mostra uma lista de sugestões que é atualizada conforme você insere o texto.Filtre os resultados da pesquisa por tipo de dados, status de certificação ou outros filtros que dependem do tipo de dados selecionado.Por exemplo, alguns tipos de dados podem permitir que você filtre com base em marcas, tipo de conexão, avisos de qualidade de dados ou outros critérios.A aparência e o funcionamento das versões mais antigas da caixa de diálogo são um pouco diferentes, mas a função geral é semelhante.

![Conecte-se aos dados no Tableau Cloud com opções para se conectar a fontes de dados, conexões virtuais, bancos de dados e arquivos ou tabelas.](/tableau/current/pt-br/public/desktop/pt-br/Img/connect_to_data.png)

Na página Conectar-se a dados, as guias que você vê dependem do produto que você tem.

No Tableau Server, selecione uma das guias a seguir para conectar-se aos dados: Neste site, Arquivos e Conectores.

### Conectar-se a dados neste site

1. Selecione Neste site para navegar ou pesquisar as fontes de dados publicadas.
2. Selecione a fonte de dados em Nome e clique no botão Conectar.

**Observação:** além de conectar-se a fontes de dados, quando você tem o Data Management, é possível usar Neste site para se conectar a dados usando uma conexão virtual.Quando o Tableau Catalog está habilitado, também é possível se conectar a bancos de dados, arquivos e tabelas.

### Conectar-se a arquivos

O Tableau é compatível com carregamento de Excel, fontes de dados baseadas em texto (.xlsx, .csv, .tsv) e formatos de arquivo espaciais que exigem somente um arquivo (.kml, .geojson, .topojson, .json, arquivos no formato da Esri e os arquivos Geodatabases da Esri compactados em um \*.zip) diretamente no navegador.Na guia Arquivos do painel Conectar-se a dados, conecte-se a um arquivo o arrastando-o e soltando-o no campo ou clicando em Fazer upload por meio do computador.O tamanho máximo do arquivo que você pode carregar é 1 GB.

### Uso de conectores

Na guia Conectores, é possível conectar-se a dados armazenados em um banco de dados na nuvem ou em um servidor na sua empresa.É necessário fornecer informações de conexão para cada conexão de dados realizada.Por exemplo, para a maioria das conexões de dados, será necessário fornecer um nome de servidor e suas informações de logon.

Os [Conectores compatíveis](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) contêm informações sobre como conectar o Tableau a cada um desses tipos de conectores, a fim de configurar a sua fonte de dados.Se o conector que você precisa não for exibido na guia Conectores, será possível se conectar aos dados por meio do Tableau Desktop e publicar sua fonte de dados no Tableau Cloud ou no Tableau Server para a criação na Web.Saiba mais sobre como [Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm) no Tableau Desktop.

Quando o Tableau se conecta com sucesso aos dados, a página Fonte de dados é aberta para que você possa preparar os dados para análise e começar a criar a exibição.Para saber mais, consulte [Criadores: preparar dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_data_prep.htm).

#### Conectores do Tableau Server

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Esri Connector‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA (somente para conexões virtuais)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>Listas do SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Não disponível em servidores Linux.

\*\*O Google BigQuery precisa de OAuth ao criar fontes de dados da Web.Saiba mais sobre como os administradores do servidor podem [Configurar OAuth para Google.](https://help.tableau.com/current/server/pt-br/config_oauth_google.htm)

\*\*\*Atualmente, a criação na Web da Teradata não aceita a funcionalidade de banda de consulta.Consulte [Teradata](https://help.tableau.com/current/pro/desktop/pt-br/examples_teradata.htm) para obter mais detalhes.

‡Aceita conexões virtuais se você tiver o Data Management.Consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/server/pt-br/dm_vconn_overview.htm) na ajuda do Tableau Server para obter detalhes.

#### Tableau Catalog Conectores compatíveis

O Tableau Catalog oferece suporte à conexão com um subconjunto dos conectores de dados com o qual o Tableau Server é compatível.Se uma fonte de dados, um banco de dados, um arquivo ou uma tabela estiver esmaecido, você não poderá se conectar usando o Tableau Server.No entanto, é possível se conectar no painel Conectar do Tableau Desktop, se você tem as permissões corretas.

No Tableau Cloud, selecione uma das guias a seguir para conectar-se a dados: Neste site, Arquivos, Conectores e Modelos de painel.

### Conectar-se a dados neste site

1. Selecione Neste site para navegar ou pesquisar as fontes de dados publicadas.
2. Selecione a fonte de dados em Nome e clique no botão Conectar .

**Observação:** além de conectar-se a fontes de dados, quando você tem o Data Management, é possível usar Neste site para se conectar a dados usando uma conexão virtual.Quando o Tableau Catalog está habilitado, também é possível se conectar a bancos de dados, arquivos e tabelas.

### Conectar-se a arquivos

O Tableau suporta o upload de fontes de dados do Excel ou de texto (.xlsx, .csv, .tsv) diretamente no navegador.Na guia Arquivos do painel Conectar-se a dados, conecte-se a um arquivo do Excel ou de texto arrastando e soltando-o no campo ou clicando em Fazer upload por meio do computador.O tamanho máximo do arquivo que você pode carregar é 1 GB.

### Uso de conectores

Na guia Conectores, é possível conectar-se a dados armazenados em um banco de dados na nuvem ou em um servidor na sua empresa.É necessário fornecer informações de conexão para cada conexão de dados realizada.Por exemplo, para a maioria das conexões de dados, será necessário fornecer um nome de servidor e suas informações de logon.

[Conectores compatíveis](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) têm informações sobre como conectar o Tableau aos dados usando conectores.Se o conector que você precisa não for exibido na guia Conectores, será possível se conectar aos dados por meio do Tableau Desktop e publicar sua fonte de dados no Tableau Cloud ou no Tableau Server para a criação na Web.Saiba mais sobre como [Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm) no Tableau Desktop.

**Observação**: se você não conseguir se conectar aos seus dados do Tableau Cloud, verifique se o banco de dados está acessível publicamente.O Tableau Cloud pode se conectar somente a dados que são acessíveis na Internet pública.Se os dados estiverem protegidos por uma rede privada, você poderá se conectar usando o Tableau Bridge.Para saber mais, consulte [Publicadores: usar o Tableau Bridge para manter os dados atualizados do Tableau Cloud](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm).

#### Conectores do Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatível com o SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatível com MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (somente para conexões virtuais)‡</p><p>Listas do SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Para obter mais informações sobre o uso do padrão OAuth 2.0 para conexões Google BigQuery, OneDrive e Dropbox no Tableau Cloud, consulte [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm).

\*\*Atualmente, a criação na Web da Teradata não aceita a funcionalidade de banda de consulta. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/pt-br/examples_teradata.htm) para obter mais detalhes.

‡Aceita conexões virtuais se você tiver o Data Management. Consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm) na ajuda do Tableau Cloud para obter detalhes.

§O Tableau Cloud não oferece suporte a SSL usando o Google Cloud SQL.

#### Tableau Catalog Conectores compatíveis

O Tableau Catalog oferece suporte à conexão com um subconjunto dos conectores de dados com o qual o Tableau Cloud é compatível.Se uma fonte de dados, um banco de dados, um arquivo ou uma tabela estiver esmaecido, você não poderá se conectar usando o Tableau Cloud.No entanto, é possível se conectar no painel Conectar do Tableau Desktop, se você tem as permissões corretas.

### Usar Dashboard Starters

No Tableau Cloud, é possível criar e analisar dados do Navegador de vendas do LinkedIn, Oracle Eloqua, Salesforce, ServiceNow ITSM e QuickBooks Online usando Dashboard Starters.Na guia Modelo de painel, na lista de designs predefinidos, selecione uma opção e clique em Usar painel.Consulte [Modelos básicos de painel para fontes de dados baseadas em nuvem](https://help.tableau.com/current/pro/desktop/pt-br/starters.htm) para obter detalhes.

### Criação na Web com o Tableau Bridge

Ao criar exibições de dados ou trabalhar diretamente na Web no Tableau Cloud, o Tableau Bridge fornece suporte completo de consulta para uma ampla variedade de bancos de dados e ambientes de dados na nuvem:

- **Conectores nomeados**: você pode estabelecer conexões de dados totalmente novas diretamente durante as sessões de criação na Web para quaisquer conectores nomeados com suporte expostos no painel de conexão do Tableau Cloud.
- **Conectores não nomeados/genéricos**: a criação na Web é totalmente compatível com determinados conectores de banco de dados não nomeados ao modificar conteúdo que já aponta para uma arquitetura funcional pré-existente apoiada pelo Bridge. Isso inclui:
    
    - A opção Editar fonte de dados pode não estar disponível para todos os conectores não nomeados.
    - Edição de uma fonte de dados inserida dentro de uma pasta de trabalho existente e em funcionamento.

O Tableau não oferece suporte à edição de fontes de dados publicadas por meio da criação na Web em todos os cenários. As limitações são as seguintes:

- A opção **Editar fonte de dados** pode não estar disponível para fontes de dados publicadas que usam conectores não nomeados (genéricos). O botão aparece esmaecido.
- A edição de uma fonte de dados publicada ao vivo que contém diversas conexões com fontes de dados do Bridge não é suportada atualmente e resultará em erro.

Para obter mais informações, consulte [Conectividade com o Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm).

Selecione uma das guias a seguir para conectar-se aos dados: No Tableau Public, Arquivos e Conectores.

### Conectar-se a dados no Tableau Public

1. Selecione No Tableau Public para navegar ou pesquisar as fontes de dados publicadas.
2. Em uma fonte de dados, clique no botão Conectar .

### Conectar-se a arquivos

O Tableau suporta o upload de fontes de dados do Excel ou de texto (.xlsx, .csv, .tsv) diretamente no navegador.Na guia Arquivos do painel Conectar-se a dados, conecte-se a um arquivo do Excel ou de texto arrastando e soltando-o no campo ou clicando em Fazer upload por meio do computador.O tamanho máximo do arquivo que você pode carregar é 1 GB.

Se você não tiver um conjunto de dados, confira os [conjuntos de dados de amostra](https://public.tableau.com/pt-br/s/resources?qt-overview_resources=1#qt-overview_resources) gratuitos no site do Tableau Public.

### Uso de conectores

Na guia Conectores, é possível conectar-se a dados armazenados em um banco de dados na nuvem.É necessário fornecer informações de conexão para cada conexão de dados realizada.Por exemplo, para a maioria das conexões de dados, será necessário fornecer suas informações de logon.

[Conectores compatíveis](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) têm informações sobre como conectar o Tableau aos dados usando conectores.Se o conector que você precisa não for exibido na guia Conectores, será possível se conectar aos dados por meio do Tableau Desktop e criar uma extração de dados.

**Observação**: se você não conseguir se conectar aos seus dados do Tableau Public, verifique se o banco de dados está acessível publicamente.O Tableau Public pode se conectar somente a dados que são acessíveis na Internet pública.

#### Conectores do Tableau Public

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## Após conectar-se

Quando o Tableau se conecta aos dados, a página Fonte de dados é aberta para que você possa preparar os dados para análise e começar a criar a exibição.Para saber mais, consulte [Criadores: preparar dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_data_prep.htm).

## Manter dados atualizados na criação na Web

**Atualizar arquivos carregados no Tableau Cloud ou no Tableau Server**: se fizer o upload de um arquivo manualmente (Excel ou texto) para criação na Web, o Tableau não poderá atualizar o arquivo automaticamente.Para atualizar seus dados, selecione “Editar conexão” para fazer upload de uma nova versão do arquivo.

No Tableau Public, vá até a visualização e clique em Solicitar atualização.Você também pode manter os dados atualizados automaticamente selecionando “Mantenha esses dados em sincronia” no Tableau Desktop Public Edition.

**Atualizar fontes de dados publicadas baseadas em arquivos no Tableau Cloud**: se você tiver uma fonte de dados publicada no Tableau Cloud (publicada por meio do Tableau Desktop) que usa dados baseados em arquivos, você pode mantê-la atualizada usando o Tableau Bridge.Para obter mais informações, consulte [Ampliar as opções de atualização de dados usando o Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm).

A edição de uma fonte de dados publicada por meio da criação na Web não é suportada em todas as situações.As limitações são as seguintes:

- A opção Editar fonte de dados não está disponível para fontes de dados publicadas que usam conectores não nomeados (genéricos).O botão pode aparecer esmaecido.
- A edição de um PDS em tempo real, seja ele criado por meio da criação na Web ou publicado pelo Tableau Desktop, pode resultar em um erro de conexão.O Tableau Cloud pode tentar uma conexão direta com o banco de dados em vez de rotear por meio do Bridge, causando falha na solicitação.
- A edição de um PDS ativo que contém várias conexões com fontes de dados do Bridge não é suportada atualmente e resultará em erro.

Noções básicas sobre erros durante a criação na Web com Bridge

As mensagens de erro exibidas durante falhas de criação na Web podem não indicar claramente um problema relacionado ao Bridge.Cenários comuns e o que eles significam:

- Um erro de tempo limite de rede ou logon (por exemplo, “Ocorreu um erro específico da instância ou relacionado à rede” ou “Tempo limite de logon expirou”) pode indicar que o Tableau Cloud retorna a uma tentativa de conexão direta em vez de roteamento por meio do Bridge.Verifique se o cliente do Bridge está conectado e atribuído ao pool correto.
- O erro NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL indica que nenhum agente do Bridge está atribuído ao pool nomeado configurado para seu site.Atribua um cliente do Bridge ativo para resolver isso.
- Se o botão Editar fonte de dados estiver esmaecido, a fonte de dados usa um conector não nomeado para o qual a edição por meio da criação na Web não é suportada no momento.