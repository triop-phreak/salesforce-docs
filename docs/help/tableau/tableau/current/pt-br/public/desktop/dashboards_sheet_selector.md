---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3aac525f1a3e62a1c450f3a94b2b7f07bedad47c5bca0ed100fa3237e967eb87
title: Criar um menu de seletor de planilha para um painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75090ac328de5d5af013b76db2b5615b971c52c936e6f51ee7b6efcfdad3c06d
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um menu de seletor de planilha para um painel

Usando uma combinação de um parâmetro e um campo calculado, você pode criar um menu suspenso que permite aos usuários selecionarem uma exibição individual que se expande automaticamente para preencher um painel.

**Dica:** para mostrar planilhas usando botões separados em vez de um único menu, use os botões [Mostrar/Ocultar](https://help.tableau.com/current/public/desktop/pt-br/dashboards_create.htm#Show). Esta é uma abordagem muito mais simples, embora cada botão revele um objeto separado. Para deixar um painel e abrir uma planilha completamente diferente, use [Objetos de navegação](https://help.tableau.com/current/public/desktop/pt-br/dashboards_create.htm#Add).

![Selecione um menu suspenso Exibir exibindo opções para Todos, Mapa, Gráfico de barras e Gráfico de linhas.](/tableau/current/pt-br/public/desktop/pt-br/Img/CreatingSheetSelector_Main.png)

1. Em uma planilha individual, clique com o botão direito do mouse em uma área vazia do painel Dados à esquerda e selecione **Criar parâmetro**.
    
    ![Crie um parâmetro em uma planilha.](/tableau/current/pt-br/public/desktop/pt-br/Img/sheet_selector_parameter.png)
2. Na caixa de diálogo Criar parâmetro, faça o seguinte:
    
    - Insira um nome que aparecerá acima do menu, como **Selecionar uma exibição**.
    - Para Tipo de dados, selecione **Cadeia de caracteres**.
    - Para Valores permitidos, selecione Lista.
    - Em Lista de valores, digite **Todos** para o primeiro valor e, em seguida, digite o nome de cada exibição no painel.
        
        ![A caixa de diálogo Editar parâmetro exibindo o campo Nome.](/tableau/current/pt-br/public/desktop/pt-br/Img/CreatingSheetSelector_Parameter.png)
3. Clique em **OK**.
4. Em qualquer planilha, clique com o botão direito do mouse em uma área vazia do painel Dados à esquerda e selecione **Criar campo calculado**.
5. Dê um nome ao cálculo, como Exibir planilha. Na caixa de texto da fórmula, insira o nome do parâmetro criado acima. Em seguida, clique em OK.
    
    ![Uma caixa de diálogo para confirmar a validade de um cálculo.](/tableau/current/pt-br/public/desktop/pt-br/Img/CreatingSheetSelector_CalcParameter.png)
6. Abra uma planilha que planeja adicionar ao painel e arraste o novo cálculo para a divisória Filtros. Em seguida, faça o seguinte na caixa de diálogo Filtros:
    
    - Selecione **Lista de valores personalizada**.
    - Digite **Todos** na caixa de texto e clique no botão **Adicionar item**.
    - Digite o nome da exibição atual (como “Mapa”) na caixa de texto e clique no botão **Adicionar item**.
    
    Ao concluir, clique em OK.
    
    ![A caixa de diálogo Filtro exibindo o ícone Adicionar item para criar uma lista de valores personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/CreatingSheetSelector_FilterBarChart.png)
7. Repita a etapa 6 para cada planilha que você planeja adicionar ao seu painel.
8. Selecione **Painel** > **Novo painel**.
9. Na seção Objetos na parte inferior à esquerda, arraste um contêiner de layout **Vertical** ou Horizontal até o painel.
    
    ![Arraste objetos para um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/sheet_selector_layout_container.png)
10. Agora, arraste cada planilha para o contêiner de layouts, identificado pelo contorno azul escuro.
    
    ![Arraste uma planilha para o painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/sheet_selector_layout_container_addto.png)
11. Para exibir o seletor de planilhas, na parte superior de uma exibição, escolha Parâmetros > \[novo nome de parâmetro\].
    
    ![Aplique um parâmetro a um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/sheet_selector_parameter_apply.png)
12. Para garantir que as visualizações selecionadas preencham o painel, faça o seguinte:
    
    - No menu suspenso, na parte superior de cada exibição, certifique-se de que a Largura de correção _não_ esteja selecionada.
    - No painel, clique com o botão direito do mouse na área de título de cada exibição e selecione Ocultar título.

O seletor de planilhas está pronto para usar! Para exemplos semelhantes, consulte [Usar parâmetros para tornar as exibições mais interativas](https://help.tableau.com/current/public/desktop/pt-br/changing-views-using-parameters.htm).