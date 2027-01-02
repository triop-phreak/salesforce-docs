---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e99d5813089fd656750a414b54517ad37f177582ca18ca6ebd09ae3aacd51ce
title: Criar um gráfico de barras
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0379a53c5706e2b3774b1dcbe7f1fe0bf9ec933769d8e7d8f8c2ac1468c96001
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de barras

Use os gráficos de barras para comparar dados entre categorias. Você cria um gráfico de barras colocando uma dimensão na divisória Linhas e uma medida na divisória Colunas, ou vice-versa.

Um gráfico de barras usa o tipo de marca de Barra. O Tableau seleciona este tipo de marca quando a exibição de dados corresponde a uma das duas disposições de campo mostradas posteriormente. É possível adicionar outros campos a essas divisórias. Para obter mais informações sobre o tipo de marca de Barra, consulte [Marca de barra](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Cria barras verticais</b></td><td><b>Cria barras horizontais</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dataview_examples_bar1a.png" alt="Medida Categoria na divisória Colunas e medida de soma de lucros na divisória Linhas."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dataview_examples_bar1b.png" alt="Medida da soma dos lucros na divisória Colunas e medida da categoria na divisória Linhas."></td></tr></tbody></table>

Para criar um gráfico de barras que mostre o total das vendas em um período de quatro anos, siga estas etapas:

**Observação**: no final do procedimento, existe uma etapa extra que pode ser realizada para mostrar os totais na parte superior das barras.

1. Conecte-se à fonte de dados Exemplo - Superloja (se necessário, você pode baixá-la na [página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão da Data do pedido até Colunas e arraste a medida Vendas até Linhas.

Observe que os dados são agregados por ano e os cabeçalhos de coluna são exibidos. A medida Vendas é agregada como uma soma e um eixo é criado, enquanto os cabeçalhos da coluna se movem para o fundo da exibição. O Tableau usa Linha como o tipo de marca por causa da dimensão de data adicionada.

![Um gráfico de linhas exibe a tendência ascendente nas vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_1.png)

5. No cartão **Marcas**, selecione Barra na lista suspensa.

![A opção suspensa do gráfico de barras no cartão de marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_2.png)

A exibição muda para um gráfico de barras.

![Um gráfico de barras exibindo números de vendas anuais de 2011 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_3.png)

As marcas (que, neste caso, são barras) são verticais porque o eixo é vertical. O comprimento de cada marca representa a soma das vendas daquele ano. Os números apresentados aqui podem não corresponder aos números que você vê—os dados de amostra mudam de tempos em tempos.

![Uma dica de ferramenta exibe o ano e o total de vendas da barra selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_4.png)

11. Arraste a dimensão Modo de envio até Cor no cartão **Marcas**.

A exibição mostra como os modos de envio diferentes contribuíram para o total de vendas ao longo do tempo. As proporções aparentam consistentes ano após ano.

![Um gráfico de barras empilhadas que exibe as vendas por modo de envio e ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_21.png)

14. Arraste a dimensão Região até Linhas e solte-a à esquerda de Vendas para produzir vários eixos para vendas por região.

![Um gráfico de barras empilhadas que exibe as vendas por região e ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_22.png)

16. Para exibir os dados somente na região Oeste, você pode remover as outras regiões do filtro. Para isso, arraste a dimensão Região novamente, mas desta vez do painel Dados até a divisória Filtros.

![O painel Dados, a divisória Páginas, a divisória Filtros e o cartão Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_23.png)

18. Na caixa de diálogo Filtro \[Região\], desmarque as caixas de seleção Central, Leste e Sul e clique em OK.

![Um gráfico de barras empilhadas que exibe as vendas por modo de envio e ano para a região Oeste.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_25.png)

Esta exibição oferece informações sobre os seus dados, por exemplo, como o modo de envio foi alterado no Oeste durante o período de quatro anos.

## Um passo adiante: adicionar totais a barras empilhadas

Às vezes, a adição de totais às partes superiores das barras em um gráfico é tão simples quanto clicar no ícone Mostrar rótulos de marcas na barra de ferramentas. No entanto, quando as barras estão divididas por cor ou tamanho, cada segmento individual é rotulado, em vez de mostrar o total da barra. Com algumas etapas, é possível adicionar um rótulo de total na parte superior de cada barra, mesmo quando elas são subdivididas. No próximo procedimento, você estará tecnicamente adicionando uma linha de referência. No entanto, ao configurar essa "linha", de certa forma, o resultado são os rótulos que deseja.

1. Do painel Análise, arraste uma Linha de referência até a exibição e solte-a na Célula.
    
    ![O painel Análise mostra a opção de adicionar uma linha de referência personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_26.png)
2. Na caixa de diálogo, defina a agregação de SUM(Sales) como Soma, Rótulo como Valor e Linha, na Formatação, como Nenhum:
    
    ![Caixa de diálogo para editar a linha de referência, faixa ou caixa de um gráfico.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_27.png)
    
    Em seguida, clique em OK para fechar a caixa de diálogo Editar linha de referência, faixa ou caixa.

Agora, a exibição tem os totais de moeda na parte superior de cada barra.

![Um gráfico de barras empilhadas exibe as vendas na região Oeste por ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_28.png)

Talvez seja necessário ajustar a exibição para que fique certa. Se as barras estiverem muito estreitas, os números aparecerão truncados; para corrigir isso, pressione Ctrl+seta para direita no teclado para alargar as barras. Ou se quiser centralizar os totais em cima das barras; por padrão, eles são alinhados à esquerda. Faça o seguinte:

6. Clique com o botão direito do mouse em qualquer dos totais no gráfico de barras e selecione Formatar.
7. Na janela Formatar, na área Rótulo da linha de referência, abra o controle Alinhamento e selecione a opção Centro para o alinhamento Horizontal:
    
    ![Caixa de diálogo para formatar uma linha de referência e definir alinhamento personalizado para rótulos de linha de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/bar_29.png)

## Outros recursos

[Criar um gráfico de barras agrupado](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=pt-br): um artigo da base de dados de conhecimento com vídeos inseridos que descreve como criar gráficos de barras agrupados, também conhecidos como gráficos de barras lado : a lado.