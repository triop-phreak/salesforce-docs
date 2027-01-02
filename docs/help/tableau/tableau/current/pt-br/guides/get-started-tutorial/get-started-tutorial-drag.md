---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d3ba3b02cec9a22047b691d655bb675d9be70b6bb24463de278df8dac2e875f
title: "Etapa 2: arrastar e soltar para uma ter uma visão preliminar"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09ffec8fd6c76a41775e8f91536ab52909574c5b9bbe00b023be92b87ede8b3d
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Pular para o conteúdo principal](#main-content)

# Etapa 2: arrastar e soltar para uma ter uma visão preliminar

## Criar uma exibição

Você quer identificar áreas importantes de melhoria, mas por onde começar?Com dados de quatro anos, você decide detalhar os dados de vendas gerais para saber o que encontrará.Comece criando um gráfico simples.

Para ver recursos e vídeos relacionados, consulte [Navegar pelo espaço de trabalho no Tableau Desktop](https://www.tableau.com/pt-br/learn/tutorials/on-demand/navigating-workspace-tableau-desktop?playlist=509089).

Saiba mais: Termos nesta seção

<table class="table--plain"><colgroup><col style="width: 194px;"><col style="width: 677px;"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Termo</b></td><td class="BodyD-Column1-Body1"><b>Descrição</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Comparação entre agregação e granularidade</td><td class="BodyD-Column1-Body2"><p>A agregação é a forma como os dados quantitativos ao nível da linha são agrupados numa categoria superior, como a <i>soma</i> das vendas ou o lucro <i>médio</i>.O Tableau faz isso automaticamente para que seja possível dividir os dados até o nível de detalhe com o qual deseja trabalhar.</p><p>Granularidade significa o nível de detalhe dos dados — por exemplo, as datas podem ter uma granularidade de dias, meses, anos etc.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dimensão vs. medida</td><td class="BodyD-Column1-Body1"><p>As dimensões são dados qualitativos, como o nome ou a data.Por padrão, o Tableau classifica automaticamente os dados que contêm informações qualitativas ou categorizadas como uma dimensão, por exemplo, qualquer campo com valores de texto ou Booleanos (true/false).Esses campos geralmente são exibidos como cabeçalhos de coluna para linhas de dados, como o Nome do cliente ou a Data do pedido, e também definem o nível de granularidade mostrado na exibição.</p><p>Medidas são dados numéricos quantitativos.Por padrão, o Tableau trata os campos que contêm esse tipo de dados como uma medida, por exemplo, lucro ou transações de vendas.Dados classificados como medida podem ser agregados de acordo com uma determinada dimensão, por exemplo, <i>total de vendas por região</i>, onde <i>vendas</i> é a medida, <i>total</i> (ou soma)&nbsp;é a agregação e <i>região</i> é a dimensão.</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Funções contínuas vs. discretas</td><td class="BodyA-Column1-Body2"><p>Campos contínuos podem conter um número infinito de valores.Isso pode ser um conjunto de valores como vendas em um intervalo de datas ou em quantidades específicas.Campos contínuos têm a cor verde no Tableau.</p><p>Campos discretos têm um número finito de valores como país, estado ou nome do cliente.Campos discretos têm a cor azul no Tableau.</p></td></tr></tbody></table>

**Mais informações sobre Dimensões e Medidas** na [Biblioteca de aprendizado](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm)

Saiba mais: Controles e elementos do espaço de trabalho do Tableau

Nesta seção, você arrastará campos para as divisórias Colunas e Linhas e você também trabalhará com o cartão Marcas.A imagem abaixo identifica alguns dos outros controles e elementos de espaço de trabalho que você usará.

![Uma visão geral dos elementos do espaço de trabalho](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag28.png)

<table class="table--plain"><colgroup><col style="width: 306px;"><col></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Elemento</b></td><td class="BodyD-Column1-Body1"><b>Descrição</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p style="font-weight: normal;"><b>A</b>Desfazer</p></td><td class="BodyD-Column1-Body2"><p>Com o Tableau, sinta-se à vontade para experimentar com os seus dados.Você sempre pode voltar ao começo com o botão <span class="uicontrol">Desfazer</span>.Use esse botão para reverter a última ação realizada na sua pasta de trabalho.</p><p>Você pode desfazer um número ilimitado de vezes até a última vez em que abriu a pasta de trabalho, mesmo depois de salvar.<br></p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p><b>B</b>Painel Dados</p></td><td class="BodyD-Column1-Body1"><p>Exibe o nome da fonte de dados incluída na exibição e os campos disponíveis.Os campos podem ser agrupados com base em sua própria tabela de origem ou por pasta.</p><p><b>Mais sobre o Painel de dados</b> na <a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm">Biblioteca de aprendizado</a>.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p><b>C</b> and <b>D</b>Cartões e divisórias</p></td><td class="BodyD-Column1-Body2"><p>Cartões são contêineres para os diferentes controles disponíveis no Tableau.Divisórias são um tipo de controle de cartão.Quando você arrasta campos do painel Dados para as divisórias Colunas ou Linhas, os dados são adicionados como uma coluna ou uma linha nos eixos em sua exibição.</p><p>Quando você arrasta os campos do painel Dados para o cartão Marcas, pode controlar as propriedades visuais como tipo, cor, tamanho, forma e muito mais.Apenas as marcas em sua exibição são afetadas por essa ação; os eixos não mudam.</p><p><b>Mais sobre Cartões e Divisórias</b> na <a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm">Biblioteca de aprendizado</a>.</p></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p><b>E</b>Mostrar/ocultar cartões</p></td><td class="BodyA-Column1-Body1"><p>Você acidentalmente ocultou um cartão do qual precisa agora?Sem problemas!Quase todos os recursos na área de trabalho do Tableau podem ser ativados ou desativados e, assim, fornecer o máximo de espaço para que você crie suas visualizações.</p><p>Para mostrar ou ocultar cartões como <span class="uicontrol">Páginas</span>, <span class="uicontrol">Filtros</span> ou <span class="uicontrol">Legendas</span>, clique na seta suspensa, no botão <span class="uicontrol">Mostrar/ocultar cartões</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/Img/gs_Drag30.png" alt="Ícone de mostrar/ocultar cartões"> da barra de ferramentas e marque ou desmarque o cartão.</p><p>Você pode até mesmo colocar o painel <b>Dados e análise</b> no canto inferior esquerdo da área de trabalho, clicando no botão <span class="uicontrol">Minimizar</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/Img/gs_Drag29.png" alt="Minimize o painel de dados e análise">, no canto superior direito do painel.Clique no botão novamente para restaurar o painel à aparência anterior.</p></td></tr></tbody></table>

1. No painel Dados, arraste **Data do pedido** até a divisória **Colunas**.
    
    **Observação:** Quando você arrasta Data do pedido para a divisória **Colunas**, o Tableau cria uma coluna para cada ano em seu conjunto de dados.Em cada coluna, há um indicador Abc.Isso indica que você pode arrastar dados numéricos ou em texto aqui, como é possível ver em uma planilha do Excel.Se você arrastar Vendas para essa área, o Tableau cria uma tabela de referência cruzada (como uma planilha) e exibe os totais de vendas de cada ano.
2. No painel Dados, arraste **Vendas** até a divisória **Linhas**.
    
    O Tableau gera o seguinte gráfico com as vendas agregadas como uma soma (agregada).Você pode ver as vendas totais agregadas de cada ano pela data do pedido.

![Gráfico de linhas que usa Data do pedido para a divisória Colunas e Sum(Vendas) para a divisória Linhas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag1.png)

_Ao criar uma exibição que inclui hora (nesse caso, a Data do pedido) pela primeira vez, o Tableau gera um gráfico de linha._

Este gráfico de linha mostra que as vendas parecem boas e parecem estar aumentando ao longo do tempo.São boas informações, mas não dizem muito sobre quais produtos têm vendas mais fortes e se há alguns produtos que podem estar se saindo melhor que outros.Como acabou de começar, explore mais e veja o que mais consegue descobrir.

Saiba mais: Explorar suas opções

Para alterar rapidamente o tipo de gráfico, selecione o menu suspenso no cartão **Marcas**.

Por exemplo, em um gráfico de área, é possível selecionar **Área**.

![Tipos de gráficos listados no menu Marcas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag2.png)

O Tableau é compatível com muitos diferentes tipos de gráficos, conhecidos como tipos de marcas.Para obter mais informações, consulte **Mais sobre tipos de marca** na [Biblioteca de aprendizagem](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm).

**Observação:** Antes de prosseguir com o tutorial, verifique se o tipo de gráfico está definido como **Automático**.

Verifique seu trabalho! Assista "Criar uma exibição" em ação

_Clique na imagem para reproduzi-la._  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Refinar sua exibição

Para obter mais informações sobre quais produtos lideram as vendas gerais, tente adicionar mais dados.Comece adicionando as categorias de produto para ver os totais de vendas de uma forma diferente.

1. No painel Dados, arraste **Categoria** para a divisória **Colunas** e coloque à direita de YEAR(Order Date).Talvez seja necessário expandir a hierarquia de produto para ver o campo Categoria.

Sua exibição é atualizada para um gráfico de barra.Ao adicionar uma segunda dimensão discreta à exibição, você poderá categorizar seus dados em blocos discretos em vez de observar seus dados de forma contínua ao longo do tempo.Isso cria um gráfico de barras e mostra suas vendas gerais de cada categoria de produto por ano.

![Um gráfico de barras que tem Year(Data do Pedido) e Categoria na divisória Colunas e Sum(Vendas) na divisória Linhas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag4.png)

Saiba mais: Mude sua perspectiva

Para exibir o gráfico de barras horizontalmente em vez de verticalmente, clique em **Trocar linhas e colunas** na barra de ferramentas.

**Observação:** desfaça essa ação antes de continuar com o tutorial de Introdução.

![Um gráfico de barras que destaca o ícone Trocar linhas e colunas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag7.png)

Saiba mais: Mostre-me os números

É possível exibir ou adicionar informações de ponto de dados à sua exibição.Neste exemplo, essas informações mostram os totais exatos de vendas por categoria.

Para exibir as informações sobre cada ponto de dados (ou seja, marca) em sua exibição, focalize uma das barras para revelar uma dica de ferramenta.A dica de ferramenta exibe o total de vendas da categoria.Aqui está a dica de ferramenta para a categoria Materiais de escritório de 2025:

![Uma dica que mostra as Vendas de Materiais de escritório em 2021](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag5.png)

Para adicionar informações de ponto de dados como rótulos à sua exibição, clique em **Mostrar rótulos de marca** na barra de ferramentas.Abaixo, mostramos o total de vendas de cada categoria e ano.

**Observação:** desfaça essa ação antes de continuar com o tutorial de Introdução.

![Um gráfico de barras que destaca o ícone Mostrar rótulos de marca](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag6.png)

Sua exibição está fazendo um excelente trabalho em mostrar as vendas por categoria: mobília, suprimentos de escritório e tecnologia.Uma informação interessante é descoberta!

Nesta exibição, você pode ver que as vendas de mobiliário estão crescendo mais rápido do que as vendas de materiais de escritório, embora estes tenham tido um ótimo ano em 2025.Talvez você possa recomendar que a sua empresa concentre os esforços de vendas no mobiliário, em vez dos materiais de escritório?A sua empresa vende muitos produtos diferentes nessas categorias, então você precisará de mais informações antes que possa fazer uma recomendação.

Para ajudar a responder a essa pergunta, você decide procurar os produtos por subcategoria para ver quais itens são os mais vendidos.Por exemplo, para a categoria Mobiliário, você deseja ver detalhes sobre estantes, cadeiras, móveis e mesas.Analisar esses dados pode ajudá-lo a obter informações sobre as vendas e, mais tarde, a rentabilidade geral, então adicione subcategorias no gráfico de barras.

1. Clique duas vezes ou arraste **Subcategoria** para a divisória **Colunas**.

**Observação:** É possível arrastar e soltar ou clicar duas vezes em um campo para adicioná-lo à sua exibição, mas tenha cuidado.O Tableau cria suposições sobre onde adicionar os dados, e eles podem não ser colocados onde você espera.Você sempre pode clicar em Desfazer para remover o campo ou arrastá-lo para fora da área na qual o Tableau o colocou para começar de novo.

Subcategoria é outro campo discreto.Ele cria outro cabeçalho na parte inferior da exibição e mostra uma barra para cada subcategoria (68 marcas) dividida por categoria e ano.

![Um gráfico de barras que mostra a Data do pedido, Categoria e Subcategoria na divisória Colunas e Sum(Vendas) na divisória Linhas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag9.png)

Agora você está chegando em algum lugar, mas são muitos dados para examinar visualmente.Na próxima seção, você aprenderá como adicionar cores, filtros e mais para se concentrar em resultados específicos.

Saiba mais: Use uma exibição diferente para comparar vendas de produtos

Se desejar ver como seus produtos contribuem para as vendas gerais por categoria, o Tableau fornece outra opção.

Se você arrastar **Subcategoria** até **Cor** no cartão Marcas, criará um gráfico de barras empilhado com marcas adicionais para cada subcategoria identificada por uma cor exclusiva.O Tableau exibe automaticamente um cartão de legenda à direita para os valores de Subcategoria.

**Observação:** desfaça essa ação antes de continuar com o tutorial de Introdução.

![Um gráfico de barras que mostra a Data do pedido e Categoria na divisória Colunas, Sum(Vendas) na divisória Linhas e Subcategoria na Cor no cartão Marcas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Drag8.png)

Isso mostra rapidamente a quantidade de vendas com que cada produto contribui para o total geral de cada categoria e ano e, imediatamente, mostra os colaboradores rapidamente.

Subcategorias são exibidas como barras empilhadas na ordem em que são listadas na legenda e não de acordo com o eixo Vendas.

Por exemplo, a exibição acima mostra as Estantes no topo de cada barra de Mobiliário porque as Estantes estão listadas acima de Cadeiras, Mobiliário e Mesas na legenda.As subcategorias são exibidas na legenda para que você possa movê-las e examinar seus dados da maneira que faça sentido para você.

Dependendo do tipo de análise que deseja fazer, o gráfico de barras empilhadas pode ou não ser o gráfico indicado para você.

Verifique seu trabalho! Assista "Refinar sua exibição" em ação

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Resumo das etapas

Esta etapa se resumia a conhecer seus dados e começar a fazer perguntas sobre seus dados para obter informações.Você aprendeu como:

- Criar um gráfico em uma exibição que funcione para você.
- Adicionar campos para obter o nível certo de detalhes em sua exibição.

Agora você está pronto para começar a se concentrar em seus resultados para identificar áreas mais específicas de preocupação.Na próxima seção, você saberá como usar os filtros e cores para ajudá-lo a explorar visualmente os dados.

Continue para [Etapa 3: Concentrar-se em seus resultados](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-focus.htm).