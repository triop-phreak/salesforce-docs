---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 291eb0d181827242c10c7057637c11fb0f6ef5d6189d54af1085f576d6088cae
title: Criar filtros de divisão
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a17cb146543ef46ba78c73bd77e7955ebab4e7bce4f1c56b22ff6f90199f462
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
    
    ![Caixa de diálogo de filtro de cálculo com a guia Geral selecionada e as categorias de móveis e materiais de escritório selecionadas na lista de categorias.](/tableau/next/pt-br/pro/desktop/pt-br/Img/caclfilter_1.png)

Nas fontes de dados relacionais, não há nada notável a respeito de um filtro de divisão. O Tableau recalcula os valores de cada medida na exibição usando as agregações configuradas.

Mas, como as fontes de dados multidimensionais contêm dados agregados à fonte de dados, não será possível definir uma agregação na “divisão” que o filtro de dimensão corta nos valores de medidas individuais. Portanto, o Tableau faz, automaticamente, um somatório. E, como há vários valores definidos, o resultado da soma é um grupo de somas.

Por exemplo, considere a exibição mostrada abaixo, que mostra o lucro por região e estado.

![Um gráfico de barras que exibe o lucro por estado e região.](/tableau/next/pt-br/pro/desktop/pt-br/Img/hve_calcfilter1.png)

Um filtro de divisão que inclui os membros T3 e T4 da dimensão Trimestre é aplicado aos dados.

![Um menu de filtro para uma planilha exibindo as opções "Geral", "Condição", "Superior", "Todos", "0", "1", "Trimestre 1", "Trimestre 2", "Trimestre 3" e "Trimestre 4".](/tableau/next/pt-br/pro/desktop/pt-br/Img/hve_calcfilter2.png)

Na exibição resultante, o lucro de Oregon na região Oeste é 2.567. Esse número foi calculado pela soma de valores dos dados de Trim3 e Trim4.

![Um gráfico de barras que exibe o lucro por estado, com o maior lucro no oeste do Oregon.](/tableau/next/pt-br/pro/desktop/pt-br/Img/hve_calcfilter3.png)

O símbolo de soma (Σ) que aparece na divisória Filtros na exibição acima indica que este é um filtro de divisão. Se a agregação original de um aplicativo não for aditiva (por exemplo, Contar distinto (Count Distinct) os valores exibidos depois de aplicar um filtro de divisão poderão ser inesperados.