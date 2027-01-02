---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f655529f0765a8dde2f1d7633b5dcfb5b27be67f8b88e50536bd859634b827b
title: Criar compartimentos de uma medida contínua
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0207848785d46506c6c594771942f7c80a6befc4a3a1fbadac2bfba47ae72fe9
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar compartimentos de uma medida contínua

Às vezes, é útil converter uma medida contínua (ou dimensão numérica) em compartimentos.

Qualquer campo discreto no Tableau pode ser considerado um conjunto de compartimentos. Por exemplo, suponha que você crie uma exibição com Lucro em Linhas e Estado em Colunas. Você poderia considerar o campo Estado como um conjunto de compartimentos — cada valor de lucro é classificado em um compartimento correspondente ao estado do qual o valor foi gravado. Mas se deseja ver os valores de Lucro em compartimentos, sem fazer referência a uma dimensão, crie um compartimento numérico e faça com que cada compartimento corresponda a uma faixa de valores.

**Observação:** só é possível compartimentar dados para fontes de dados relacionais, e campos em compartimento não podem ser usados em cálculos. Contudo, é possível criar um campo calculado que replicará um compartimento de um tamanho específico. Por exemplo: `(FLOOR([Sales]/1000)*1000)` criará compartimentos com tamanho de 1000 que podem ser usados com fontes de dados de cubo e campos calculados.

Ao criar compartimentos para uma medida, você cria uma nova dimensão. Isso é porque você está criando um campo com um conjunto limitado e discreto de valores possíveis fora de um campo com uma faixa de valores ilimitada e contínua. No entanto, depois que a dimensão for criada, você poderá convertê-la em uma dimensão contínua. Isso poderá ser útil, por exemplo, se você quiser criar um histograma. Consulte [Criar um histograma com base em um compartimento](#CreateHisto).

**Criar uma dimensão em compartimento:**

1. No painel Dados, clique com o botão direito (clique pressionando a tecla control, no Mac) em uma medida e selecione Criar \> Compartimentos.
    
    ![Um menu suspenso com opções para criar um novo campo calculado, grupo ou compartimento com compartimento selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/calc_bins5.png)
2. Na caixa de diálogo Criar compartimentos, aceite o Novo nome de campo sugerido ou especifique um nome diferente para o novo campo.
    
    ![Um gráfico que descreve a caixa de diálogo Criar compartimentos.](/tableau/current/pt-br/public/desktop/pt-br/Img/calc_bins3.png)
    
    Na Web, a caixa de diálogo é chamada Editar compartimentos e tem uma pequena diferença na aparência, mas as opções são as mesmas.
3. Insira um valor no campo Tamanho dos compartimentos ou faça com que o Tableau calcule o valor para você.
    - Se o Tableau puder realizar um cálculo de otimização com rapidez suficiente, o valor visualizado inicialmente em Tamanho dos compartimentos é a estimativa do Tableau para o tamanho ideal de compartimento.
    - Se o Tableau não puder realizar o cálculo de otimização rapidamente, o padrão do campo Tamanho dos compartimentos é 10. Nesse caso, você pode clicar em Sugerir tamanho do compartimento para fazer com que o Tableau realize o cálculo de otimização. A fórmula que o Tableau usa para calcular um tamanho ideal do compartimento é `Number of Bins = 3 + log2(n) * log(n)`.
        
        Na fórmula, _n_ é o número de linhas distintas na tabela. O tamanho de cada compartimento é determinado pela divisão da diferença entre o menor e o maior valor pelo número de compartimentos.

Os quatro campos somente para leitura na parte inferior da caixa de diálogo Criar compartimentos mostra os dados que o Tableau usa para sugerir um tamanho de compartimento. Você também pode considerar esses valores, se desejar definir manualmente um tamanho de compartimento. Os valores são:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O valor mínimo do campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O valor máximo do campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A diferença entre os valores máximo e mínimo do campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">O número de valores (linhas) distintos nos dados.</td></tr></tbody></table>

Após você clicar em OK para ignorar a caixa de diálogo Criar compartimentos, um novo campo em compartimento é exibido no painel Dados.

Quando você adiciona uma dimensão em compartimento à exibição, cada compartimento atua como um contêiner de mesmo tamanho que resume os dados de um intervalo específico de valores. Cabeçalhos de coluna ou linha são criados, onde cada rótulo de compartimento designa o limite inferior do intervalo de números que é atribuído ao compartimento. Observe que o limite inferior é inclusivo.

## Criar um histograma com base em um compartimento

Se você criar uma dimensão em compartimento, poderá usá-la como ponto de partida para criar um histograma. Utilizando a dimensão Sales (compartimento) criada de acordo com as instruções acima, siga estas etapas para criar um histograma.

**Observação**: Para criar o histograma de forma mais rápida, use Mostre-me. Consulte [Criar um histograma](https://help.tableau.com/current/public/desktop/pt-br/buildexamples_histogram.htm) na seção de Exercícios faça você mesmo para obter informações sobre a criação de um histograma usando Mostre-me.

1. Clique na dimensão Sales (compartimento) no painel Dados e escolha Converter em contínua.
2. Arraste a dimensão Sales (compartimento) do painel Dados e solte-a na divisória Cor.
3. Arraste o campo Vendas original do painel Dados e solte-o na divisória Linhas.
4. Clique em SUM(Sales) em Linhas e altere a agregação de Sum para Count.

O resultado é um histograma:

![Um gráfico que exibe a correlação entre vendas e contagem de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/calc_bins7.png)