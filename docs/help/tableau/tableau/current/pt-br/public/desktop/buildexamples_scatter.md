---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 710fddde57f8efeddfbb4e863402d3844e4bdbde4d20c6016df351896d9e9c5b
title: Criar um gráfico de dispersão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c85a895b4c8072079a1badc2df9d8d06dad331525871fdff8422ce5bc0aea3b
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de dispersão

Use gráficos de dispersão para visualizar relações entre variáveis numéricas.

No Tableau, você cria um gráfico de dispersão colocando pelo menos uma medida na divisória Colunas e pelo menos uma medida na divisória Linhas. Caso essas divisórias contenham tanto dimensões como medidas, o Tableau colocará as medidas como os campos internos, o que significa que elas estarão sempre à direita de qualquer dimensão que também seja colocada nessas divisórias. A palavra "interno" nesse caso refere-se à estrutura da tabela.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Cria gráfico de dispersão simples</b></td><td><b>Cria matriz de gráficos de dispersão</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dataview_examples_scatter1a.png" alt="A medida da soma das vendas na divisória Colunas e a medida da soma dos lucros na divisória Linhas."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dataview_examples_scatter1b.png" alt="Medidas de região e soma de vendas na divisória Colunas e medidas de categoria e soma de lucros na divisória Linhas."></td></tr></tbody></table>

Um gráfico de dispersão pode usar vários tipos de marca. Por padrão, o Tableau usa o tipo de marca de forma. Dependendo dos dados, talvez você queira usar outro tipo de marca, como um círculo ou um quadrado. Para obter mais informações, consulte [Alterar o tipo de marca na exibição](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm).

Para comparar vendas com lucro usando gráficos de dispersão e linhas de tendência, siga estas etapas:

1. Abra o Amostra - Superstore fonte de dados (se necessário, você pode baixá-la do [Página de dados de amostra do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a medida Vendas até Colunas.
    
    O Tableau agrega a medida como uma soma e cria um eixo horizontal.
3. Arraste a medida Lucro até Linhas.
    
    O Tableau agrega a medida como uma soma e cria um eixo vertical.
    
    As medidas podem consistir em dados numéricos contínuos. Ao plotar um número contra outro, você está comparando dois números. O gráfico resultante é semelhante a um gráfico cartesiano, com coordenadas x e y.
    
    Agora você tem um gráfico de dispersão de uma marca:
    
    ![Um gráfico de dispersão exibindo a soma das vendas e do lucro com uma marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_16.png)
4. Arraste a dimensão Categoria até Cor no cartão Marcas.
    
    Isso separa os dados em três marcas (uma para cada membro da dimensão) e codifica as marcas usando cores.
    
    ![Um gráfico de dispersão exibindo a soma das vendas e do lucro com três marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_18.png)
5. Arraste a dimensão Região até Detalhe no cartão Marcas.
    
    Agora, existem muito mais marcas na exibição. O número de marcas é igual ao número de regiões diferentes na fonte de dados multiplicado pelo número de categorias. (Caso esteja curioso, use o botão Desfazer na barra de ferramentas para ver o que acontece se você soltar a dimensão Região em **Forma** em vez de soltá-la em Detalhe.)
    
    ![Um gráfico de dispersão de vendas e lucro por categoria de produto.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_19.png)
6. Para adicionar linhas de tendência, no painel Análise, arraste o modelo de Linha de tendência para a exibição e, em seguida, solte-o no tipo de modelo.
    
    ![Processo de adição de uma linha de tendência linear em um gráfico de dispersão.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_22.png)
    
    Uma linha de tendência pode fornecer uma definição estatística da relação entre dois valores numéricos. Para adicionar linhas de tendência a uma exibição, os dois eixos devem conter um campo que possa ser interpretado como um número. Por definição, é esse é sempre o caso com um gráfico de dispersão.
    
    O Tableau adiciona três linhas de tendência linear, uma para cada cor usada para diferenciar as três categorias.
    
    ![Um gráfico de dispersão de vendas e lucro por categoria de produto com linhas de tendência.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_20.png)
7. Posicione o ponteiro do mouse sobre as linhas de tendência para ver informações estatísticas a respeito do modelo que foi usado para criar a linha:
    
    ![Uma dica de ferramenta em um gráfico de dispersão com linhas de tendência.](/tableau/current/pt-br/public/desktop/pt-br/Img/scatter_21.png)
    
    Para obter mais informações, consulte [Avaliar a importância da linha de tendência](https://help.tableau.com/current/public/desktop/pt-br/trendlines_add.htm#significance). Também é possível personalizar a linha de tendência para usar um tipo de modelo diferente ou incluir faixas de confiança. Para obter mais informações, consulte [Adicionar linhas de tendência a uma visualização](https://help.tableau.com/current/public/desktop/pt-br/trendlines_add.htm).
    
    ### Consulte também
    
    [Exemplo: gráficos de dispersão, agregação e granularidade](https://help.tableau.com/current/public/desktop/pt-br/calculations_aggregation.htm#ExampleScatter)