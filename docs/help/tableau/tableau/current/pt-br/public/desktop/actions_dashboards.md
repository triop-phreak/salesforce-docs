---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47abd0c40a277db9bee5b01340cc3ab2c2350f5a79c7ca592ce380c2a453d668
title: Ações e painéis
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2f27a0e80efe3b921107d59cf289baf5dd7e9568e97a8de1ebc428e884e6b93
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ações e painéis

Como um painel pode conter várias exibições, um único filtro ou uma ação de destaque pode ter um amplo impacto.Os painéis também podem conter objetos de página da Web, que você pode definir com ações de URL interativas.

## Use uma única exibição para filtrar outras exibições em um painel

Imagine um painel que contém três exibições sobre rentabilidade: um mapa, um gráfico de barras e uma tabela de nomes de clientes.É possível usar uma ação de filtro para fazer com que uma das exibições do seu painel, como o mapa, controle a ação de filtro.Quando os usuários selecionam uma região no mapa, os dados nas outras exibições são filtrados para que sejam relacionados apenas a essa região.

1. No painel, selecione a exibição que deseja usar como filtro.
2. No menu de atalho da exibição, selecione Usar como filtro.É possível executar a mesma ação clicando no ícone Usar como filtro ![Um ícone Filtrar.](/tableau/current/pt-br/public/desktop/pt-br/Img/action_dashboards3.png).

![Um mapa do nordeste dos Estados Unidos no Tableau com estados codificados por cores em azul e laranja, mostrados com a opção de usar como filtro.](/tableau/current/pt-br/public/desktop/pt-br/Img/action_dashboards4.png)

Você também pode usar ações de filtro do usuário para filtrar os dados em um painel quando os dados vêm de diversas fontes de dados.Para obter mais informações, consulte [Filtragem em várias fontes de dados usando um parâmetro](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=pt-br) na Base de dados de conhecimento do Tableau.

Para obter mais informações sobre as ações de filtros, consulte [Ações de filtro](https://help.tableau.com/current/public/desktop/pt-br/actions_filter.htm).

## Use várias exibições para filtrar outras exibições em um painel

Semelhante a forma como você pode usar uma única exibição para filtrar outras exibições em um painel, também é possível usar várias exibições como um filtro.O truque não é apenas usar essas exibições como filtros, mas evitar que elas sejam filtradas.

1. Criar ou abrir um painel que tenha no mínimo três exibições.
    
    ![Um mapa dos Estados Unidos exibe o lucro total por estado, enquanto uma tabela enumera os 25 principais clientes por lucro.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_multifilter1.png)
2. Selecione a primeira exibição que deseja usar como filtro (por exemplo, um mapa) e, no menu de atalho, selecione Usar como filtro.
    
    ![Uma lista de opções para uma camada de mapa em um painel, incluindo as opções para usar como filtro, mostrar controle de página e visualizar barra de ferramentas.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_multifilter2.png)
3. Abra novamente o mesmo menu de atalho da exibição e selecione Ignorar ações.Isto garante que outras ações de filtro, incluindo a que você criará em seguida, não afetarão essa exibição.
    
    ![Uma lista de opções para um mapa em um painel, incluindo as opções para usar como filtro, mostrar controle de página e visualizar barra de ferramentas, com Ignorar ações destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_multifilter3.png)
4. Repita as etapas 2 e 3 para quaisquer outras exibições que deseja utilizar como filtro.

Agora, selecionar marcas nessas exibições controladoras filtra os dados em uma ou mais exibições de detalhes, tudo sem afetar nenhuma outra exibição controladora.

![Um painel com um mapa dos Estados Unidos é exibido com Illinois destacado e uma caixa de texto explicativa fornecendo informações do cliente filtradas por esse estado.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_multifilter4.png)

## Navegue de uma exibição para outra exibição, painel ou história

A ação Ir para a planilha permite que os usuários alternem para uma planilha relacionada selecionando uma marca ou um item do menu de dica de ferramenta.

**Observação:** para navegar diretamente de um painel para outro, sem exigir que os usuários interajam com dados, considere usar [o objeto Navegação](https://help.tableau.com/current/public/desktop/pt-br/dashboards_create.htm#Add_objects).

1. No painel, selecione Painel > Ações.
2. Na caixa de diálogo Ações, clique em Adicionar ação e selecione Ir para a planilha.
    
    ![Caixa de diálogo Ações com opção para Ir para planilha.](/tableau/current/pt-br/public/desktop/pt-br/Img/go-to-sheet-action-1.png)
3. Especifique um nome para a ação.(Se você optar por executar a ação usando um menu de dica de ferramenta, o nome especificado aqui será o exibido na dica de ferramenta.)
    
    ![Caixa de diálogo Adicionar opção de navegação de planilha.](/tableau/current/pt-br/public/desktop/pt-br/Img/go-to-sheet-action.png)
4. Selecione uma planilha de origem que iniciará a ação.
5. Especifique como as pessoas que visualizam o painel vão executar a ação.Selecionar ou Menu são as melhores escolhas para uma ação de navegação.
    
    Se você escolher a opção Selecionar, considere selecionar Seleção única somente, para que os usuários não saiam da exibição quando várias marcas são selecionadas.
6. Para a planilha de destino, selecione o destino de navegação exibido quando os usuários clicam em marcas ou itens do menu da dica de ferramentas na planilha de origem.Em seguida, clique em OK.

## Mostrar página da Web de maneira interativa em um painel (criar no Tableau Desktop)

Para mostrar informações interativas da Web dentro de um painel, você pode usar uma ação de URL com um objeto de página da Web.Por exemplo, você tem um painel que mostra os lucros por país.Além de mostrar os dados sobre lucro no painel, você também deseja mostrar informações suplementares sobre os países em um site.

**Dica:** para organizar e direcionar vários objetos de página da Web em um painel, [renomeie-os](https://help.tableau.com/current/public/desktop/pt-br/dashboards_organize_floatingandtiled.htm#Rename).

1. Arraste um objeto de Página da Web para seu painel e insira uma URL.
    
    ![Menu de objetos do painel com página da Web destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_urlaction4.png)
2. No painel, selecione Painel > Ações.
3. Na caixa de diálogo Ações, clique em Adicionar ação e selecione Ir para a URL.
4. Especifique um nome para o link.Se você optar por executar a ação usando um menu, como uma opção de menu em uma dica de ferramenta, o nome especificado aqui será o exibido.
    
    ![Painel adiciona ação de URL com caixa de entrada de texto para nomear a ação.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_urlaction1.png)
5. Em Planilhas de origem, selecione a exibição ou a fonte de dados que iniciará a ação.Por exemplo, se desejar que a ação seja iniciada quando o usuário clicar em um link na dica de ferramenta de um mapa, selecione a visualização de mapa.
6. Especifique se as pessoas que visualizam o painel vão executar a ação ao passar o mouse, ao selecionar ou ao abrir o menu.Para obter detalhes, consulte [Execução de ações](https://help.tableau.com/current/public/desktop/pt-br/actions_running.htm).
7. Insira a URL, iniciando com o prefixo http:// ou https://, como `http://www.example.com`.
    
    É possível usar os valores de campo como parâmetros na URL.Por exemplo, se País for um campo usado por uma exibição no painel, você poderá usar `<Country>` como parâmetro na URL.Para obter detalhes, consulte [Ações de URL](https://help.tableau.com/current/public/desktop/pt-br/actions_url.htm).
    
    ![Ação de adicionar URL no painel com caixa de entrada de texto para inserir a URL.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_dashboard_urlaction3.png)
8. Para Destino de URL, selecione Objeto de página da Web e selecione o objeto criado na etapa 1.
    
    Quando você aciona a ação, a página da Web é carregada automaticamente no painel, em vez de abrir uma janela do navegador da Web separada.
    
    ![Painel com um link para uma página da Web que direciona para a entrada da Wikipédia sobre o Brasil.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard2.png)