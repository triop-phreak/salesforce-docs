---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1cfac588922a4e30a86de3513205856536ead8d790c0d256ab451f18378d404
title: Tipos de cálculos de tabela
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28a4f7c3a9a45c03073bb1711b0ff265a3a05b7e99cecce328929b4a655c0049
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Tipos de cálculos de tabela

Este artigo descreve os tipos de cálculos de tabela disponíveis no Tableau e quando usá-los. Ele usa exemplos simples para demonstrar como cada cálculo transforma os dados em uma tabela. Para obter mais informações sobre como criar e configurar cálculos de tabela, consulte [Criar um cálculo de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm#Create).

## Cálculo de Diferença de

Um cálculo de tabela Diferença de calcula a diferença entre o valor atual e outro valor na tabela, para cada marca na visualização.

Com um cálculo de Diferença de, Diferença percentual de ou Percentual de, sempre há dois valores a considerar: o valor atual e o valor com base no qual a diferença deve ser calculada. Na maioria dos casos, você deseja calcular a diferença entre o valor atual e o valor anterior. No entanto, em alguns casos, talvez você queira algo diferente.

Para especificar de qual valor a diferença deve ser calculada:

1. Clique com o botão direito do mouse em uma medida e selecione Adicionar cálculo de tabela.
2. Na caixa de diálogo Cálculo de tabela, para **Relativo a**, selecione uma destas opções:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula a diferença entre o valor atual e o valor <i>anterior</i> na partição. Esse é o valor padrão.</td></tr><tr><td>Próximo</td><td>Calcula a diferença entre o valor atual e o <i>próximo</i> valor na partição.</td></tr><tr><td>Primeiro</td><td>Calcula a diferença entre o valor atual e o <i>primeiro</i> valor na partição.</td></tr><tr><td>Último</td><td>Calcula a diferença entre o valor atual e o <i>último</i> valor na partição.</td></tr></tbody></table>

  

### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo de tabela de “Diferença de” para calcular como as vendas flutuam (como elas aumentam e diminuem) entre os anos, para cada mês.

![Uma tabela que mostra as vendas por trimestre e mês. Uma linha é selecionada e a janela Cálculo da tabela mostra opções para editar o tipo de cálculo e as especificações de computação.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_type2.png)

Você pode ver que, em janeiro, houve uma diferença de US$ 3.944 entre as vendas de 2022 e 2023.

> [!TIP]
> 
> **Dica:** ao calcular o crescimento anual, como o primeiro ano não tem um ano anterior com o qual ser comparado, a coluna é deixada em branco. Oculte a coluna que não deseja mostrar para manter o cálculo intacto. Para obter detalhes, consulte [Ocultar linhas e colunas](https://help.tableau.com/current/public/desktop/pt-br/buildmanual_shelves.htm#HideRowCol).  
>   
> Por quê? Se você filtrou o primeiro ano para removê-lo da visualização, ele será removido do cálculo. Então, o segundo ano não tem um ano anterior para comparar e é deixado em branco. Em vez de filtrar, ocultar a coluna mantém o cálculo intacto.

## Cálculo móvel

Para cada marca na exibição, um Cálculo móvel (ou _contínuo_) de tabela determina o valor de uma marca na exibição ao executar uma agregação em um número especificado de valores parecidos com o valor atual.

Um cálculo de movimentação costuma ser usado para atenuar flutuações de curto prazo nos seus dados para que você veja tendências de longo prazo. Por exemplo, os dados de segurança passam por tantas flutuações todos os dias que é difícil ver as tendências mais amplas com todos os seus altos e baixos. Você pode usar um cálculo de movimentação para definir um intervalo de valores a serem resumidos, usando uma agregação da sua escolha.

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo móvel para descobrir quais são as tendências de vendas no decorrer do tempo. Para fazer isso, é possível transformar cada total mensal para que seja a média do total mensal e dos dois meses anteriores no decorrer do tempo.

![Uma tabela de texto e o menu de opções de cálculo de tabela mostrando o cálculo usando a tabela (para baixo e depois na horizontal)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_moving4.png)

É possível visualizar a média de vendas no decorrer do tempo. Por exemplo, o valor listado para dezembro de 2024 é a média de vendas de outubro, novembro e dezembro de 2024. O valor listado para janeiro de 2025 é a média de vendas para novembro e dezembro de 2025 e janeiro de 2025.

### Adicionar cálculo secundário

Com os cálculos de tabela Total operacional e Cálculo móvel, você tem a opção de transformar valores duas vezes para obter o resultado desejado, ou seja, adicionar um cálculo de tabela secundário sobre o cálculo de tabela primário. Por exemplo, você poderia adicionar um cálculo de tabela inicial para calcular o total operacional de vendas por mês a cada ano e depois um cálculo secundário para calcular a diferença percentual ano a ano para cada mês, de um ano para outro.

Por exemplo, para mostrar como criar um cálculo secundário, consulte [Cálculo do total acumulado](#Running).

## Cálculo de Diferença de percentual de

Um cálculo de tabela Diferença de percentual de calcula a diferença entre o valor atual e outro valor como um percentual para cada marca na visualização.

Com um cálculo de Diferença de, Diferença percentual de ou Percentual de, sempre há dois valores a considerar: o valor atual e o valor com base no qual a diferença deve ser calculada. Na maioria dos casos, você deseja calcular a diferença entre o valor atual e o valor anterior. No entanto, em alguns casos, talvez você queira algo diferente.

Para especificar de qual valor a diferença deve ser calculada:

1. Clique com o botão direito do mouse em uma medida e selecione Adicionar cálculo de tabela.
2. Na caixa de diálogo Cálculo de tabela, para **Relativo a**, selecione uma destas opções:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula a diferença entre o valor atual e o valor <i>anterior</i> na partição. Esse é o valor padrão.</td></tr><tr><td>Próximo</td><td>Calcula a diferença entre o valor atual e o <i>próximo</i> valor na partição.</td></tr><tr><td>Primeiro</td><td>Calcula a diferença entre o valor atual e o <i>primeiro</i> valor na partição.</td></tr><tr><td>Último</td><td>Calcula a diferença entre o valor atual e o <i>último</i> valor na partição.</td></tr></tbody></table>

  
  

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo de tabela de “Diferença de percentual” para calcular como as vendas flutuam (como elas aumentam e diminuem) entre os anos, para cada mês. Os valores são calculados como porcentagens.

![Uma tabela de texto com uma coluna destacada e o menu de opções de cálculo de tabela mostrando o cálculo usando a tabela (abaixo)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_pctdifffrom1.png)

Em 2022, entre janeiro e fevereiro, houve uma diferença de -69% nas vendas, mas, entre fevereiro e março, houve um aumento de 1.160%.

## Cálculo de Percentual de

Um cálculo de Percentual de calcula um valor como um percentual de algum outro valor. Em geral, como um percentual do valor anterior na tabela, para cada marca na visualização.

Com um cálculo de Diferença de, Diferença percentual de ou Percentual de, sempre há dois valores a considerar: o valor atual e o valor com base no qual a diferença deve ser calculada. Na maioria dos casos, você deseja calcular a diferença entre o valor atual e o valor anterior. No entanto, em alguns casos, talvez você queira algo diferente.

Para especificar de qual valor a diferença deve ser calculada:

1. Clique com o botão direito do mouse em uma medida e selecione Adicionar cálculo de tabela.
2. Na caixa de diálogo Cálculo de tabela, para **Relativo a**, selecione uma destas opções:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Anterior</td><td>Calcula a diferença entre o valor atual e o valor <i>anterior</i> na partição. Esse é o valor padrão.</td></tr><tr><td>Próximo</td><td>Calcula a diferença entre o valor atual e o <i>próximo</i> valor na partição.</td></tr><tr><td>Primeiro</td><td>Calcula a diferença entre o valor atual e o <i>primeiro</i> valor na partição.</td></tr><tr><td>Último</td><td>Calcula a diferença entre o valor atual e o <i>último</i> valor na partição.</td></tr></tbody></table>

  
  

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo de tabela de “Percentual de” para calcular o percentual de um valor anterior.

![Uma tabela de texto com uma coluna destacada e o menu de opções de cálculo de tabela mostrando o cálculo usando a tabela (abaixo)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_pctfrom1.png)

Em 2022, fevereiro fez 31% das vendas de janeiro. Março fez 1.260% das vendas de fevereiro e assim por diante.

## Cálculo do percentual do total

Para cada marca na exibição, um cálculo de tabela de Percentual do total calcula um valor como uma porcentagem de todos os valores na partição atual.

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo de tabela de “Percentual do total” para calcular o percentual de um valor total. Por exemplo, saiba qual parcela das vendas trimestrais vem de cada mês usando o Painel (abaixo). Em 2022, janeiro representa 19,11% das vendas feitas no 1º trimestre.

![Uma tabela de texto com a intersecção de uma linha e uma coluna destacada e o menu de opções de cálculo da tabela mostrando o cálculo usando o Painel (abaixo)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_pctoftotal1.png)

Use Tabela (abaixo) para calcular o percentual das vendas totais de cada mês em um ano. Por exemplo, observe que em janeiro gera 2,94% das vendas de 2022.

![Uma tabela de texto com uma coluna destacada e o menu de opções de cálculo de tabela mostrando o cálculo usando a tabela (abaixo)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_pctoftotal2.png)

## Cálculo de percentil

Para cada marca na exibição, um cálculo de tabela de Percentil calcula uma classificação de percentil para cada valor em uma partição.

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use um cálculo de tabela de Percentil para classificar as vendas totais para cada mês em um ano, como um percentual, em vez de um número inteiro, como 1 a 12.

![Uma tabela de texto com uma coluna destacada e o menu de opções de cálculo de tabela mostrando o cálculo usando a tabela (abaixo)](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_percentile1.png)

Como em fevereiro teve um pequeno montante de vendas em 2022, se comparado ao total geral, ele é classificado como 0,0% (ou número 1 de 12). Este exemplo é ascendente e, portanto, classificado do menor montante para o maior. As vendas em janeiro foram um pouco maiores e, portanto, classificadas como 9,1% (ou número 2 de 12 meses). Como novembro teve um montante maior de vendas em 2022, ele é classificado como 100% (ou número 12 de 12).

### Decrescente v. Crescente

A ordem Crescente classifica os valores do menor para o maior. A ordem Decrescente classifica os valores do maior pata o menor.

## Cálculo da posição na classificação

Para cada marca na exibição, um cálculo de tabela de Classificação calcula uma classificação para cada valor em uma partição.

#### Exemplo

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Use o cálculo de tabela de Posição na classificação para calcular uma posição na classificação para cada mês em um ano.

![table\_calculations\_rank1.png](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_rank1.png)

Como setembro teve o menor montante de vendas em 2022, ele é classificado como número 1. A classificação é em ordem descendente, o que significa que é ordenada do maior para o menor. Como fevereiro teve o menor montante de vendas em 2022, ele é classificado como número 12.

### Decrescente v. Crescente

A ordem Crescente classifica os valores do menor para o maior. A ordem Decrescente classifica os valores do maior pata o menor. Para um cálculo de tabela Classificação, o valor padrão é Decrescente.

### Tipo de classificação

Um problema nos cálculos Classificação é que pode haver mais de uma marca com o mesmo valor. O que aconteceria, por exemplo, se Mesas na região central e Aparelhos na região sul tivessem vendas de exatos US$ 36.729? O Tableau permite especificar como lidar com esses casos incluindo um campo adicional quando Tipo de cálculo for Classificação.

As opções estão listadas aqui. A sequência de números mostra como cada opção classificaria um conjunto de valores em que dois dos valores são idênticos:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Opção</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultado</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrência (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores idênticos são colocados em uma posição na classificação idêntica. O valor mais alto é classificado como 1 e os dois valores seguintes, que são idênticos, são ambos classificados como 2. O último valor é classificado como 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrência modificada (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores idênticos são colocados em uma posição na classificação idêntica. O valor mais alto é classificado como 1 e os dois valores seguintes, que são idênticos, são ambos classificados como 3. O último valor é classificado como 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Denso (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores idênticos são colocados em uma posição na classificação idêntica. O próximo valor após os valores duplicados é computado mesmo que os valores duplicados sejam de valor único.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exclusivo (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os valores duplicados recebem classificações exclusivas de acordo com a direção na qual a classificação está sendo computada.</td></tr></tbody></table>

## Cálculo do total acumulado

Para cada marca na exibição, um cálculo de tabela de Total operacional agrega os valores cumulativamente em uma partição. Isso pode ser feito com a soma de valores, a média de valores ou a substituição de todos os valores pelo valor real mais baixo ou mais alto.

### Exemplo a ser seguido

Considere esta tabela de texto. Ela mostra as vendas totais por mês durante quatro anos de uma grande cadeia de lojas.

![Uma tabela exibindo números de vendas por mês e trimestre de 2022 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_table_types1.png)

Você quer ver um total operacional de vendas de cada ano, de modo que as vendas de cada mês sejam somadas com todas as vendas do mês anterior.

### Criar a exibição básica

1. Conecte-se à fonte de dados Exemplo - Superloja.
2. Clique e arraste o campo Data do pedido do painel Dados para a divisória Colunas.
    
    O nível de data padrão é YEAR(Order Date).
3. Clique e arraste Data do pedido novamente, dessa vez para a divisória Linhas.
4. Clique no lado direito do campo para abrir o menu de contexto. Em seguida, selecione Trimestre.
    
    ![Um menu de contexto do campo de data que mostra datepart do trimestre discreto](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_base2.png)
    
    Você verá duas opções chamadas Trimestre. Selecione a primeira.
    
    Agora, o nome do campo é QUARTER(Order Date).
    
    **Observação**: se você estiver criando a exibição na Web, o menu será um pouco diferente.
5. Clique e arraste Data do pedido mais uma vez para a divisória Linhas à direita de QUARTER(Order Date).
6. Clique no lado direito do campo para abrir o menu de contexto. Selecione Mês (novamente, escolha a primeira das duas opções chamadas Mês). O nome do campo é MONTH(Order Date).
7. Arraste Vendas do painel Dados e solte em Texto no cartão Marcas.

Agora você tem a exibição básica, que mostra as vendas em um período de quatro anos, por mês, trimestre e ano.

### Adicionar um cálculo de tabela Total acumulado à exibição básica.

1. Clique no campo SUM(Sales) no cartão Marcas e selecione Adicionar cálculo de tabela....
2. Na caixa de diálogo Cálculo de tabela, selecione Total operacional como o Tipo de cálculo.
3. Selecione Tabela (abaixo) na lista Calcular usando.
    
    O destaque na exibição mostra como esse valor Calcular usando define o escopo do cálculo na exibição:
    
    ![Uma tabela de totais de pedidos mensais com a coluna de um ano destacada](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_running1.png)
    
    A comparação dos valores na exibição de texto original com os valores nessa exibição mostra se o resultado está correto. Os valores mensais sobem de forma constante. O valor de dezembro (494.040) é o mesmo que você verá se mostrar totais gerais da coluna (no menu Análise, selecione Totais > Mostrar totais gerais da coluna).
4. Clique no X no canto superior direito da caixa de diálogo Cálculos de tabela para fechá-la.

### O Total operacional pode ser uma agregação diferente

Para um cálculo de tabela de Total operacional, o Tableau pode atualizar valores cumulativamente usando outras agregações que não soma. Selecione uma das opções na lista suspensa abaixo do campo Tipo de cálculo:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Agregação</span></td><td><span class="uicontrol">Significado</span></td></tr><tr><td>Soma</td><td>Cada valor é somado ao valor anterior.</td></tr><tr><td>Média</td><td>Você pode automatizar tarefas de atualização de extração usando o utilitário Extração de Dados do Tableau.</td></tr><tr><td>Mínimo</td><td>Todos os valores são substituídos pelo valor mais baixo na partição original.</td></tr><tr><td>Máximo</td><td>Todos os valores são substituídos pelo valor mais alto na partição original.</td></tr></tbody></table>

### Reiniciar cada opção

A opção Reiniciar a cada está disponível apenas quando você seleciona Dimensões específicas na caixa de diálogo Cálculos de tabela e quando há mais de uma dimensão selecionada no campo logo abaixo das opções Calcular usando, ou seja, quando há mais de uma dimensão definida como um campo de endereçamento.

![a seção “Calcular usando” de uma janela de cálculo de tabela com dimensões específicas selecionadas](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_restartingevery.png)

“Reiniciar a cada” não está disponível quando você define um cálculo de tabela com qualquer outra opção de Calcular usando.

Você pode usar esta configuração para definir uma quebra (ou seja, reinício do cálculo) na exibição, com base em uma determinada dimensão.

#### Reiniciar cada opção pode ser útil nas seguintes situações:

- Com datas ou outras hierarquias, se você reiniciar todo mês, e incluir Ano ou Trimestre, o Tableau saberá particionar automaticamente.
- Com as não hierarquias, Reiniciar a cada afeta a classificação. Se desejar incluir o endereço em Produtos e particionar por Estado, mas quiser classificar os produtos por SUM(Sales) em cada estado, será necessário incluir Estados como um campo de endereçamento em Dimensões específicas, mas então reiniciar todos os estados. Do contrário, classificar por SUM(Sales) se basearia na soma de vendas de cada produto entre todos os estados.

Por exemplo, se considerar o resultado do cálculo Total operacional, poderá ver o efeito de Reiniciar a cada fazendo o seguinte:

1. Clique no campo SUM(Sales) no cartão Marcas e selecione Editar cálculo de tabela.
2. Na caixa de diálogo Cálculo de tabela, selecione Dimensões específicas.
    
    Observe que agora, há duas dimensões marcadas na caixa de listagem de dimensões: Trimestre da data do pedido e Mês da data do pedido. Esses são os campos de endereçamento e, como mais de um campo é usado para endereçamento, a opção Reiniciar a cada está disponível agora.
    
    As opções disponíveis na lista suspensa **Reiniciar todos** são:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Nenhum</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Especifica que o cálculo deve ser executado no nível da maior granularidade. Essa é a opção padrão. Essa opção não altera a visualização.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Trimestre da data do pedido</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Especifica que o cálculo deve ser executado no nível do trimestre.</td></tr></tbody></table>
3. Se você selecionar Trimestre da data do pedido, a exibição será atualizada para mostrar o efeito dessa mudança:
    
    ![Uma tabela de texto com a intersecção de uma linha e uma coluna destacada](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_running2.png)
    
    Agora, o cálculo é reiniciado a cada trimestre. Se você clicar fora da caixa de diálogo Cálculos de tabela (para ignorar o destaque), poderá ver isso mais claramente.
4. Clique no X no canto superior direito da caixa de diálogo Cálculos de tabela para fechá-la.

### Adicionar cálculo secundário

Com os cálculos de tabela Total operacional e Cálculo móvel, você tem a opção de transformar valores duas vezes para obter o resultado desejado, ou seja, adicionar um cálculo de tabela secundário sobre o cálculo de tabela primário. Por exemplo, você poderia adicionar um cálculo de tabela inicial para calcular o total operacional de vendas por mês a cada ano e depois um cálculo secundário para calcular a diferença percentual ano a ano para cada mês, de um ano para outro.

Para fazer isso, primeiro adicione o cálculo de tabela primária, como mostrado anteriormente. Em seguida, continue da seguinte forma:

1. Clique no campo SUM(Sales) no cartão Marcas e selecione Editar cálculo de tabela.
2. Na caixa de diálogo Cálculo de tabela, clique em Adicionar cálculo secundário.
3. No segundo painel, selecione Diferença percentual de como o Tipo de cálculo secundário.
4. Você não precisa alterar a seleção Calcular usando: Tabela (horizontalmente) é a opção certa.
    
    ![Uma janela de cálculo de tabela que permite personalizar cálculos.](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_running3.png)
5. Clique no X no canto superior direito para ignorar a caixa de diálogo Cálculo de tabela.
    
    Agora, sua exibição mostra aquilo de que você precisava: uma diferença percentual ano a anos de um total operacional:
    
    ![Uma tabela exibindo quantidades de pedidos por mês e ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/table_calculations_running4.png)
    
    ## Consulte também
    
    [Criar um cálculo de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm#Create)
    
    [Noções básicas: endereçamento e particionamento](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm#Basics)