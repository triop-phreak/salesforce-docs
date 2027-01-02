---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 830370691a31c38f17aa1aba75564b43ef8363cab2f7cc68ac3f4c0c0c552b39
title: Conectar aos seus dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 886988020c2085dd908681861d8fd7adfcd0c850b1dfcc8bb0fb2d999af0eca4
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Conectar aos seus dados

Antes de criar uma exibição e analisar os dados, conecte o Tableau Desktop aos dados.O :Tableau Desktop oferece suporte à conexão com uma grande variedade de dados, armazenados em diversos lugares.Por exemplo, os dados podem ser armazenados no computador em uma planilha ou um arquivo de texto, ou em um banco de dados relacional, em cubo (multidimensional) ou com big data, em um servidor da empresa.Ou, é possível conectar-se aos dados de domínio público disponíveis na Web, como as informações do Escritório do Censo dos EUA, ou à uma fonte do banco de dados na nuvem, como o Google Analytics, Amazon Redshift ou Salesforce.Para obter uma explicação visual desse processo, assista ao vídeo de treinamento [Conectando a dados com o Tableau Desktop](https://www.tableau.com/pt-br/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (3 minutos).

A partir de 2019.3, o Tableau Catalog está disponível como parte da oferta do Data Management para Tableau Server e Tableau Cloud.Quando o Tableau Catalog está habilitado no seu ambiente, além de se conectar a fontes de dados publicadas, você pode se conectar a bancos de dados e tabelas do Tableau Server no painel Conectar no Tableau Desktop.Para obter mais informações sobre Tableau Catalog, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).A partir de 2021.4, o Data Management inclui conexões virtuais, um ponto de acesso central aos dados.Para obter mais informações sobre as “Conexões virtuais e as políticas de dados”, consulte a ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm).

Para conferir recursos e vídeos relacionados, consulte [Conectar-se a dados com o Tableau Desktop](https://www.tableau.com/pt-br/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089).

## Tableau Desktop e Tableau Studio

No Tableau Studio, é possível se conectar aos seus dados diretamente da barra de ferramentas selecionando Conectar.No menu Conectar, escolha entre as seguintes opções de conexão:

Fontes de dados publicadas: visualize ou conecte-se ao site designado do Tableau Server ou do Tableau Cloud.

Arquivos: conecte-se a uma planilha, arquivo de texto ou arquivo de dados local.Na caixa de diálogo Conectar a um arquivo, é possível arrastar e soltar um arquivo na área de upload ou clicar em Procurar para localizar arquivos no computador.

Conectores: conecte-se a um servidor, banco de dados ou aplicativo na nuvem.Na caixa de diálogo Conectores, escolha entre os conectores em destaque, incluindo Microsoft SQL Server, MySQL, Oracle e Amazon Redshift, ou use a barra de pesquisa para localizar um conector na lista completa de fontes corporativas de nuvem e banco de dados.

Fontes de dados salvas: conecte-se a uma fonte de dados salva.Na caixa de diálogo Fontes de dados salvas, use a barra de pesquisa para filtrar suas conexões salvas ou selecione um cartão na lista.

Ao iniciar o Tableau Desktop, os conectores de dados disponíveis estarão listados no painel **Conectar**, o painel à esquerda na página **Iniciar**.Em Procurar dados, selecione Tableau Server para localizar dados usando o Tableau Server ou o Tableau Cloud.Os tipos de arquivo são listados depois, em seguida, os tipos comuns de servidor ou servidores aos quais você se conectou recentemente.Clique em **Mais** para visualizar e completar a lista de conectores de dados que pode usar.

Para arquivos e bancos de dados compatíveis, o Tableau fornece conectores nativos criados e aprimorados para esses tipos de dados.Se o tipo de arquivo ou banco de dados estiver listado em Conectar, use esse conector nativo para conectar-se ao dados.Se o tipo de arquivo ou banco de dados não está listado, há a opção de criar sua própria conexão usando Outros banco de dados (JDBC), Outros bancos de dados (ODBC), um Conector de dados da Web ou um Plug-in do conector criado usando o SDK do conector do Tableau.O Tableau fornece suporte limitado para conexões criadas usando essas opções.

Os conectores de dados suportados pela cópia do Tableau Desktop são determinados pela versão comprada.Para obter mais informações, consulte a lista de [conectores de dados](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) no site do Tableau.Após conectar aos dados, é possível salvar as conexões para que elas sejam exibidas na seção **Fontes de dados salvas** no painel **Conectar**.

Você fornece informações diferentes para cada conexão de dados que deseja fazer.Por exemplo, para a maioria das conexões de dados, será necessário fornecer um nome de servidor e as informações de logon.Em algumas conexões de dados, é possível [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm), e os servidores habilitados para SSL exigem que você escolha a caixa de seleção Exigir SSL ao se conectar.As seções a seguir discutem informações específicas que devem ser fornecidas a cada tipo de dados aos quais você deseja se conectar.

**Dica:** é possível criar rapidamente uma fonte de dados no Tableau, ao copiar e colar os dados utilizando a área de transferência.Para obter mais informações, consulte [Criar uma fonte de dados ou adicionar uma nova conexão com os dados da área de transferência](https://help.tableau.com/current/pro/desktop/pt-br/clipboard_datasource.htm).

## Criação na Web do Tableau Server e do Tableau Cloud

Entre no site do Tableau e selecione Novo > Criar pasta de trabalho na página inicial para abrir a página Conectar-se a dados.As guias que você vê nas páginas dependem do produto que você tem.

No Tableau Server, selecione nas guias a seguir para se conectar aos dados:

- **Neste site**.Procura ou pesquisa fontes de dados publicadas.Se você tem Data Management, você também pode se conectar aos dados usando uma conexão virtual.Se você tem Data Management com o Tableau Catalog ativado, você também pode se conectar a ativos externos, como bancos de dados, arquivos e tabelas.
- **Arquivos**.Upload de fontes de dados do Excel ou de texto (.xlsx, .csv, .tsv) diretamente no navegador.
- **Conectores**.Conecta-se a dados armazenados em um banco de dados na nuvem ou em um servidor na sua empresa.

Para obter mais informações sobre a conexão aos dados, consulte [Criadores: conectar a dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_connect.htm).

No Tableau Cloud, selecione nas guias a seguir para se conectar aos dados:

- **Neste site**.Procura ou pesquisa fontes de dados publicadas.Se você tem Data Management, você também pode se conectar aos dados usando uma conexão virtual.Se você tem Data Management com o Tableau Catalog ativado, você também pode se conectar a ativos externos, como bancos de dados, arquivos e tabelas.
- **Arquivos**.Upload de fontes de dados do Excel ou de texto (.xlsx, .csv, .tsv) diretamente no navegador.
- **Conectores**.Conecta-se a dados armazenados em um banco de dados na nuvem ou em um servidor na sua empresa.
- **Modelo de painel**.Use para criar e analisar dados do Oracle Eloqua, Salesforce, ServiceNow ITSM e QuickBooks Online.

Para obter mais informações sobre a conexão aos dados, consulte [Criadores: conectar a dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_connect.htm).

Os conectores de dados compatíveis com o site do Tableau são determinados pelo servidor do seu site e seu nível de licença.Para obter mais informações, consulte [O que posso fazer com um site do Tableau?](https://help.tableau.com/current/pro/desktop/pt-br/web_author_overview.htm)

Após se conectar aos dados, é possível salvar as conexões para que elas sejam exibidas na seção **Fontes de dados salvas** do site.

## Solicitar um novo conector

Se o Tableau não tiver um conector nativo (interno) para os seus dados, considere solicitar um na Comunidade do Tableau.Use [Ideas](https://community.tableau.com/community/ideas) (ideias) na Comunidade para pesquisar pelo conector para ver se ele foi solicitado e, se sim, vote a favor.Caso não esteja listado, o adicione.O Tableau revisa o a seção Ideas (Ideias) na Comunidade com regularidade para ajudar a determinar quais recursos devem ser adicionados ao produto.

## Outros artigos nesta seção