---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85fb950821867a1be3d9ae60bd6818d8b384974085648236f001436de0100514
title: Como entender os cálculos no Tableau
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3880e75aafc4ee06c272a760d1b6bb2aa782989b4570119c16ffce04c806b338
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Como entender os cálculos no Tableau

Esta série apresenta os fundamentos dos cálculos no Tableau. Neste tópico, você aprenderá o porquê e quando usar cálculos.

## Por que usar cálculos

Os cálculos permitem a criação de novos dados a partir de dados já existentes na fonte de dados, bem como a realização de cálculos nos seus dados. Isso permite realizar análises complexas e adicionar campos à fonte de dados por conta própria e rapidamente.

## Quando usar cálculos

A primeira dificuldade em aprender sobre os cálculos no Tableau é saber reconhecer quando são realmente necessários. Há diversas razões para usar cálculos. Alguns exemplos podem incluir:

- Para segmentar dados
- Para converter o tipo de dados de um campo, como converter uma cadeia de caracteres em uma data.
- Para agregar dados
- Para filtrar resultados
- Para calcular proporções

Alguns cenários comuns podem incluir:

- Os dados necessários para a análise estão ausentes da fonte de dados.
    
    Por exemplo, se tiver um campo Vendas e Lucro na fonte de dados, mas quiser calcular o custo, é possível _criar_ um campo de Custo usando uma fórmula similar à seguinte.
    
    `[Sales] - [Profit]`
    
    ![Crie um campo Custo usando uma fórmula.](/tableau/next/pt-br/public/desktop/pt-br/Img/calcs_understand_when2.gif)
- Para que os valores na visualização seja transformados.
    
    Por exemplo, caso queira calcular a diferença no lucro de um ano para o outro. Uma das opções é usar um cálculo de tabela rápido para mostrar a diferença no lucro da visualização.
    
    ![Crie um cálculo de tabela rápido.](/tableau/next/pt-br/public/desktop/pt-br/Img/calcs_understand_when3.gif)
- Para classificar rapidamente os dados.
    
    Por exemplo, caso queria colorir rapidamente os dados na visualização, como lucrativos e não lucrativos. Para isso, uma das opções é criar um campo calculado usando um cálculo semelhante ao seguinte e adicioná-lo à Cor no cartão Marcas.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Crie um campo calculado no Tableau.](/tableau/next/pt-br/public/desktop/pt-br/Img/calcs_understand_when1.gif)

  

## Outros artigos nesta seção