---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1c4f597a17e7ed5da176c1287db937dfd377e93400c2b2bbcad0dab90966339
title: Como entender os cálculos no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6dd43f1ce429f9dd5feebcfc96adefec4a8ea3cb9302da174e0dd5085638a3dc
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
    
    ![Crie um campo Custo usando uma fórmula.](/tableau/current/pt-br/pro/desktop/pt-br/Img/calcs_understand_when2.gif)
- Para que os valores na visualização seja transformados.
    
    Por exemplo, caso queira calcular a diferença no lucro de um ano para o outro. Uma das opções é usar um cálculo de tabela rápido para mostrar a diferença no lucro da visualização.
    
    ![Crie um cálculo de tabela rápido.](/tableau/current/pt-br/pro/desktop/pt-br/Img/calcs_understand_when3.gif)
- Para classificar rapidamente os dados.
    
    Por exemplo, caso queria colorir rapidamente os dados na visualização, como lucrativos e não lucrativos. Para isso, uma das opções é criar um campo calculado usando um cálculo semelhante ao seguinte e adicioná-lo à Cor no cartão Marcas.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Crie um campo calculado no Tableau.](/tableau/current/pt-br/pro/desktop/pt-br/Img/calcs_understand_when1.gif)

  

## Outros artigos nesta seção