---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6031602226b3c9ba7aac72e3bf841d30d1b63402cc1789234ce2a4933dd7387f
title: Criar mapas em árvore
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acc294c2c3b1bfedfb240f1315a8841bc1ea2824b66a2938cd70a08044675918
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas em árvore

Use mapas em árvore para exibir dados em retângulos aninhados. As dimensões servem para definir a estrutura do mapa em árvore, enquanto as medidas são usadas para definir o tamanho ou a cor dos retângulos individuais. Árvores em mapa são uma visualização de dados relativamente simples que podem fornecer informações em um formato visualmente atraente.

Os principais elementos de um mapa de árvore são:

- **Tipo de marca**: automática ou quadrada
- **Cor**: dimensão ou medida
- **Tamanho**: medir
- **Rótulo** ou Detalhe: dimensão(ões)

Para criar um mapa em árvore que mostre totais de vendas agregados em várias categorias de produto, siga as etapas abaixo.

1. Conecte-se a Exemplo - Superloja fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Subcategoria até Colunas.
    
    Um eixo horizontal é exibido, mostrando categorias de produto.
3. Arraste a medida Vendas até Linhas.
    
    O Tableau agrega a medida como uma soma e cria um eixo vertical, criando um gráfico de barras — o tipo de gráfico padrão quando há uma dimensão na divisória Colunas e uma medida na divisória Linhas.
4. Clique em Mostre-me na barra de ferramentas e selecione o tipo de gráfico mapa em árvore.
    
    ![Uma ferramenta de seleção de gráficos que destaca o tipo de gráfico de mapa de árvore.](/tableau/current/pt-br/public/desktop/pt-br/Img/tree_1.png)
    
    O Tableau exibe o seguinte mapa em árvore:
    
    ![Um mapa de árvore ilustra as vendas em várias subcategorias de materiais de escritório, destacando telefones e cadeiras como os mais vendidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/tree_2_10.0.png)
    
    Neste mapa em árvore, o tamanho dos retângulos e suas cores são determinados pelo valor de Vendas: quanto maior for a soma de vendas para cada categoria, mais escura e maior será a caixa.
5. Arraste a dimensão Modo de envio até Cor no cartão Marcas. Na exibição resultante, Modo de envio determinará a cor dos retângulos e os classificará em quatro áreas separadas, conforme a necessidade. Vendas determina o tamanho dos retângulos:
    
    ![Um gráfico de mapa de árvore que exibe vendas em várias subcategorias de produtos.](/tableau/current/pt-br/public/desktop/pt-br/Img/tree_3_10.0.png)
6. Tente outra opção para modificar o mapa em árvore, clique no botão **Desfazer** para remover Modo de envio da exibição.
7. Arraste a medida Lucro até Cor no cartão Marcas. Agora Lucro determina a cor dos retângulos e Vendas determina o tamanho deles:
    
    ![Um gráfico de mapa de árvore que revela subcategorias de produtos por seu lucro total.](/tableau/current/pt-br/public/desktop/pt-br/Img/tree_4_10.0.png)

Para mapas em árvore, Tamanho e Cor são elementos cruciais. Você pode colocar as medidas em Tamanho e Cor, porém colocar uma medida em qualquer outro local não tem efeito. Os mapas de árvore podem acomodar qualquer número de dimensões, incluindo uma ou até mesmo duas Cores. Além disso, adicionar dimensões apenas divide o mapa em um número ainda maior de pequenos retângulos. Para obter informações sobre como colocar duas dimensões em Cor em um mapa da árvore, consulte [Exemplo – vários campos em Cor](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties_color_ex1.htm).