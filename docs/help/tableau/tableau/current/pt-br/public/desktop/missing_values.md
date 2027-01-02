---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc7c1a22af0b3e32f085fa3024085ae1e55be24cc280397dece30dd12c5a6cb2
title: Mostrar ou ocultar valores ausentes ou linhas e colunas vazias
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2224faf28f291a3d065c6db1d18cbbbaf9efd61454f63c891ca2abb6985afc81
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Mostrar ou ocultar valores ausentes ou linhas e colunas vazias

Quando você trabalha com datas ou compartimentos numéricos, o Tableau mostra apenas os valores que são representados em seus dados.Se seus dados não contiverem o intervalo completo de valores, os valores ausentes não serão mostrados.

Considere o seguinte conjunto de dados.Ele contém uma coluna para **Mês** e uma coluna para **Tamanho**.Há linhas de janeiro a maio e de setembro a dezembro, sem dados registrados para junho, julho ou agosto.Se você criar um gráfico de linhas no Tableau, os meses ausentes não serão mostrados.Como opção, você pode mostrar os meses ausentes para deixar claro que não existem dados registrados durante esse tempo.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_values_0.png "um pequeno conjunto de dados sem nenhuma linha para junho, julho ou agosto")

## Mostrar valores ausentes de um intervalo conhecido

O Tableau pode inferir os meses ausentes de junho, julho e agosto com base neste conjunto de dados de exemplo porque há um domínio possível claramente definido, como para datas ou compartimentos numéricos.Se os dados contiverem segunda-feira, terça-feira, quarta-feira, sábado e domingo, o Tableau poderá preencher os valores ausentes como quinta-feira e sexta-feira.No entanto, se o seu conjunto de dados for uma lista de cores como azul-petróleo, verde, azul e amarelo, o Tableau não poderá inferir os valores ausentes porque não há uma maneira definitiva de saber quais devem ser os demais valores.

Se você não vê a opção para Mostrar valores ausentes, seus dados não atendem ao requisito para que o Tableau possa determinar os valores ausentes.

### Alternar valores ausentes

Por padrão, os valores de cabeçalho ausentes em um intervalo de datas ou em compartimentos numéricos não são mostrados.O eixo x neste exemplo vai de maio a setembro.

![Um gráfico de linhas que exibe dados de vendas de janeiro a dezembro.](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_values1.png)

Você pode exibem os cabeçalho valores ausentes para indicar dados incompletos.

- Clique com o botão direito (clique com a tecla Control pressionada no Mac) na data ou nos cabeçalhos da caixa e selecione Mostrar valores ausentes.

![Um menu com a opção para exibir valores ausentes.](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_values3.png)

O eixo x neste exemplo é atualizado para incluir cabeçalhos de junho, julho e agosto.

![Um gráfico de linhas que ilustra tendências de vendas ao longo de um período de 12 meses, com valores ausentes no meio.](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_values2.png)

Para retornar ao comportamento padrão, você pode desativar a opção Mostrar valores ausentes novamente.

- Clique com o botão direito (clique com a tecla Control pressionada no Mac) na data ou nos cabeçalhos da caixa e desmarque Mostrar valores ausentes.

## Nulo versus Ausente

Há uma diferença entre valores de cabeçalho ausentes e dados nulos.No exemplo dos meses ausentes, junho, julho e agosto estão ausentes do conjunto de dados como linhas inteiras.Março está presente como uma linha nos dados, mas o valor da coluna Tamanho para março está vazio.Esse é um valor nulo.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_vs_null.png "um pequeno conjunto de dados com uma célula vazia para fevereiro e nenhuma linha para junho, julho ou agosto")

Em uma visualização, há um indicador nulo apenas para valores nulos, não para lacunas devido a valores de cabeçalho ausentes.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_vs_null_2.png "Um gráfico de linhas com lacunas devido a valores nulos e ausentes")

Você pode substituir os valores nulo com um campo calculado usando a função ZN().ZN substitui nulos (mas não valores de cabeçalho ausentes) por zeros.O tamanho para março é nulo, então `ZN(Size)` colocaria um zero para março.No entanto, não há linhas em junho, julho ou agosto. ZN não criaria linhas nem adicionaria zeros para esses meses, pois eles estão ausentes e não nulos.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/missing_vs_null_3.png "dois gráficos de barras com informações ausentes por vários meses.Um também tem um nulo, o outro tem um 0")

Consulte [Funções de número](https://help.tableau.com/current/public/desktop/pt-br/functions_functions_number.htm) para obter detalhes sobre a função ZN, ou [Formatar valores nulos](https://help.tableau.com/current/public/desktop/pt-br/formatting_specific_numbers.htm#Format_null_values) para obter mais informações sobre como lidar com valores nulos.

**Observação**: você também pode realizar cálculos sobre valores ausentes mostrados na exibição.Para fazer isso, abra o menu Análise na parte superior e selecione Inferir propriedades de valores ausentes.Para obter um exemplo disso, consulte [Modelagem preditiva com marcas geradas](https://help.tableau.com/current/public/desktop/pt-br/predictions_generated_marks.htm).

## Mostrar e ocultar linhas e colunas vazias

Disponível apenas no Tableau Desktop.

Ao trabalhar com campos que não são datas ou compartimentos numéricos, o Tableau oculta linhas e colunas vazias por padrão.

Por exemplo, imagine que você está observando clubes estudantis e os alunos que estão nesses clubes.Se houver um aluno que não esteja em um clube, o nome desse aluno não aparecerá em uma dimensão somente, ou seja, aluno e clube.Você pode mostrar linhas vazias selecionando Análise > Layout de tabela \> Mostrar linhas vazias.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Linhas vazias ocultas (padrão)</b></p><p>Jay não faz parte de nenhum clube, então não há discussão para o estudante Jay.Cada linha tem uma marca de espaço reservado (Abc).</p></td><td><p><b>Linhas vazias mostradas</b></p><p>Jay não está em nenhum clube, mas linhas vazias são mostradas, então há uma linha para Jay sem nenhuma marca de espaço reservado (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/missing_values5.png" alt="Um gráfico de barras horizontais do total de horas trabalhadas por três funcionários."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/missing_values4.png" alt="Um gráfico de barras horizontais do total de horas trabalhadas por quatro funcionários."></td></tr></tbody></table>

Da mesma forma, mostre quaisquer colunas vazias selecionando Análise > Layout da tabela \> Mostrar colunas vazias.

**Observação**: se você estiver trabalhando com relacionamentos de múltiplos fatos em fontes de dados com várias tabelas base, pode haver uma lógica mais complexa que determina quando valores nulos são vistos em linhas vazias.Para mais informações, veja [Sobre modelos de dados de relação de vários fatos](https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_multiple_base_tables.htm).