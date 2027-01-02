---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80a8ba78eec879bc0a551421bb12a7970768b99099e2215c98504c7991597c9a
title: Criar ações de destaque avançadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b0c1d536eee9ed0b2bc9cd8b9354cbcfb660a867a3718c185f3cf4129aec959
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar ações de destaque avançadas

Você pode definir ações de destaque mais avançadas com a caixa de diálogo Ações. Nessa caixa, é possível especificar planilhas de origem e de destino e os campos que você deseja destacar. Siga as etapas abaixo para criar uma ação de destaque.

1. Em uma planilha, selecione Planilha > Ações. Em um painel, selecione Painel > Ações.
2. Na caixa de diálogo Ações, clique no botão Adicionar ação e selecione Destaque.
    
    ![Opção para adicionar uma ação de destacador.](/tableau/current/pt-br/pro/desktop/pt-br/Img/highlightaction4.png)
3. Atribua um nome à ação para identificá-la na caixa de diálogo Ações. Tente atribuir um nome descritivo, como _Destacar produtos entregues por caminhão_. É possível selecionar variáveis em uma lista suspensa e usá-las no nome. Em seguida, elas são preenchidas com base nos valores do campo selecionado.
4. Use a lista suspensa para selecionar a planilha de origem ou a fonte de dados. Se você selecionar uma fonte de dados ou uma planilha do painel, poderá selecionar planilhas individuais dentro delas.
    
    ![Uma caixa de diálogo exibe opções para adicionar uma ação de destaque.](/tableau/current/pt-br/pro/desktop/pt-br/Img/highlightaction6.png)
5. Selecione como deseja provocar a ação. Você pode selecionar uma das seguintes opções:
    
    - Focalizar - repouse o ponteiro sobre uma marca na exibição para executar a ação. Esta opção é ideal para ações de destaque e filtro em um painel.
    - Selecionar - clique em uma marca na exibição para executar a ação. Esta opção é ideal para todos os tipos de ações.
    - Menu - clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) em uma marca selecionada na exibição e selecione uma opção em um menu de contexto. Esta opção é ideal para ações de filtro e URL.
6. Selecione uma planilha de destino. Se você selecionar um painel, poderá selecionar planilhas individuais dentro dele.
    
    ![Planilhas de destino disponíveis para destacar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/highlightaction8.png)
7. Selecione os campos que deseja destacar. Selecione dentre as seguintes opções:
    
    - Todos os campos - marcas na planilha de destino são colocadas em destaque quando correspondem às marcas selecionadas na planilha de origem. Todos os campos são considerados ao determinar uma correspondência.
    - Datas e horas - marcas na planilha de destino são colocadas em destaque quando suas respectivas datas e horas correspondem àquelas das marcas selecionadas na planilha de origem. As planilhas de origem e destino podem apresentar apenas um campo de data cada, contudo estes podem ter nomes diferentes.
    - Campos selecionados - marcas na planilha de destino são colocadas em destaque com base nos campos selecionados. Por exemplo, se você destacar usando o campo Modo de envio, será gerada uma ação que destaca todas as marcas na planilha de destino que tenham o mesmo modo de envio que a marca selecionada na planilha de origem.
8. Quando concluir, clique em OK duas vezes para fechar as caixas de diálogo e retornar à exibição.

## Consulte também

[Ações de destaque](https://help.tableau.com/current/pro/desktop/pt-br/actions_highlight.htm)

[Destacar pontos de dados em contexto](https://help.tableau.com/current/pro/desktop/pt-br/actions_highlight_highlighter.htm)