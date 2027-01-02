---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2f56b89277fd2866109b75cbe08ebae75c3ba3b44e5ea68d32eda6cb3d7afe4
title: Dimensões de utilitário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09eb1ed1dd25ca6fe780edf98e400c894c68a2bb874f1d00f7f00dcb4de4a589
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Dimensões de utilitário

**Observação**: o seguinte se aplica apenas a certas fontes de dados multidimensionais.

Os bancos de dados Oracle Essbase às vezes possuem dimensões especiais usadas para modelar valores comparativos, como Real vs. Orçado ou Ano atual vs. Anos anteriores. Essas dimensões são as dimensões de utilitário e geralmente são configuradas como Cenário ou Anos. Por exemplo, os membros de um dimensão Cenário são mostrados a seguir.

![Um gráfico de barras horizontais ilustrando as vendas do cenário Gen2 para valores reais, orçamento, variação e porcentagem de variação.](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension1.png)

Na exibição acima, você pode ver vendas reais, vendas orçadas e assim por diante. Entretanto, e se você quiser comparar vendas reais com vendas orçadas em um gráfico de marcador? Nesse caso, é preciso definir a dimensão Cenário para ser usada como a dimensão de utilitário. Quando você definir uma dimensão como a dimensão de utilitário, poderá especificar o membro da dimensão de utilitário que será usado para cada medida na exibição. Por exemplo, a seguir, um gráfico de marcador mostra as vendas reais em relação às vendas orçadas por região.

![Um gráfico de barras horizontais comparando vendas por região.](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension2.png)

Você pode ver que a medida Sales (Vendas) é usada duas vezes na exibição: uma para mostrar as vendas reais e outra para mostrar as vendas orçadas.

**Para usar uma dimensão como a dimensão de utilitário:**

1. Clique com o botão direito do mouse na dimensão no painel Dados e selecione **Definir como dimensão de utilitário**.
    
    ![Um menu suspenso com a opção "Definir como dimensão de utilitário" escolhida.](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension3.png)
    
    A dimensão no painel Dados (nesse exemplo, Cenário) não poderá mais ser usada como campo de dimensão na exibição. A área Medidas do painel Dados indica que existe uma dimensão de utilitário (nesse exemplo, (por Cenário) indica a dimensão de utilitário).
    
    ![Um painel Dados com uma tabela de cenários e medidas por cenário.](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension4.png)
2. Arraste uma medida para a exibição.
3. Abra o menu do campo da medida na exibição e selecione o membro da dimensão de utilitário ao qual você deseja ancorar a medida.
    
    ![Um menu de opções para o campo "Vendas", com o cursor pairando sobre a opção "Orçamento".](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension5.png)

**Para remover uma dimensão de utilitário:**

Abra o menu suspenso na parte superior do painel Dados e selecione **Limpar dimensão de utilitário**.

![Um menu de contexto de dimensões com a opção de limpar a dimensão do utilitário (cenário).](/tableau/current/pt-br/pro/desktop/pt-br/Img/utility_dimension6.png)

Quando você remover a dimensão de utilitário, as medidas que fazem referência à ela na exibição não serão mais válidas.