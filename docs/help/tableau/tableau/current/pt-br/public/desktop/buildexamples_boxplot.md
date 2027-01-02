---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b585fcdb82cccbe3fbe2ebdab29b100f06147a11415260eb7072688ff68f69e
title: Criar um gráfico de caixa
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17fcfc29da8c2503cde5186757f4547b697159a5d6d68f80abed243002c20cbd
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de caixa

Use gráficos de caixa, também conhecidos como gráficos box-and-whisker, para mostrar a distribuição de valores ao longo de um eixo.

As caixas indicam os 50% intermediários dos dados (ou seja, os dois quartis intermediários da distribuição dos dados). As linhas, chamadas _caixas estreitas_, podem ser configuradas para exibir todos os pontos dentro de 1,5 vezes o intervalo interquartil (em outras palavras, todos os pontos dentro de 1,5 vezes a largura da caixa adjacente), ou todos os pontos no limite máximo dos dados, como na imagem a seguir:

![Um gráfico de caixa que exibe o peso médio por gênero.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot1.png)

Os principais elementos de um gráfico de caixa são:

- **Tipo de marca**: círculo
- **Divisória Colunas**: dimensão
- **Divisória Linhas**: medida
- **Detalhe**: dimensão
- **Linha de referência**: gráfico de caixa. Para saber como adicionar uma linha de referência, consulte [Linhas de referência, faixas, distribuições e caixas](https://help.tableau.com/current/public/desktop/pt-br/reference_lines.htm).

Para criar um gráfico de caixa que mostre os descontos por região e segmento do cliente, siga essas etapas:

1. Conecte-se à fonte de dados Exemplo - Superloja (se necessário, você pode baixá-la na [página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Segmento até Colunas.
3. Arraste a medida Desconto até Linhas. O Tableau cria um eixo vertical e um gráfico de barras, que é o tipo de gráfico padrão quando existe uma dimensão na divisória Colunas e uma medida na divisória Linhas.
4. Clique no campo Desconto na divisória Linhas e passe o mouse sobre Medida (Soma) então altere a agregação para **Média**.
5. Arraste a dimensão Região até Colunas e solte-a à direita de Segmento. Agora você tem uma hierarquia de dimensões de dois níveis da esquerda para a direita na exibição, com regiões (listadas na parte inferior) aninhadas dentro de segmentos (listadas na parte superior).
6. Clique em Mostre-me na barra de ferramentas e selecione o tipo de gráfico box-and-whisker.
    
    ![Mostrar grade de opções de gráfico com opção para criar um gráfico de caixa selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_1.png)
    
    O Tableau mostra o gráfico de caixa:
    
    ![Um gráfico de caixa que ilustra o desconto médio por segmento.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_2_10.0.png)

Existem apenas algumas marcas em cada gráfico de caixa. Além disso, observe que o Tableau reatribuiu Região da divisória Colunas ao cartão **Marcas**. Quando você alterou o tipo de gráfico para um gráfico de caixa, o Tableau determinou o que as marcas individuais nos gráficos devem representar. Ele determinou que as marcas devem representar regiões. Iremos alterar isso.

1. Arraste Região do cartão **Marcas** de volta para Colunas, à direita de Segmento.
    
    ![Um gráfico de caixa que exibe o desconto médio por segmento e região.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_3_10.0.png)
    
    As linhas horizontais são gráficos de caixa achatados, o que acontece quando os gráficos de caixa baseiam-se inteiramente em uma única marca. Os gráficos de caixa destinam-se a mostrar uma distribuição de dados, e pode ser difícil quando os dados são agregados, como acontece na exibição atual.
2. Para desagregar os dados, selecione Análise > Agregar medidas. Isso ativa ou desativa a agregação. Como os dados são agregados por padrão no Tableau, na primeira vez que você selecionar este comando, os dados serão desagregados. Para obter mais informações, consulte [Como desagregar dados](https://help.tableau.com/current/public/desktop/pt-br/calculations_aggregation.htm#DisAggData).
    
    Agora, em vez de uma única marca para cada coluna na exibição, você observa uma variedade de marcas, uma para cada linha na sua fonte de dados.
    
    ![Um gráfico de caixa mostrando desconto por segmento e região.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_4_10.0.png)
    
    Agora, a exibição mostra as informações que desejamos ver. As etapas restantes tornam a exibição mais legível e atraente.
3. Clique no botão Trocar ![Botão Trocar eixos.](/tableau/current/pt-br/public/desktop/pt-br/Img/environ_swap.png) para trocar os eixos. Os gráficos de caixa agora se movem da esquerda para direita:
    
    ![Um gráfico de caixa mostrando desconto por segmento e região.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_5_10.0.png)
4. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no eixo inferior e selecione Editar linha de referência.
5. Na caixa de diálogo Editar linha de referência, faixa ou caixa, na lista suspensa Preencher, selecione um esquema de cor de seu interesse.
    
    ![Caixa de diálogo Editar gráfico de caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_6_10.0.png)
    
    Para obter mais informações sobre estas opções, consulte [Adicionar um gráfico de caixa](https://help.tableau.com/current/public/desktop/pt-br/reference_lines.htm#Add_a_Box_Plot) no artigo **Linhas de referência, faixas, distribuições e caixas**.

Agora a sua exibição está completa:

![Um gráfico de caixa horizontal exibe descontos por segmento e região.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot_7_10.0.png)

Para obter mais informações sobre gráficos de caixa, consulte [Linhas de referência, faixas, distribuições e caixas](https://help.tableau.com/current/public/desktop/pt-br/reference_lines.htm).