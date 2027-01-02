---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f594f3e91706752db62a7b8f08b5c1fddd252436097f3542f6691bc71650cbd
title: Exemplo – vários campos em Cor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73b915a89b7fb188b4b07b43b56e27f554dc1859e46fef4545f5f0732efb9185
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Exemplo – vários campos em Cor

Se você soltar um campo em Cor e, em seguida, soltar um campo diferente em Cor, o segundo campo substituirá o primeiro. Entretanto, é possível ter vários campos em Cor dependendo do tipo de gráfico, como, por exemplo, mapas em árvore e gráficos de marcadores. Você pode usar um campo para definir a tonalidade e outro para mostrar as gradações dentro dessa tonalidade.

Siga estas etapas, usando a fonte de dados Exemplo - Superloja para criar um mapa em árvore com dois campos em Cor.

1. Arraste Categoria e Subcategoria para Colunas.
2. Arraste Vendas até Tamanho no cartão Marcas.
3. Clique em Mostrar-me na barra de ferramentas e selecione Mapa em árvore.
    
    ![Prévia de Mostre-me com um mapa de árvore destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/showme_treemap.png)
    
    O Tableau move todos os campos para o cartão Marcas, colocando SUM(Sales) tanto em Tamanho e Cor, quanto em Categoria e Subcategoria no Rótulo:
    
    ![Um mapa de árvore descreve as vendas totais por categoria e subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap_10.0.png)
4. Clique no ícone Rótulo à esquerda de Categoria no cartão Marcas e selecione Cor:
    
    ![Cartão de marcas com o menu suspenso Categoria expandido e a opção de cor selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap2_10.0.png)
    
    Categoria substitui SUM(Sales) em Cor. As marcas ainda são dimensionadas pela soma de Vendas, mas agora são coloridas por Categoria:
    
    ![Um mapa de árvore com três cores representando vendas em três categorias e suas subcategorias.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap3_10.0.png)
5. Clique no ícone Rótulo à esquerda de Subcategoria no cartão Marcas e selecione Cor:
    
    O Tableau usa cores distintas e categóricas para o primeiro campo, Categoria, e uma gama de sombreamentos sequenciais para distinguir valores para o segundo campo, Subcategoria:
    
    ![Um mapa de árvore com cores diferentes selecionadas para representar vendas em três categorias e suas subcategorias.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap4_10.0.png)
    
    O tamanho dos retângulos individuais ainda é determinado por Vendas, Categoria e Subcategoria.
    
    Os dois campos em Cor (Categoria e Subcategoria) estão relacionados dentro de uma hierarquia, de modo que, se você trocar suas posições no cartão de Marcas, mover Subcategoria para ficar acima de Categoria, o efeito será o mesmo que se você tivesse removido Categoria da exibição. O mapa em árvore muda para mostrar um retângulo colorido exclusivamente para cada Subcategoria:
    
    ![Um mapa de árvore com retângulos coloridos exclusivos para cada subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap5_10.0.png)
    
    Quando os dois campos em Cor não estiverem relacionados dentro de uma hierarquia, você pode trocar a ordem dos campos no cartão Marcas para que o campo que tiver sido usado para cores categóricas tenha sido usado para sombreamentos sequenciais e vice-versa.
    
    Se você não estiver satisfeito com as cores que o Tableau escolheu, é possível trocá-las. Para abrir a caixa de diálogo Editar cores, siga uma das opções abaixo:
    
    - No Tableau Desktop, clique duas vezes na legenda de cores.
    - No Tableau Server ou Tableau Cloud, clique na seta suspensa no canto superior direito de cada legenda.
6. Torne a exibição mais legível adicionando Categoria, Subcategoria e Vendas a um Rótulo. Os usuários podem passar o mouse para ver as dicas de ferramentas para qualquer retângulo que seja pequeno demais para exibir texto por padrão.
    
    ![Um mapa de árvore com retângulos coloridos exclusivos para cada subcategoria e dicas de ferramentas para cada retângulo.](/tableau/current/pt-br/public/desktop/pt-br/Img/twocolor_treemap6_10.0.png)