---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4251c880dace7cc84472cc5e86208d24e537f504757a56573a3b75482a9e5e7
title: Publicar uma fonte de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 116f4875bd62ca9857574bde8bcde565dfff323c4c69ab9954a8aef1810c176f
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Publicar uma fonte de dados

Quando você estiver pronto para disponibilizar uma fonte de dados para outros usuários, poderá publicá-la no Tableau Server ou Tableau Cloud. Se a fonte de dados estiver em uma pasta de trabalho publicada no Tableau Server ou Tableau Cloud, você poderá disponibilizar essa fonte de dados ao salvá-la, desde que seja um arquivo de texto ou do Excel inserido. Para obter detalhes, consulte [Publicar uma fonte de dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasource_on_web.htm).

**Observação:** se ainda não tiver lido sobre as práticas recomendadas para criar fontes de dados e quando criar uma extração, consulte [Práticas recomendadas para fontes de dados publicadas](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources_about.htm).

## Etapas de publicação gerais

As etapas a seguir oferecem uma visão geral da publicação do fluxo de trabalho utilizado, independentemente do tipo de dados ou do servidor no qual você publica. Depois destas etapas, você pode encontrar informações suplementares sobre tipos de autenticação e [como usar o Tableau Bridge](#bridge).

1. Selecione Servidor > Publicar fonte de dados.
    
    Se sua pasta de trabalho estiver conectada a várias fontes de dados, selecione a que desejar no submenu Publicar fontes de dados.
    
    ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/publish_datasource_publish.png)
2. Caso ainda não tenha entrado no Tableau Server ou no Tableau Cloud, entre agora.
    
    A forma como você entra depende de como o administrador configurou seu ambiente. Para obter informações, consulte [Entrar no Tableau Server ou no Tableau Cloud a partir do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm).
3. Na caixa de diálogo Publicar fonte de dados, faça o seguinte:
    
    - Para Projeto, selecione o projeto no qual deseja publicar e insira o nome da fonte de dados.
    - Para Descrição e Tags, adicione uma descrição e marcas que ajudarão você e outros usuários a encontrá-la.
        
        Separe as tags usando uma vírgula ou um espaço. Para adicionar uma marca que contém um espaço, use aspas (por exemplo, “Cotações de vendas”).
    - Para Agenda de atualização, se estiver publicando uma extração, você tem a opção de selecionar uma agenda de atualização para garantir que os dados da extração permaneçam atuais. Se você optar por não selecionar uma agenda aqui, pode selecionar um agenda no Tableau Server após a publicação.
        
        **Observação:** essa opção não está disponível ao publicar na página Fonte de dados ou no Tableau Cloud.
    - Para Permissões, aceite as configurações padrão.
        
        Geralmente, um administrador de site gerencia permissões no servidor. Caso considere sua fonte de dados uma exceção, colabore com o administrador para determinar a melhor estratégia e consulte [Definir permissões ao publicar uma fonte de dados ou pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_permissions_add.htm#permissions).
    - Em Autenticação, se precisar fornecer credenciais para acessar seus dados, é possível especificar como essa autenticação deverá ser tratada quando os dados são publicados no servidor.
        
        ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/publish_datasource_select_auth.png)
        
        As opções disponíveis para acessar a fonte de dados depende do tipo de dados que você publica e se está publicando no Tableau Server ou no Tableau Cloud.
        
        As informações aparecem na parte inferior da caixa de diálogo para avisá-lo se é necessário executar outras ações, como adicionar o Tableau Cloud à lista de autorização do provedor de dados.
        
        Para obter informações sobre os tipos de autenticação, consulte [Definir credenciais para o acesso aos dados publicados](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm#auth-types).
4. Se estiver publicando dados baseados em arquivos em uma unidade mapeada do Windows ou usando imagens que não estarão disponíveis no servidor, selecione Incluir arquivos externos.
    
    Ao incluir arquivos externos, cópidas dos arquivos são colocadas no servidor como parte de sua fonte de dados. Cópias de arquivos também são colocadas no servidor e incluídas como parte da fonte de dados, quando você publicar extrações de fontes de dados de várias conexões com uma conexão com dados baseados em arquivo, como Excel. Para obter mais informações sobre as implicações da publicação de extrações de fontes de dados de várias conexões, consulte [Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm#include).
    
    Caso você não queira publicar os arquivos externos no servidor, altere as informações de conexão de forma que a fonte de dados faça referência a um caminho UNC completo. Por exemplo, em vez de se conectar a D:\\datasource.xls, você se conectaria a \\\\filesrv\\datasource.xls.
5. Por padrão, durante o processo de publicação, o Tableau atualiza a conexão da pasta de trabalho para usar a nova fonte de dados publicada. Isso também fecha a fonte de dados local.
    
    Para continuar usando a fonte de dados local em vez disso, desmarque a caixa de seleção Atualizar pasta de trabalho para usar a fonte de dados publicada.
    
    ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/publish_datasource_replace.png)
    
    **Observação:** se você selecionar Desfazer depois de publicar a fonte de dados, o Tableau voltará a usar a fonte de dados local, mas a fonte de dados permanecerá publicada. Além disso, o Tableau não substitui uma fonte de dados local ao publicar uma fonte de dados de cubo (multidimensional) para o Tableau Server. (O Tableau Cloud não dá suporte à publicação de fontes de dados de cubo.)
6. Clique em Publicar.
    
    Após concluir a publicação, seu navegador da Web abre o Pergunte aos dados (Ask Data) referente à fonte de dados, onde você pode fazer perguntas para criar visualizações automaticamente. Para obter mais informações, consulte [Criar exibições automaticamente com o Pergunte aos dados (Ask Data)](https://help.tableau.com/current/pro/desktop/pt-br/ask_data.htm).
7. (Opcional) Configure uma agenda de atualização no servidor. Para obter mais informações, consulte os tópicos a seguir:
    
    - [Agendar atualizações no Tableau Server](https://help.tableau.com/current/server/pt-br/schedule_add.htm)
    - [Agendar atualizações no Tableau Cloud](https://help.tableau.com/current/online/pt-br/schedule_add.htm)
    - Agenda de atualizações usando o Tableau Bridge - consulte a seção abaixo.

## Publicar dados no local (somente Tableau Cloud)

Para manter as fontes de dados que se conectam aos dados no local atualizadas após a publicação no Tableau Cloud, é necessário o Tableau Bridge. O Tableau Cloud conta com o Bridge para coordenar a conexão entre ele e os dados acessíveis apenas de dentro de uma rede privada.

Como parte do processo de publicação, o Tableau Cloud detectará automaticamente se o Bridge é necessário. Se o Bridge for necessário, o fluxo de trabalho de publicação pode diferir do processo de publicação descrito acima.

Consulte um dos seguintes tópicos, dependendo do tipo de fonte de dados que você está publicando:

- Se publicar uma fonte de dados que usa uma conexão de extração, consulte [Configurar uma agenda de atualização do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm) na Ajuda do Tableau Cloud. Se publicar uma fonte de dados que se conecte a um banco de dados privado em nuvem, consulte [Configurar agendas para fontes de dados privadas baseadas em nuvem](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm#vpc).
- Se for publicar uma fonte de dados que usa uma conexão em tempo real, consulte [Publicar uma fonte de dados do Bridge com uma conexão em tempo real](https://help.tableau.com/current/online/pt-br/to_bridge_livequery.htm) na ajuda do Tableau Cloud. Se for publicar uma fonte de dados que se conecta a um banco de dados privado em nuvem, consulte [Publicar fontes de dados privadas baseadas em nuvem](https://help.tableau.com/current/online/pt-br/to_bridge_livequery.htm#vpc) para garantir que o Bridge seja usado para coordenar as tarefas de atualização de dados.

## Publicar com um conector de dados da Web

Para publicar uma fonte de dados de conector de dados da Web, é necessário _importar_ o conector de dados da Web para o servidor antes de configurar uma agenda de atualização. Isso é possível apenas no Tableau Server.

Você pode atualizar algumas fontes de dados para o conector de dados da Web no Tableau Cloud com o Tableau Bridge.

Para obter informações, consulte [Conectores de dados da Web no Tableau Server](https://help.tableau.com/current/server/pt-br/help.htm#datasource_wdc.htm#refreshing_extracts) na Ajuda do Tableau Server ou [Conectividade com Tableau Bridge](https://help.tableau.com/current/online/pt-br/help.htm#to_sync_local_data.htm) na Ajuda do Tableau Cloud.

## Campos ocultos em pastas de trabalho

As pastas de trabalho conectadas a uma fonte de dados publicada respeitam o estado de campos ocultos na fonte de dados publicada.

- Se você criar uma nova pasta de trabalho que usa uma fonte de dados publicada com campos ocultos, estes campos permanecerão ocultos na pasta de trabalho e não poderão ser usados em cálculos, conjuntos, grupos e outras criações de objeto.
- Se você trabalhar com uma pasta de trabalho existente que usa uma fonte de dados publicada com campos ocultos, estes campos ocultos serão exibidos em vermelho na pasta de trabalho para indicar que os campos e, portanto, as exibições e os cáculos que usam estes campos, são inválidos.

É possível lidar com esse problema de uma das seguintes formas:

- Mostrar (reexibir) os campos relevantes na fonte de dados e, em seguida, republicar a fonte de dados.
- Atualizar as pastas de trabalho relevantes para excluir os campos ocultos.

Para obter informações, consulte [Ocultar ou reexibir campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm#HideUnhide).

## Consulte também

- [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/help.htm#to_keep_data_fresh.htm) (Tableau Cloud)
- [Fontes de dados](https://help.tableau.com/current/server/pt-br/help.htm#datasource.htm) (Tableau Server)