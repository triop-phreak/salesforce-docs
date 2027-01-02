---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78e35b8db01fa51331f06560f4b338a0f90e924bba82aa779fc3a72af680ae66
title: Criar filtros de divisão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e77c52fcf3948064594c0b8eb4c299d7de7a113e836da3825b537b8a82f3df12
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar filtros de divisão

Filtros de divisão, também conhecidos como divisores ou filtros de cálculo, são filtros de dimensão que se comportam de forma diferente com fontes de dados multidimensionais do que em fontes de dados relacionais.

No Tableau, as fontes de dados multidimensionais são compatíveis apenas com o Windows.

Um filtro de divisão existe quando:

- A dimensão que você coloca na divisória Filtros não está em qualquer outra divisória na exibição.
- O filtro é definido para incluir vários valores. Por exemplo:
    
    ![Caixa de diálogo de filtro de cálculo com a guia Geral selecionada e as categorias de móveis e materiais de escritório selecionadas na lista de categorias.](/tableau/current/pt-br/pro/desktop/pt-br/Img/caclfilter_1.png)

Nas fontes de dados relacionais, não há nada notável a respeito de um filtro de divisão. O Tableau recalcula os valores de cada medida na exibição usando as agregações configuradas.

Mas, como as fontes de dados multidimensionais contêm dados agregados à fonte de dados, não será possível definir uma agregação na “divisão” que o filtro de dimensão corta nos valores de medidas individuais. Portanto, o Tableau faz, automaticamente, um somatório. E, como há vários valores definidos, o resultado da soma é um grupo de somas.

Por exemplo, considere a exibição mostrada abaixo, que mostra o lucro por região e estado.

![Um gráfico de barras que exibe o lucro por estado e região.](/tableau/current/pt-br/pro/desktop/pt-br/Img/hve_calcfilter1.png)

Um filtro de divisão que inclui os membros T3 e T4 da dimensão Trimestre é aplicado aos dados.

![Um menu de filtro para uma planilha exibindo as opções "Geral", "Condição", "Superior", "Todos", "0", "1", "Trimestre 1", "Trimestre 2", "Trimestre 3" e "Trimestre 4".](/tableau/current/pt-br/pro/desktop/pt-br/Img/hve_calcfilter2.png)

Na exibição resultante, o lucro de Oregon na região Oeste é 2.567. Esse número foi calculado pela soma de valores dos dados de Trim3 e Trim4.

![Um gráfico de barras que exibe o lucro por estado, com o maior lucro no oeste do Oregon.](/tableau/current/pt-br/pro/desktop/pt-br/Img/hve_calcfilter3.png)

O símbolo de soma (Σ) que aparece na divisória Filtros na exibição acima indica que este é um filtro de divisão. Se a agregação original de um aplicativo não for aditiva (por exemplo, Contar distinto (Count Distinct) os valores exibidos depois de aplicar um filtro de divisão poderão ser inesperados.