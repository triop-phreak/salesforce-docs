---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f481e1030baff3f3b48f4ac94ad5a6b8e0783fd8cf3e6c4dd9bd7a169970f205
title: Linhas de referência, faixas, distribuições e caixas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 107aa072c28033905ccd34f9cca16f4980126e68e85dbb5a6a96fd415e5c167a
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Linhas de referência, faixas, distribuições e caixas

Você pode adicionar linhas de referência, faixas, distribuições ou gráficos de caixa para identificar um valor, uma região ou um intervalo específico em um eixo contínuo.Por exemplo, se estiver analisando as vendas mensais de vários produtos, inclua uma linha de referência de vendas médias para comparação.

O Tableau permite uma quantidade ilimitada de linhas de referência, faixas, distribuições e gráficos de caixa conforme seja sua necessidade.

## Tipos de linhas de referência, faixas, distribuições e caixas

É possível adicionar linhas de referência, faixas, distribuições ou gráficos de caixa (no Tableau Desktop, mas não na Web) a qualquer eixo contínuo na exibição.

- **Linhas de referência** — Adicione uma linha de referência em um valor constante ou computado no eixo.Os valores computados podem ser baseados em um campo específico.Como opção, inclua intervalos de confiança com uma linha de referência.
    
    ![Um gráfico de barras que exibe vendas para três segmentos diferentes com uma linha de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines1.png)
- **Faixas de referência** — Faixas de referência sombreiam uma área atrás das marcas da exibição entre dois valores constantes ou computados no eixo.
    
    ![Um gráfico de barras que exibe vendas para três segmentos diferentes com uma linha de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines2.png)
- **Distribuições de referência** — As distribuições de referência adicionam um gradiente de sombreamento para indicar a distribuição de valores ao longo do eixo.A distribuição pode ser definida por porcentagens, percentis, quantis (como na imagem a seguir) ou desvio padrão.
    
    ![Um gráfico de barras que exibe vendas para três segmentos diferentes com uma linha de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines3.png)
    
    As distribuições de referência também podem ser usadas para criar gráficos de marcadores.Consulte [Adicionar um gráfico de marcador](#Add_Bullet_Graphs) mais adiante neste artigo para obter detalhes.
- Gráficos de caixa — Também conhecidos como gráficos “box-and-whisker”, são gráficos padronizados para descrever a distribuição de valores em um eixo.Mostram quartis (também conhecidos como "quartos") e whiskers.O Tableau fornece estilos de gráfico de caixa diferentes com opções de configuração do local das caixas estreitas e de outros detalhes.
    
    ![Um gráfico de caixa comparando dois conjuntos de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/refline_boxplot_modern.png)

## Adicionar uma linha de referência

Adicione linhas de referência a qualquer eixo contínuo na exibição.

**Para adicionar uma linha de referência:**

1. Arraste Linha de referência do painel Análise para a exibição.O Tableau mostra os destinos possíveis.A faixa de opções varia de acordo com o tipo de item e a exibição atual.
    
    Em casos simples, a área de destino para soltar oferece três opções:
    
    ![Arraste e solte uma banda de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_bands_simple_drop_web.png)
    
    Esta exibição é de uma sessão de edição na Web.No Tableau Desktop, o processo é o mesmo, mas a interface do usuário tem uma aparência diferente.Os termos Tabela, Painel e Célula definem o escopo do item:
    
    ![Três gráficos de barras comparando as vendas de três regiões em 2009 e 2010, mostrando a média de vendas para toda a tabela, por painel e por célula.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines_scope1.png)
    
    Para uma exibição mais complicada, por exemplo, uma exibição com eixos duplos, o Tableau mostrará uma área de destino expandida para soltar:
    
    ![Adicione uma opção de faixa de referência com os tipos Tabela, Painel e Célula.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_lines_notsimple_drop_web.png)
    
    Se o item for solto em uma das três caixas maiores no cabeçalho, uma linha de referência separada é adicionada para cada campo contínuo na exibição:
    
    ![Um gráfico de linhas de lucro e vendas ao longo do tempo.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_lines_we2.png)
    
    Se você soltar o item em uma caixa inferior alinhada com um campo contínuo específico, a linha será adicionada a esse eixo, com o escopo especificado.
    
    Ao soltar a linha na área de destino, o Tableau exibe uma caixa de diálogo:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Versão do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versão da Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/addline2.png" style="text-align: center;" alt="Uma caixa de diálogo com opções para editar linhas de referência, faixas ou caixas."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/reference_lines_web3.png" alt="Bot de diálogo Editar linha para uma linha, banda ou linha de distribuição."></p></td></tr></tbody></table>
2. A opção Linha está selecionada na parte superior da caixa de diálogo.
3. Selecione um campo contínuo no campo Valor para usar como base para sua linha de referência.Também é possível selecionar um parâmetro.
    
    Não é permitido selecionar um campo contínuo, que não esteja atualmente na exibição, como base para sua linha de referência.Se deseja usar tal campo contínuo, faça o seguinte:
    
    1. Arraste o campo contínuo do painel Dados para o destino Detalhes no cartão Marcas.
    2. Altere a agregação do campo contínuo, se necessário.
        
        Isso não altera a exibição, mas permite usar esse campo contínuo como base para sua faixa de referência.
    3. Clique na linha de referência na exibição e selecione Editar para reabrir a caixa de diálogo Editar linha.
4. Selecione uma agregação.As agregações que aparecem dependem do campo contínuo selecionado:
    
    - **Total** — coloca uma linha no agregado de todos os valores da célula, do painel ou da exibição inteira.Essa opção é particularmente útil na computação da média ponderada em vez da média das médias.Também é útil quando se está trabalhando com um cálculo com agregação personalizada.O total é computado usando os dados subjacentes e se comporta da mesma forma que a seleção de uma das opções de total no menu Análise.
    - **Soma** — coloca uma linha na SOMA de todas os valores da célula, do painel ou da exibição inteira.
    - **Constante** — coloca uma linha no valor especificado no eixo.
    - **Mínimo** — coloca uma linha no valor mínimo.
    - **Máximo** — coloca uma linha no valor máximo.
    - **Média** — coloca uma linha no valor médio ao longo do eixo.
    - **Mediano** — coloca uma linha no valor mediano.
5. Selecione como deseja rotular a linha:
    
    - **Nenhum** — selecione essa opção para não mostrar um rótulo para a linha de referência.
    - **Valor** — selecione essa opção para mostrar um rótulo correspondente ao valor da linha no eixo.
    - **Cálculo** — selecione essa opção para exibir o nome do campo contínuo que é a base para as faixas de distribuição e qualquer cálculo realizado.
    - **Personalizado** — selecione essa opção para criar um rótulo personalizado na caixa de texto.O menu à direita da caixa de texto pode ser usado para inserir valores como a computação ou o valor.Também é possível digitar o texto diretamente na caixa para permitir a criação de um valor como `<Field Name> = <Value>`.
6. Selecione como você deseja que a dica de ferramenta apareça:
    - **Nenhuma** — selecione essa opção para não mostrar uma dica de ferramenta para a linha de referência.
    - **Automática** — selecione essa opção para mostrar uma dica de ferramenta padrão para a linha de referência.
    - **Personalizada** — selecione essa opção para criar um rótulo personalizado na dica de ferramenta.O menu à direita da caixa de texto pode ser usado para inserir valores como a computação ou o valor.Também é possível digitar o texto diretamente na caixa para permitir a criação de um valor como `<Field Name> = <Value>`.
7. Especifique se será exibida a linha com um intervalo de confiança, somente a linha ou somente o intervalo de confiança.
    
    As faixas de distribuição do intervalo de confiança sombreiam a região na qual a média da população cairá _n_ das vezes. _n_ é o valor que você selecionou no menu suspenso à direita.Escolha um dos valores numéricos listados ou selecione um parâmetro:
    
    ![Um menu suspenso com várias opções para média, incluindo 95.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_lines_web4.png)
    
    Quanto maior o valor selecionado, mais larga será a faixa.
8. No Tableau Desktop, também é possível especificar as opções de formatação da linha.
    
    ![Uma caixa de diálogo com opções para formatar uma linha, incluindo tipo, cor e espessura da linha.](/tableau/current/pt-br/public/desktop/pt-br/Img/addline5.png)
9. Opcionalmente, adicione uma cor de preenchimento acima e abaixo da linha.
    
    ![A caixa de diálogo de formatação de linhas mostra opções para preencher acima e abaixo das linhas com uma paleta de cores de 18 tons, do preto profundo ao azul claro.](/tableau/current/pt-br/public/desktop/pt-br/Img/addline6.png)
    
    Quando você estiver exibindo uma linha e um intervalo de confiança, o sombreamento será mais escuro dentro do intervalo de confiança e mais claro fora dele:
    
    ![Gráfico de caixa ilustrando o uso médio da Internet por região e linhas adicionadas em níveis de confiança.](/tableau/current/pt-br/public/desktop/pt-br/Img/addline8.png)
    
    Ao mostrar um intervalo de confiança sem uma linha, as cores de preenchimento são ignoradas.Suas configurações serão aplicadas se você decidir mostrar uma linha posteriormente.
10. Especificque se irá Exibir linha recalculada para pontos de dados destacados ou selecionados.Para obter mais informações, consulte [Comparar dados de marcas com linhas recalculadas](https://help.tableau.com/current/public/desktop/pt-br/data_explore_analyze_interact.htm#RecalcLines).

## Adicionar faixas de referência

Faixas de referência são áreas sombreadas atrás das marcas da exibição entre dois valores constantes ou computados no eixo.É possível adicionar faixas de referência a qualquer eixo contínuo na exibição.

**Para adicionar uma faixa de referência:**

1. Arraste Faixa de referência do painel Análise para a exibição.O Tableau mostra os destinos possíveis.A faixa de opções varia de acordo com o tipo de item e a exibição atual.
    
    Em casos simples, a área de destino para soltar oferecerá somente três opções:
    
    ![Arraste e solte uma banda de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_bands_simple_drop_web.png)
    
    Os termos Tabela, Painel e Célula definem o escopo do item:
    
    ![Três gráficos de barras comparando as vendas de três regiões em 2009 e 2010, mostrando a média de vendas para toda a tabela, por painel e por célula.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines_scope1.png)
    
    Para uma exibição mais complicada (por exemplo, uma exibição com eixos duplo), O Tableau mostra uma área de destino expandida que se parece com isto:
    
    ![Adicione uma opção de faixa de referência com os tipos Tabela, Painel e Célula.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_bands_notsimple_drop_web.png)
    
    Se o item for solto em uma das três caixas maiores no cabeçalho, um conjunto de faixas separado é adicionado para cada campo contínuo na exibição:
    
    ![Previsão de vendas para consumidores, empresas e home office por mês.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_bands_web2.png)
    
    Mas se o item for solto em qualquer uma das caixas inferiores, alinhadas a um campo específico, é adicionado o eixo da faixa, com o escopo especificado.
    
    Ao soltar a faixa na área de destino, o Tableau exibe uma caixa de diálogo:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Versão do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versão da Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/addband2.png" style="text-align: center;" alt="Uma caixa de diálogo para editar linhas de referência, faixas ou caixas em um gráfico."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/reference_bands_web3.png" alt="Um formulário para editar uma banda, com opções para valores mínimos e máximos, e a capacidade de recalcular a banda para dados selecionados."></p></td></tr></tbody></table>
2. A área Faixa já está selecionada na parte superior da caixa de diálogo.
3. Selecione dois campos contínuos para que sejam usados como a base da faixa de referência, um em cada campo Valor.Você também pode selecionar um parâmetro nas listas suspensas.Não selecione o mesmo campo contínuo e a agregação em ambas as áreas.
    
    Não é permitido selecionar um campo contínuo, que não esteja atualmente na exibição, como base para sua faixa de referência.Se deseja usar tal campo contínuo, faça o seguinte:
    
    1. Arraste o campo contínuo do painel Dados para o destino Detalhes no cartão Marcas.
    2. Altere a agregação do campo contínuo, se necessário.
        
        Isso não altera a exibição, mas permite usar esse campo contínuo como base para sua faixa de referência.
    3. Clique na faixa de referência na exibição e selecione Editar para reabrir a caixa de diálogo Editar faixa e selecione o campo contínuo na área Valor (de) e outro na área Valor (para).
4. Selecione um cálculo para cada valor.As agregações que aparecem dependem do campo contínuo selecionado:
    
    - **Total** — estende a faixa a um valor que está no agregado de todos os valores da célula, do painel ou da exibição inteira.Essa opção é particularmente útil na computação da média ponderada em vez da média das médias.Também é útil quando se está trabalhando com um cálculo com agregação personalizada.O total é computado usando os dados subjacentes e se comporta da mesma forma que a seleção de uma das opções de total no menu Análise.
    - **Soma** — estende a faixa a um valor que está na SOMA de todos os valores da célula, do painel ou da exibição inteira.
    - **Constante** — estende a faixa para um valor que está no valor especificado no eixo.
    - **Mínimo** — estende a faixa para um valor que está no valor mínimo.
    - **Máximo** — estende a faixa para um valor que está no valor máximo.
    - **Média** — estende a faixa para um valor que está no valor médio no eixo.
    - **Mediana** — estende a faixa para um valor que está no valor mediano.
5. Selecione como deseja rotular as faixas:
    
    - **Nenhum** — selecione essa opção para não mostrar um rótulo para a faixa de referência.
    - **Valor** — selecione essa opção para mostrar um rótulo correspondente ao valor da faixa no eixo.
    - **Cálculo** — selecione essa opção para exibir o nome do campo contínuo que é a base para a sua faixa de referência e qualquer cálculo realizado.
    - **Personalizado** — selecione essa opção para criar um rótulo personalizado na caixa de texto.O menu à direita da caixa de texto pode ser usado para inserir valores como a computação ou o valor.Também é possível digitar o texto diretamente na caixa para permitir a criação de um valor como `<Field Name> = <Value>`.
6. Selecione como você deseja que a dica de ferramenta apareça:
    
    - **Nenhuma** — selecione essa opção para não mostrar uma dica de ferramenta para a faixa de referência.
    - **Automática** — selecione essa opção para mostrar uma dica de ferramenta padrão para a faixa de referência.
    - **Personalizada** — selecione essa opção para criar um rótulo personalizado na dica de ferramenta.O menu à direita da caixa de texto pode ser usado para inserir valores como a computação ou o valor.Também é possível digitar o texto diretamente na caixa para permitir a criação de um valor como `<Field Name> = <Value>`.

1. No Tableau Desktop, também é possível especificar as opções de formatação das faixas.Marque os dois valores com uma linha ou selecione uma cor sombreada para a faixa.
    
    ![Uma caixa de diálogo para editar bandas com opções de linha e cor de fundo.](/tableau/current/pt-br/public/desktop/pt-br/Img/addband8.png)
2. Especifique se deseja Exibir linha recalculada para pontos de dados destacados ou selecionados.Para obter mais informações, consulte [Comparar dados de marcas com linhas recalculadas](https://help.tableau.com/current/public/desktop/pt-br/data_explore_analyze_interact.htm#RecalcLines).

## Adicionar distribuições de referência

Ao adicionar uma distribuição de referência, você especifica um, dois ou mais valores.Com um valor, o resultado é uma linha; com dois ou mais valores o resultado é um conjunto de uma, duas ou mais faixas.

**Para adicionar uma distribuição de referência:**

1. Arraste Faixa de distribuição do painel Análise para a exibição.O Tableau mostra os destinos possíveis.A faixa de opções varia de acordo com o tipo de item e a exibição atual.
2. Selecione o escopo de distribuição.Os termos Tabela, Painel e Célula definem o escopo do item:
    
    ![Três gráficos de barras comparando as vendas de três regiões em 2009 e 2010, mostrando a média de vendas para toda a tabela, por painel e por célula.](/tableau/current/pt-br/public/desktop/pt-br/Img/reflines_scope1.png)
3. Selecione o cálculo que será usado para criar a distribuição:
    
    - **Porcentagens** — sombreia o intervalo entre os valores de porcentagens especificadas.Use uma vírgula para separar dois ou mais valores de porcentagem (por exemplo, `60, 80`), e especifique a medida e a agregação usadas para as porcentagens.
        
        ![Uma caixa de diálogo mostrando porcentagens de computação de 60%, 80%](/tableau/current/pt-br/public/desktop/pt-br/Img/distribution6.png)
    - **Percentis** — sombreia os intervalos nos percentis especificados.Selecione _Inserir um valor_ na lista suspensa Valor e, em seguida, insira dois ou mais valores numéricos, delimitados por vírgulas (por exemplo, `60,80` ou `25, 50, 75`).
    - **Quantis** — separa a exibição no número específico de peças usando sombreamento e linhas.Quando você selecionar essa computação, especifique também o número de peças (de 3 a 10).Por exemplo, se você selecionar 3, o Tableau calculará os limites entre o primeiro, o segundo e o terceiro tercil calculando a função de quantil geral e solicitando os quantis de 33,33 e 66,66.Depois ele sombreia os três tercis de forma diferente.
        
        O Tableau usa um tipo de estimativa 7 no padrão R para computar quantidades e percentis.
    - **Desvio padrão** — coloca linhas e sombreamento para indicar o número especificado de desvios padrão acima e abaixo da média.Ao selecionar essa opção, você deve especificar o fator, que é o número de desvios padrão e se a computação está em uma amostra ou na população.
4. Especifique como deseja rotular as faixas de distribuição:
    
    - **Nenhum** — selecione essa opção para não mostrar um rótulo para as faixas de distribuição.
    - **Valor** — selecione essa opção para mostrar um rótulo correspondente a cada valor da faixa de distribuição no eixo.
    - **Cálculo** — selecione essa opção para exibir o nome do campo contínuo que é a base para a sua faixa de distribuição e qualquer cálculo realizado.
    - **Personalizado** — selecione essa opção para criar um rótulo personalizado na caixa de texto.O menu à direita da caixa de texto pode ser usado para inserir valores como a computação ou o valor.Também é possível digitar o texto diretamente na caixa para permitir a criação de um valor como `<Field Name> = <Value>`.
5. Especifique se deseja Exibir banda recalculada para pontos de dados destacados ou selecionados.Para obter mais informações, consulte [Comparar dados de marcas com linhas recalculadas](https://help.tableau.com/current/public/desktop/pt-br/data_explore_analyze_interact.htm#RecalcLines) na Ajuda on-line do Tableau Desktop.

## Adicionar um gráfico de marcador

As distribuições de referência também podem ser usadas como gráficos de marcadores.Gráfico de marcador é uma variação de um gráfico de barra desenvolvido para substituir níveis e medidores do painel.O gráfico de marcador é geralmente usado para comparar uma medida primária com uma ou mais medidas no contexto de faixas qualitativas de desempenho, como ruim, satisfatório e bom.Você poderá criar um gráfico de marcador ao adicionar uma distribuição para indicar as faixas qualitativas de desempenho e uma linha para indicar o destino.O procedimento a seguir usa Mostre-me para facilitar este processo.

1. Selecione uma ou mais dimensões e duas medidas no painel Dados.O gráfico com bullets comparará valores de medidas.Por exemplo, orçamento vs. real; real vs. orçamento e assim por diante. Selecione vários campos no painel Dados mantendo a tecla Ctrl pressionada conforme clica nos campos.Se você estiver usando a pasta de trabalho de exemplo Superstore, poderá selecionar os campos mostrados a seguir:
    
    ![Uma lista de dimensões e medidas do conjunto de dados Superloja, com categoria e subcategoria de produto selecionadas, bem como medidas de lucro e vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/bulletgraph1web.png)
2. Clique no botão **Mostre-me** na barra de ferramentas.
    
    ![Painel de dados com a dimensão Data do pedido e a medida Lucro destacadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/example6b_10.0.png)
3. Selecione **Gráfico de marcador** no painel Mostre-me.
    
    ![Painel Mostrar-me com várias opções de tipo de visualização disponíveis.Gráficos com marcadores são selecionados e o texto diz “Para gráficos com marcadores, tente 0 ou mais dimensões, ou 2 medidas”.](/tableau/current/pt-br/public/desktop/pt-br/Img/bulletgraph3_10.0.png)

O Tableau adiciona uma distribuição de referência definida em 60% e 80% da Média da medida em Detalhe.Ele também adiciona uma linha de referência que marca a média da mesma medida.A outra medida é colocada na divisória Linhas.

![Um gráfico de marcadores exibindo o lucro por categoria e subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/bulletgraph4.png)

Qualquer uma delas é editável para alterar essa definição.Por exemplo, talvez você queira adicionar 100% ao conjunto de valores de faixa de distribuição ou desenhar uma linha em um valor constante.Clique na borda externa ou em uma faixa de distribuição, ou na linha e selecione Editar.

## Adicionar um gráfico de caixa

No Tableau Desktop, mas não na Web, é possível adicionar gráficos de caixa a um eixo contínuo.

Use gráficos de caixa, também conhecidos como gráficos box-and-whisker, para mostrar a distribuição de valores ao longo de um eixo.

As caixas indicam os 50% intermediários dos dados (ou seja, os dois quartis intermediários da distribuição dos dados). As linhas, chamadas _caixas estreitas_, podem ser configuradas para exibir todos os pontos dentro de 1,5 vezes o intervalo interquartil (em outras palavras, todos os pontos dentro de 1,5 vezes a largura da caixa adjacente), ou todos os pontos no limite máximo dos dados, como na imagem a seguir:

![Um gráfico de caixa que exibe o peso médio por gênero.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot1.png)

Os gráficos de caixa também estão disponíveis no painel Mostre-me quando você tem pelo menos uma medida na exibição:

![Mostrar grade de opções de gráfico com opção para criar um gráfico de caixa selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot2.png)

Para obter informações sobre Mostre-me, consulte [Usar Mostre-me para iniciar exibições](https://help.tableau.com/current/public/desktop/pt-br/buildauto_showme.htm).

**Para adicionar um gráfico de caixa:**

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em um eixo quantitativo e selecione Adicionar linha de referência.
    
    ![Menu de contexto para um eixo do gráfico, com opções para editar o intervalo do eixo, selecionar marcas, sincronizar o eixo, formatar o eixo, mostrar o cabeçalho e adicionar uma linha de referência.](/tableau/current/pt-br/public/desktop/pt-br/Img/addline1.png)
2. Na caixa de diálogo Adicionar linha de referência, faixa ou caixa, selecione Gráfico de caixa.
    
    ![Uma caixa de diálogo com opções para adicionar uma linha, faixa, distribuição ou gráfico de caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot3.png)
3. Em Opções de gráfico, especifique a colocação das caixas estreitas:
    
    - Dados dentro de 1,5 vez o IQR — coloca caixas estreitas em um local a 1,5 vez o intervalo interquartil, ou seja, 1,5 vez mais a largura da caixa próxima.Isso também é conhecido como um gráfico de caixa esquemático.
    - Extensão máxima dos dados — coloca caixas estreitas no ponto de dados mais distante (marca) nas distribuições.Isso também é conhecido como um gráfico de caixa de esqueleto.
4. Especifique se é necessário Ocultar marcas subjacentes (exceto valores), ou seja, se é necessário ocultar todas as marcas, exceto aquelas além das caixas estreitas.
5. Configure a aparência do gráfico selecionando Estilo , Preenchimento, Borda e Caixas estreitas.

### Alternativas de gráfico de caixa: Mostre-me x Adicionar linha de referência, faixa ou caixa

A diferença entre adicionar um gráfico de caixa usando Mostre-me e adicionar um gráfico de caixa usando Adicionar linha de referência é que, com Mostre-me, o gráfico de caixa é sua visualização, e com Adicionar linha de referência, faixa ou caixa, você está adicionando um gráfico de caixa a uma visualização existente.Por exemplo, crie a seguinte exibição selecionando primeiro uma exibição em círculo em Mostre-me e, em seguida, adicionando um gráfico de caixa de Adicionar linha de referência:

![Um gráfico de caixa com círculos laranja.](/tableau/current/pt-br/public/desktop/pt-br/Img/boxplot4.png)

## Edição de linhas de referência, faixas e distribuições

Você pode editar linhas, faixas ou distribuições existentes.Para fazer isso, clique em uma linha ou na borda externa de uma faixa e selecione Editar para reabrir a caixa de diálogo de edição para o objeto.

![Um gráfico de linhas de previsões de vendas ao consumidor, com um menu suspenso para ajustar ou remover o valor máximo.](/tableau/current/pt-br/public/desktop/pt-br/Img/reference_lines_web5.png)

## Remoção de linhas, faixas ou distribuições de referência

Para remover uma linha, faixa ou distribuição de referência, clique em uma linha na borda externa de uma faixa e selecione Remover.Você também pode arrastar uma linha ou faixa para fora da exibição.