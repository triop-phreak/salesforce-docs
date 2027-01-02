---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdf0c1107d7bb8b67d79aedce103a054d0851822f246a308b6c1667a3d60472a
title: "Personalizar sua história com dados do Tableau: Funções"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00d6948e717dc88f5c271fcbfa39a772e8396d90288520720f5eb3985fa5b496
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Personalizar sua história com dados do Tableau: Funções

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Se você quiser personalizar sua História com dados do Tableau com uma função, é útil saber quais funções você pode usar, o que cada função faz e quais dimensões e medidas serão necessárias para cada função.

Saiba como [Adicionar funções](https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize.htm#Add) à sua História com dados.  
  

Clique em uma letra para visualizar as funções que começam com ela. Se nenhuma função começar com essa letra, as funções que começarem com a próxima letra do alfabeto serão mostradas. Também é possível pressionar Ctrl+F (Command-F em um Mac) para abrir a caixa de pesquisa que pode ser usada para pesquisar uma função específica na página.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

Descrição: o valor médio da medida fornecida.

Sintaxe: Average(dimension, Measure, filterDimensionValue)  
  

#### Count

Descrição: o número de valores de dimensão em uma determinada dimensão.

Sintaxe: Count(dimension)  
  

#### Difference

Descrição: a diferença nos valores de medida entre os dois valores de dimensão fornecidos.

Sintaxe: Difference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

Descrição: a diferença entre a média e o valor da medida para o valor de dimensão fornecido.

Sintaxe: DifferenceFromMean(dimension, measure, firstDimensionValue, filterDimensionValue)  
  

#### Direction

Descrição: idioma que descreve a direção (por exemplo, aumentar ou diminuir) entre os valores de medida para os dois valores de dimensão fornecidos.

Sintaxe: Direction(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Ending Label

Descrição: o nome do último período da série.

Sintaxe: Label(measure)  
  

#### EndingValue

Descrição: o valor no último período da série para a medida fornecida.

Sintaxe: EndingValue(medida, filterDimensionValue)  
  

#### Label

Descrição: o rótulo para a medida fornecida.

Sintaxe: Label(measure)  
  

#### LargestNegativeChangeDifference

Descrição: o valor da maior diferença negativa período a período, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

Descrição: o nome do período final para a maior diferença negativa de período a período, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

Descrição: O valor final da maior diferença negativa entre períodos, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

Descrição: a variação percentual da maior diferença negativa entre períodos, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

Descrição: o nome do período inicial para a maior diferença negativa de período a período, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

Descrição: o valor inicial da maior diferença negativa período a período, em base absoluta, na série fornecida.

Sintaxe: LargestNegativeChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

Descrição: o valor da maior diferença negativa entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

Descrição: o nome do período final para a maior diferença negativa entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

Descrição: o valor final da maior diferença negativa entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

Descrição: a variação percentual da maior diferença negativa entre períodos, em base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

Descrição: o nome do período inicial para a maior diferença negativa de período a período, em uma base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

Descrição: o valor inicial da maior diferença negativa entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestNegativePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

Descrição: o valor da maior diferença positiva período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

Descrição: o nome do período final para a maior diferença positiva de período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

Descrição: o valor final da maior diferença positiva período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

Descrição: a variação percentual da maior diferença positiva de período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

Descrição: o nome do período inicial para a maior diferença positiva de período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

Descrição: o valor inicial da maior diferença positiva período a período, em base absoluta, na série fornecida.

Sintaxe: LargestPositiveChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

Descrição: o valor da maior diferença positiva entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

Descrição: o nome do período final para a maior diferença positiva de período a período, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

Descrição: o valor final da maior diferença positiva entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

Descrição: a variação percentual da maior diferença positiva entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

Descrição: o nome do período inicial para a maior diferença positiva entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

Descrição: o valor inicial da maior diferença positiva entre períodos, em uma base percentual, na série fornecida.

Sintaxe: LargestPositivePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LongestStreakDifference

Descrição: a diferença na sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakDifference(measure, filterDimensionValue)  
  

#### LongestStreakDirection

Descrição: a direção (positiva ou negativa) da sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakDirection(measure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

Descrição: o nome do período final para a sequência mais longa de aumentos ou diminuições consecutivos para a série especificada.

Sintaxe: LongestStreakEndingLabel(measure, filterDimensionValue)  
  

#### LongestStreakEndingValue

Descrição: o valor final da sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakEndingValue(medida, filterDimensionValue)  
  

#### LongestStreakLength

Descrição: o maior número de períodos de aumento ou diminuição consecutivos para uma determinada série.

Sintaxe: LongestStreakLength(measure, filterDimensionValue)  
  

#### LongestStreakPercentDiference

Descrição: a diferença percentual na sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakPercentDifference(measure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

Descrição: o nome do período inicial para a sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakStartingLabel(measure, filterDimensionValue)  
  

#### LongestStreakStartingValue

Descrição: o valor inicial da sequência mais longa de aumentos ou diminuições consecutivos para uma determinada série.

Sintaxe: LongestStreakStartingValue(measure, filterDimensionValue)  
  

#### MaxLabel

Descrição: o nome da entidade com o valor máximo para a medida fornecida.

Sintaxe: MaxLabel(dimension, measure, filterDimensionValue)  
  

#### MaxValue

Descrição: o valor máximo para a medida fornecida.

Sintaxe: MaxValue(measure)  
  

#### Median

Descrição: o valor mediano para a medida fornecida.

Sintaxe: Median(dimension, measure, filterDimensionValue)  
  

#### MinLabel

Descrição: o nome da entidade com o valor mínimo para a medida fornecida. Sintaxe: MinLabel(dimension, measure, filterDimensionValue)  
  

#### MinValue

Descrição: o valor mínimo para a medida fornecida.

Sintaxe: MinValue(dimension, measure, filterDimensionValue)  
  

#### PercentDifference

Descrição: a diferença percentual nos valores de medida entre os dois valores de dimensão fornecidos.

Sintaxe: PercentDifference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

Descrição: a porcentagem em valores de medida para um determinado valor de dimensão sobre o total de valores de medida para essa dimensão.

Sintaxe: PercentOfWhole(dimension, measure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

Descrição: o nome do enésimo período da série, começando em 1.

Sintaxe: PeriodLabel(index)  
  

#### PeriodLabelNewest

Descrição: o nome do enésimo período da série, começando no mais novo e contando para trás.

Sintaxe: PeriodLabelNewest(index)  
  

#### PeriodValue

Descrição: o valor da medida fornecida no enésimo período da série, começando em 1.

Sintaxe: PeriodValue(measure, index, filterDimensionValue)  
  

#### PeriodValueNewest

Descrição: o valor da medida fornecida no enésimo período da série, começando no mais novo e contando para trás.

Sintaxe: PeriodValueNewest(measure, index)  
  

#### Range

Descrição: a diferença entre os valores máximo e mínimo para a medida fornecida.

Sintaxe: Range(dimension, measure, filterDimensionValue)  
  

#### SortAscendingLabel

Descrição: o nome da entidade da medida fornecida classificada em ordem decrescente na classificação fornecida (começando em 1).

Sintaxe: SortAscendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortAscendingValue

Descrição: o valor da medida fornecida classificada em ordem crescente na classificação fornecida (começando em 1).

Sintaxe: SortAscendingValue(medida, rank, dimension, filterDimensionValue)  
  

#### SortDescendingLabel

Descrição: o nome da entidade da medida fornecida classificada em ordem decrescente na classificação fornecida (começando em 1).

Sintaxe: SortDescendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingValue

Descrição: o valor da medida fornecida classificada em ordem decrescente na classificação fornecida (começando em 1).

Sintaxe: SortDescendingValue(medida, rank, dimension, filterDimensionValue)  
  

#### StartingLabel

Descrição: o nome do primeiro período da série.

Sintaxe: StartingLabel()  
  

#### Valor inicial

Descrição: o valor no primeiro período da série para a medida fornecida.

Sintaxe: StartingValue(measure, filterDimensionValue)  
  

#### StartToFinishDifference

Descrição: a diferença entre os valores do primeiro e do último período na série fornecida.

Sintaxe: StartToFinishDifference(measure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

Descrição: a diferença percentual entre os valores do primeiro e do último período na série fornecida.

Sintaxe: StartToFinishPercentDifference(measure, filterDimensionValue)  
  

#### StdDev

Descrição: o valor do desvio padrão para a medida fornecida.

Sintaxe: StdDev(dimension, measure, filterDimensionValue)  
  

#### Sum

Descrição: a soma dos valores de medida para os dois valores de dimensão fornecidos.

Sintaxe: Sum(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total

Descrição: o valor total da soma para a medida fornecida.

Sintaxe: Total(dimensão, medida, filterDimensionValue)  
  

#### Valor

Descrição: o valor da métrica para uma determinada dimensão, medida e valor de dimensão.

Sintaxe: Value(dimension, measure, dimension value, filterDimensionValue)  
  

#### Z-Score

Descrição: a pontuação z para a medida fornecida.

Sintaxe: Z-Score(dimension, measure, firstDimensionValue, filterDimensionValue)