---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e25211e1cfcd153f30579cd7f5bc061bee5307b87d6511d8f12c726873e7853a
title: Combinar em dados resumidos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/multipleconnections_summarydata.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/multipleconnections_summarydata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e932dab590bf04deabb9f2028c70b3882390c0977eb8c647f91e61301d3fc44
description: Use data blending to combine primary data with summary data from a large source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Combinar em dados resumidos

A combinação de dados é um método de combinação de dados. A combinação de dados funciona complementando os dados da fonte de dados primária com os dados da fonte de dados secundária.

Quando uma das fontes de dados com a qual está trabalhando for grande, você pode reduzir o tempo de consulta com a combinação de dados, para combinar os dados na fonte de dados primária com os dados resumidos da secundária (fonte de dados grande).

Por exemplo, suponha que você tenha duas fontes de dados: Loja - Norte e Loja - Sul. Loja - Norte é a fonte de dados primária e a Loja - Sul é a fonte de dados secundária grande. Para reduzir os tempos de consulta ao trabalhar com a fonte de dados grande Loja - Sul, você pode usar a combinação de dados somente nos dados resumidos da fonte de dados secundária grande (Loja - Sul) com os dados na fonte de dados primária menor e presumidamente mais rápida (Loja - Norte).

Para união nos dados resumidos, você pode fazer o seguinte:

1. Crie uma relação entre fontes de dados
2. Leve os dados de resumo da fonte de dados secundária para a fonte de dados primária.
3. Compare a fonte de dados primária aos dados de resumo na fonte de dados secundária.

## Etapa 1: criar uma relação entre as fontes de dados primária e secundária

1. Baixe e abra o seguinte no Tableau Public.
    
    1. Vá para [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1).
    2. Clique em Baixar pasta de trabalho no canto superior direito.
    
    Na pasta de trabalho, a dimensão Data do pedido já está na divisória Colunas, tornando-a o primeiro campo na exibição e estabelecendo a fonte de dados _Loja - Norte_ como a fonte de dados primária da planilha. A fonte de dados _Loja - Sul_ também está incluída na pasta de trabalho e funciona como a fonte de dados secundária maior.
2. Selecione Dados > Editar relacionamentos.
3. Na caixa de diálogo Relações, selecione Personalizado e clique em Adicionar.
4. Na caixa de diálogo Adicionar/Editar mapeamento de campo, em ambas as listas, perto de Data do pedido clique na seta ao lado de **Year(Order Data)** e clique em OK.
5. Na caixa de diálogo Relações, clique em Adicionar novamente.
6. Na caixa de diálogo Adicionar/Editar mapeamento de campo, em ambas as listas, clique em **Prod Type 1** e, em seguida, clique em OK.
    
    ![Caixa de diálogo Relações com a opção personalizada selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_summary_relationship.png)

## Etapa 2: levar os dados de resumo da fonte de dados secundária para a fonte de dados primária

1. No painel Dados, selecione a fonte de dados Loja - Norte.
2. Selecione Análise > Criar campo calculado.
3. Na caixa de diálogo de cálculo, faça o seguinte:
    
    1. Na caixa de texto do nome, insira **Vendas para loja - Sul**.
    2. Na caixa de texto de fórmula, digite a função ZN, a função SUM e o campo Totais de vendas da fonte de dados Loja - Sul.
        
        A sua fórmula deve parecer com a seguinte:`ZN(SUM([Store - South].[Sales Total]))`
        
        Esta fórmula inclui somente os dados de venda da fonte de dados secundária grande.
        
        ![Uma fórmula para calcular as vendas totais de uma loja.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_summary_secondarycalc.png)
4. Selecione Análise > Criar campo calculado.
5. Na caixa de diálogo de cálculo, faça o seguinte:
    
    1. Na caixa de texto do nome, insira **Vendas totais (Norte e sul)**.
    2. Na caixa de texto da fórmula, digite o seguinte:
        
        `IF ISNULL([Sales for Store - South]) THEN 0 ELSE [Sales for Store - South]END`
        
        `+`
        
        `IF ISNULL (SUM([Sales Total])) THEN 0 ELSE SUM([Sales Total]) END`
        
        Esta fórmula adiciona os dados de vendas da fonte de dados secundária grande aos dados de vendas da fonte de dados primária para obter vendas combinadas de Loja - Sul e Loja - Norte.
        
        ![Uma janela exibindo o código de uma fórmula para calcular as vendas totais.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_summary_combinedcalc.png)

## Etapa 3: Compare a fonte de dados primária aos dados de resumo da fonte de dados secundária.

1. No painel Dados, arraste **Data do pedido** para a divisória Colunas e **Prod 1** para a divisória Linhas.
2. Arraste **Nomes de medida** até a divisória Linhas e, em seguida, até a divisória Filtros.
3. Na caixa de diálogo Filtro, clique em Nenhum e, em seguida, marque as caixas de seleção **Total de vendas**, **Vendas para loja - Sul**, **Total de vendas (Norte e sul)**.
    
    ![Caixa de diálogo Filtrar com os seguintes valores selecionados e destacados: Total de vendas, Vendas para loja - Sul e Total de vendas (Norte e Sul).](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_summary_filter.png)
4. No painel Dados, arraste **Valores de medida** até Texto.

O resultado final é uma exibição que resume as fontes de dados primária e secundária por Áno de pedido e categoria de produto.

![Um painel que exibe as vendas por tipo de produto e ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_summary_final.png)

**Observação:** Os dados de vendas em Loja - Norte e Loja - Sul são idênticos e, portanto, geram os mesmos resultados para os campos **Vendas totais** e **Vendas para loja - Sul**.