---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9816700be69affbbb47e9eec656438e85ab125ace36bab6652a20d9a6b89acc
title: Adicionar Histórias com dados do Tableau a um painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1903dd61f6264d5422ee2c8d39b3daf27cf7eb75d7cca4698ad838785dcbb224
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar Histórias com dados do Tableau a um painel

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Depois de [criar um painel](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_create.htm), você pode adicionar o objeto Histórias com dados ao painel para exibir informações sobre sua visualização escritas no idioma natural. Hoje, as histórias de dados do Tableau são escritas apenas em inglês e estão disponíveis em Tableau Cloud, Tableau Server (versão 2023.1 e posterior) e Tableau Desktop. Não há limite de tamanho de dados ao criar Histórias com dados. No entanto, a geração da história expira após 45 segundos, se estiver tentando analisar muitos dados. Recomendamos o uso de Histórias com dados com visualizações de 1.000 ou menos pontos de dados.

**Observação:** a Histórias com dados do Tableau é aberta em uma janela pop-up, portanto, certifique-se de permitir pop-ups. Se você estiver usando o modo de tela cheia, as histórias com dados poderão ser abertas em uma nova guia.

1. Arraste o objeto História com dados para o painel do Tableau. Se você ainda não o fez, adicione uma planilha ao seu painel para usar as Histórias com dados do Tableau.  
    ![Objeto Histórias com dados com ícone de livro aberto encontrado no painel de edição do painel](/tableau/current/pt-br/public/desktop/pt-br/Img/data_story_object.png)
2. Na caixa de diálogo Histórias com dados, configure sua história escolhendo primeiro a planilha sobre a qual escrever. Quando você clica **Próximo**, o Tableau envia todos os dados da pasta de trabalho associada à instância do Tableau Cloud ou do Tableau Server na qual você está conectado.  
    ![Configure o painel com opções para escolher sobre qual folha você deseja escrever](/tableau/current/pt-br/public/desktop/pt-br/Img/data_story_configure_view.png)
3. Escolha as dimensões e medidas para incluir na história.  
    ![Configure o painel com a opção de arrastar e soltar dimensões e medidas que você deseja incluir em sua história](/tableau/current/pt-br/public/desktop/pt-br/Img/data_story_configure_field.png)
4. Escolha o tipo de história que melhor descreve seus dados:  
    ![Configure o painel com opções para escolher o tipo de história que melhor se adapta aos seus dados: Discreto, Contínuo, Percentual do todo ou Gráfico de dispersão](/tableau/current/pt-br/public/desktop/pt-br/Img/data_story_configure_story.png)  
    Discreto é melhor para valores qualitativos, como nomes ou datas, como em gráficos de barras ou colunas.  
    Contínuo é melhor para valores quantitativos ao longo do tempo, como um gráfico de linhas.  
    Percentual do todo é melhor para proporções de um todo, como um gráfico de pizza.  
    Gráfico de dispersão é melhor para relacionamentos entre valores numéricos, como um gráfico de gráfico de dispersão.
5. Clique em Concluído.

Para filtrar sua História com dados clicando em diferentes seções em sua visualização, abra o menu em sua visualização e clique em Usar como filtro.

Depois que sua história for gerada, clique em Configurações na parte superior do objeto História com dados para uma experiência guiada que ajuda a personalizar e contextualizar sua história. Para obter mais informações, consulte [Definir configurações para história com dados do Tableau](https://help.tableau.com/current/public/desktop/pt-br/data_stories_configure_edit.htm).  

**Observação:** se você tiver uma discrepância em suas Histórias com dados do Tableau (por exemplo, se os números em sua história forem diferentes da visualização), isso pode ser causado pela forma como sua visualização está configurada. Tente criar uma nova visualização em uma planilha diferente e, em seguida, adicione uma nova história com dados com a técnica [Use uma planilha oculta](https://help.tableau.com/current/public/desktop/pt-br/data_stories_more_data.htm#Use) para descobrir o problema subjacente.