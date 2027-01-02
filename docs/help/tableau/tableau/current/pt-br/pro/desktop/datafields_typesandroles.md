---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7ba8554255082206814a4745050dd6d64898db0d511707c3d34b293ffb81242
title: Dimensões e medidas, azul e verde
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e8bec729965f34e7c32f44e8e0f9da958d04d6202648dce0b685c32429a892e
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Pular para o conteúdo principal](#main-content)

# Dimensões e medidas, azul e verde

O Tableau identifica cada campo como uma dimensão ou medida no painel Dados, dependendo do tipo de dados que o campo contém.Você usa esses campos para criar sua análise.

Para recursos e vídeos relacionados, consulte [Dimensão e medidas versus variáveis contínuas e discretas](https://www.tableau.com/pt-br/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089).

## Sobres funções e tipos de campo de dados

Os campos de dados são feitos de colunas na sua fonte de dados.Cada campo recebe automaticamente um tipo de dados, como número inteiro, cadeia de caracteres ou data, e uma função: uma dimensão discreta ou medida contínua (ou menos comumente, uma dimensão contínua ou medida discreta).

- _Dimensões_ agrupar ou segmentar os dados.Dimensões normalmente contêm valores qualitativos (como nomes, datas ou dados geográficos).Você pode usar as dimensões para categorizar seus data.As dimensões afetam o nível de detalhe na exibição.
- _Medidas_ são agregados.Medições normalmente contêm valores numéricos e quantitativos que podem ser medidos.Quando você arrasta uma medida para a exibição, o Tableau aplica uma agregação no campo.
    - Para saber mais sobre agregação, consulte [Lista de Agregações predefinidas no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm#AggFuncs) e [Funções de agregação no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_aggregate_create.htm).

### Campos azuis versus verdes

O Tableau representa os dados de forma diferente na exibição, dependendo se o campo é discreto ou contínuo._Contínuo_ e _discreto_ são termos matemáticos.

- _Contínuo_ significa “formar um todo ininterrupto, sem interrupção”.Esses campos são coloridos em verde.Quando um campo contínuo é colocado na divisória Linhas ou Colunas, um eixo é criado na visualização.
- _Discreto_ significa “individualmente separado ou distinto”.Esses campos são coloridos em azul.Quando um campo discreto é colocado na divisória Linhas ou Colunas, um cabeçalho é criado na visualização.

### Possíveis tipos de campos no Tableau

Esta tabela mostra exemplos da aparência dos quatro tipos diferentes de campos na exibição.Para saber mais sobre a diferença entre esses tipos de campo, assiste ao vídeo de treinamento [Dimensões e medidas versus discretas e contínuas](https://www.tableau.com/pt-br/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (3 minutos).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Dimensões discretas</td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/discrete_dim.png" alt="Um botão azul com o rótulo &quot;Nome do produto&quot;"></td></tr><tr><td>Dimensões contínuas*</td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/continuous_dim.png" alt="Uma pílula verde de dimensão contínua."></td></tr><tr><td>Medidas discretas</td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/discrete_meas.png" alt="Um botão azul denominado “SUM(Profit)”"></td></tr><tr><td>Medidas contínuas</td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/continuous_meas.png" alt="Um comprimido verde de medida contínua."></td></tr></tbody></table>

\*Dimensões com um tipo de dados de cadeia de caracteres ou booleano não podem ser contínuas.Datas são a dimensão contínua mais comum.

### Reconhecer uma medida

Uma indicação visual de que um campo é uma medida é que a instância do campo na visualização (a "pill") é agregada com uma função.A agregação é indicada antes do nome do campo, como `AVG([Age])`.

Mas há exceções:

- As datas geralmente têm indicadores de granularidade, como “semana” em `WEEK([Order Date])` mesmo quando são dimensões.
- Às vezes, as dimensões podem ser agregadas com agregações específicas, como CNT ou ATTR, o que efetivamente as transforma em medidas.
- Cálculos de tabela são medidas.Eles mostram um ícone delta e podem ou não ter uma agregação: ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/field_tablecalc.png "Um indicador de campo verde com um ícone de triângulo")
- Se toda a exibição for desagregada, então, por definição, todos os campos serão dimensões.Para obter detalhes, consulte [Como desagregar dados](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm#DisAggData).
- Se você estiver usando uma fonte de dados multidimensional, os campos serão agregados na fonte de dados e a agregação não é exibida no gráfico.
    - Com uma fonte de dados de cubo (multidimensional), as opções para alterar as funções de dados são limitadas.No Tableau Desktop, os cubos são compatíveis apenas com o Windows.Você pode alterar algumas medidas de contínuas para discretas mas, em geral, não é possível alterar as funções de dados dos campos nas fontes de dados cubo.Para obter detalhes relacionados, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).

> [!TIP]
> 
> **Dica**: é possível definir a agregação padrão e outras propriedades e configurações dos campos.Para obter detalhes sobre a personalização dos campos no painel Dados [Organizar e personalizar campos do painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm), [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm) e [Trabalhar com campos de dados no painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_understanddatawindow.htm).

## Exemplos de campos contínuos e discretos usados em uma exibição

Para obter detalhes sobre como converter campos entre contínuos e discretos, consulte [Converter campos entre discretos e contínuos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_convertdisctocont.htm).

No exemplo à esquerda, por ser **Contínuo**, o campo´Quantidade cria um eixo horizontal na parte inferior da exibição.O campo verde e o eixo ajudam você a ver que é um campo contínuo.

No exemplo à direita, o campo **Quantidade** foi definido como Discreto.Isso cria cabeçalhos horizontais em vez de eixos.O campo azul e os cabeçalhos horizontais ajudam você a ver que é discreto.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Campo de quantidade <b>Contínuo</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Campo de quantidade <b>Discreto</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/cont_disct_1.png" alt="Um gráfico de linhas exibe vendas x quantidade."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/cont_disct_2.png" alt="Um gráfico de barras com as vendas por volume."></td></tr></tbody></table>

Em ambos exemplos, o campo **Vendas** é definido como **Contínuo**.Isso cria um eixo vertical porque foi adicionado à divisória Linhas.Se estivesse na divisória Colunas, o eixo seria horizontal.A agregação SUM indica que é uma medida.

A ausência de uma função de agregação no nome de campo **Quantidade** indica que é uma dimensão.

## Campos de dimensão na exibição

Frequentemente, os campos da área Dimensão serão discretos quando adicionados a uma exibição, com um plano de fundo azul.As dimensões de Data podem ser discretas ou contínuas e todas as medidas podem ser discretas ou contínuas.

Quando você arrasta um campo de dimensão discreta até Linhas ou Colunas, o Tableau cria cabeçalhos de coluna ou de linha.

![Dimensão de categoria com cabeçalhos de coluna para Móveis, Material de escritório e Tecnologia](/tableau/current/pt-br/pro/desktop/pt-br/Img/dim_meas1.png)

Após arrastar uma dimensão para Linhas ou Colunas, você pode alterar o campo para uma medida.Clique no campo e escolha Medida, depois selecione uma agregação.Agora a visualização contém um eixo contínuo em vez de cabeçalhos de colunas ou linhas, e o campo é verde:

![Um gráfico de barras horizontais exibindo o eixo contínuo para uma contagem de três categorias](/tableau/current/pt-br/pro/desktop/pt-br/Img/dim_meas2.png)

As dimensões de data podem ser discretas ou contínuas.As dimensões contendo cadeias de caracteres ou valores booleanos não podem ser contínuas.

O Tableau não agrega dimensões.Para ver uma discussão sobre os diferentes tipos de agregação que o Tableau pode realizar, consulte [Lista de Agregações predefinidas no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm#AggFuncs).

Nas consultas do Tableau, as dimensões na exibição aparecem como cláusulas "Agrupar por" do SQL.

## Como as dimensões afetam o nível de detalhe na exibição

O nível de detalhe em uma exibição refere-se ao nível de granularidade dos dados, de acordo com a dimensão e os dados de medição na exibição.

Conforme você adiciona dimensões a Linhas ou Colunas, o número de marcas na exibição pode aumentar.

Para entender porque adicionar dimensões aumenta o número de marcas na exibição, faça o seguinte:

1. Arraste Segmento para Colunas.
    
    A barra de status na parte inferior da janela do Tableau mostra que agora há três marcas na exibição:
    
    ![A guia de fonte de dados mostrando 3 marcas e uma tabela de 1 linha por 3 colunas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/add_dims1.png)
    
    Essas marcas contêm texto de exemplo, `Abc`, pois você está apenas criando a estrutura da exibição nesse ponto.
2. Arraste Região para Colunas.
    
    Agora há 12 marcas.Três valores em Segmento multiplicados por quatro valores em Região é igual a 12.
3. Arraste \[Data do envio\] para Linhas.
    
    O total é agora de 57 marcos (três segmentos por quatro regiões em cinco anos é 60, mas três combinações possíveis não têm dados).
    
    Poderíamos continuar adicionando dimensões a Linhas e Colunas para observar o número total de marcas continuar a aumentar.Codificar uma dimensão por uma propriedade no cartão Marcas (como Cor ou Tamanho) aumenta o número de marcas sem adicionar cabeçalhos.Este uso de dimensões para determinar a divisão das marcas é conhecido como definir o _nível de detalhe_.
    
    Adicionar uma dimensão a qualquer um dos seguintes locais no Tableau afeta o nível de detalhes:
    
    ![Divisórias e seções de visualização relacionadas a expressões LOD são destacadas em um painel vazio do Tableau.As áreas destacadas são páginas, colunas, linhas, área de planilha e as seguintes marcas no cartão de marcas: cor, tamanho, rótulo, detalhe e caminho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/calculations_lod_shelves.png)
4. A exibição agora contém 57 instâncias separadas de `Abc`. Essa é apenas a estrutura da exibição, sem conteúdo.Arraste Vendas para Texto para ver os valores.A exibição agora pode ser considerada concluída:
    
    ![Uma planilha do Tableau com uma tabela de texto da soma de vendas por segmento e região ano a ano.](/tableau/current/pt-br/pro/desktop/pt-br/Img/add_dims2.png)

### Observações

- Às vezes, adicionar medidas a uma exibição pode aumentar o número de marcas nela.Por exemplo, com Vendas em Linhas, o número de marcas é 57.Mas se Lucro também for colocado em Linhas, o número de marcas aumenta para 114.Mas isso não é a mesma coisa que alterar o nível de detalhes da exibição.
- O número de marcas na exibição nem sempre é igual à multiplicação do número de membros de cada dimensão.Há diversas razões pelas quais o número de marcas pode ser menorPara forçar a exibição de uma marca em todas as combinações possíveis, você pode Mostrar valores ausentes.Para obter mais informações sobre como mostrar os valores ausentes, consulte [Mostrar ou ocultar valores ausentes ou linhas e colunas vazias](https://help.tableau.com/current/pro/desktop/pt-br/missing_values.htm).
    
    ![Menu de contexto para um eixo com opções para manter apenas, excluir, ocultar, detalhar, formatar, girar rótulo, mostrar cabeçalho e mostrar valores ausentes.](/tableau/current/pt-br/pro/desktop/pt-br/Img/add_dims3.png)

## Campos de medição na exibição

Quando uma medida é arrastada para uma exibição, o Tableau agrega seus valores como padrão.O tipo de agregação varia dependendo do tipo de exibição.Sempre verifique a agregação e altere-a se necessário.Para obter detalhes, consulte "Alterar a agregação padrão" em [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm).Para obter mais detalhes sobre a agregação, consulte [Agregação de dados no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm) no Tableau.

Quando arrasta um campo contínuo do painel Dados até Linhas ou Colunas, o Tableau cria um eixo contínuo para o campo.

![Um gráfico de barras horizontais exibindo vendas pelas categorias de Móveis, Material de Escritório e Tecnologia](/tableau/current/pt-br/pro/desktop/pt-br/Img/dim_meas3.png)

Se você clicar no campo e alterá-lo para Discreto, os valores se tornam cabeçalhos de coluna.

![Tabela de dados de vendas discretas por categoria](/tableau/current/pt-br/pro/desktop/pt-br/Img/dim_meas4.png)

O Tableau continua a agregar valores para o campo.Mesmo que o campo agora seja discreto, ele ainda é uma medida, e o Tableau agrega medidas como padrão.

Quando o Tableau classificar incorretamente um campo como uma dimensão ou medida, é possível convertê-lo e alterar a sua função.Se uma medida não deve ser agregada (como IDs numéricos), converta o campo em uma dimensão.

Para obter detalhes relacionados, consulte [Converter uma medida em uma dimensão](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_convertdimtomeas.htm).

Para obter detalhes sobre como converter campos entre contínuos e discretos, consulte [Converter campos entre discretos e contínuos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_convertdisctocont.htm).

## Como os campos contínuos e discretos alteram a exibição

_Contínuo_ e _discreto_ são termos matemáticos.Contínuo significa "formar um inteiro completo, sem interrupções"; discreto significa "separados individualmente e distintos."

Campos podem ser contínuos ou discretos.Quando arrasta um campo verde para o painel Colunas ou Linhas, os valores são contínuos e o Tableau cria um eixo.Quando arrasta um campo azul para o painel Colunas ou Linhas, os valores são discretos e o Tableau cria cabeçalhos para as colunas ou linhas.

### Campos contínuos produzem eixos

Se um campo tiver valores que são números que podem ser somados, dos quais pode se fazer a média ou possam ser agregados de qualquer outra forma, ele é adicionado como um campo de medida no painel Dados quando você se conecta pela primeira vez a uma fonte de dados.O Tableau supõe que os valores são contínuos.

O Tableau mostra um eixo quando um campo contínuo é arrastado para Linhas ou Colunas.Um eixo é uma linha de medida que mostra valores entre o mínimo e o máximo.Réguas e termômetros analógicos são exemplos de objetos físicos que possuem um eixo nesse sentido.

Ainda que haja rótulos de valor em um eixo contínuo (0, 0,5, ...3,0 na imagem a seguir), as marcas de dados não precisam se alinhar a essas marcas de verificação.Por exemplo, nesta imagem, a barra azul se estende a um valor de 6,940 no eixo horizontal, não 7,0 exatamente.

![Um gráfico de barras representando as classificações médias do IMDb](/tableau/current/pt-br/pro/desktop/pt-br/Img/dim_meas5.png)

O número de valores em potencial para campos contínuos é impossível de prever.Por exemplo, se você tem um campo chamado Classificações e os valores iniciais são 1, 3, 3,5, 3,6 e 4, são cinco valores distintos.Mas se você trouxer Avaliações para Linhas, o valor agregado será um sexto valor (3,02) que não existia até você adicionar o campo à visualização.E se você aplicou um filtro que eliminou dois dos valores iniciais, a média muda para um valor diferente.E se você alterar a agregação, ...Você consegue entender.O número de valores em potencial é, se não infinito, então gigante.

O fato que um campo contém números não indica automaticamente que esses valores são contínuos.Códigos postais são o exemplo clássico: ainda que eles sejam frequentemente compostos totalmente por números, na verdade eles são valores de cadeia de caracteres que não devem ser somados ou cuja média não deve ser feita.Se o Tableau atribuir tal campo como medida ao painel Dados, arrastá-lo para uma área de dimensões de forma a alterá-lo para uma dimensâo.

### Campos discretos criam cabeçalhos

Se um campo contiver valores que não sejam números, ele será identificado como uma dimensão no painel Dados.O Tableau trata os valores como discretos.

O Tableau cria cabeçalhos quando um campo discreto é arrastado para Colunas ou Linhas.Os valores individuais de um campo discreto se tornam cabeçalhos de linha ou coluna.

### Campos discretos versus contínuos nos filtros

- Ao soltar um campo de dimensão discreto na divisória Filtros, o Tableau o solicita a escolher quais membros do campo discreto devem ser incluídos na exibição.
    
    ![A guia Geral na caixa de diálogo Configurações do filtro.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cont_disct4.png)
- Quando você solta um campo de Data em Filtros, o resultado pode ser um filtro discreto ou contínuo.Para obter mais informações, consulte [Filtrar datas](https://help.tableau.com/current/pro/desktop/pt-br/filtering.htm#FilterDates).
- Ao inserir uma medida contínua em Filtros, o Tableau primeiro solicita que você escolha uma agregação para o filtro.
- Quando uma dimensão contínua é solta em Filtros (que não seja uma Data), o Tableau solicita que você especifique como o intervalo contínuo de valores deverá ser filtrado.

Para saber mais sobre a filtragem de vários tipos de campos, consulte [Arrastar campos de dimensões, medidas e datas para a divisória Filtros](https://help.tableau.com/current/pro/desktop/pt-br/filtering.htm#Drag).

### Campos discretos versus contínuos nas cores

Quando você solta um campo discreto em Cor no cartão Marcas, o Tableau usa uma paleta categórica e atribui uma cor a cada valor do campo.

Quando você arrasta um campo contínuo para Cor, o Tableau usa uma legenda quantitativa com um intervalo contínuo de cores.

Para obter mais informações sobre as paletas de cores, consulte [Paletas de cores e efeitos](https://help.tableau.com/current/pro/desktop/pt-br/viewparts_marks_markproperties_color.htm).