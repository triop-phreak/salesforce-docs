---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db9068d31cd345496bcb6dd9803c4a1a5e80ebc826bd5813b6c19cb0b58d7944
title: Expressões de nível de detalhe INCLUDE
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f36279604c375b332280a2ea73cfb920ffc67c7eb95dbb66dd6088f38090c9
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Expressões de nível de detalhe INCLUDE

As expressões de nível de detalhe INCLUDE calculam valores usando as dimensões especificadas e qualquer outra dimensão que esteja na exibição.

As expressões de nível de detalhe INCLUDE podem ser úteis quando se deseja calcular em um nível de detalhe mais refinado no banco de dados e depois reagregar e mostrar em um nível de detalhe menos refinado na exibição. Os campos baseados em expressões de nível de detalhe INCLUDE serão alterados quando você adicionar ou remover dimensões da exibição.

## Exemplo 1

A expressão de nível de detalhe FIXED a seguir calcula o total de vendas por cliente:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Quando esse cálculo é colocado na divisória Linhas, agregado como AVG, e a dimensão \[Region (Região)\] é colocada na divisória Colunas, a exibição mostra o volume médio de vendas ao cliente por região:

![Um gráfico de barras que mostra a média de vendas por cliente e por região.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calculations_lod_include_ex1.png)

Se a medida \[Sales (Vendas)\] for arrastada até a divisória Linhas, o resultado ilustrará a diferença entre a soma de vendas (algo em torno de US$ 390K e US$ 700K por região) e a média de vendas por cliente (entre US$ 750 e US$ 1.100 por região):

![Gráfico de barras de vendas médias por cliente e vendas totais por região.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calculations_lod_include_ex1part2.png)

## Exemplo 2

A expressão de nível de detalhe INCLUDE a seguir calcula a soma das vendas por estado:

`{ INCLUDE [State] : SUM(Sales)}`

Digite o cálculo diretamente na divisória Linhas e, em seguida, altere a agregação para AVG usando o menu de contexto do campo. A exibição resultante é a média da soma das vendas por estado, entre as categorias.

![Um gráfico de barras que exibe a média de vendas por categoria.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calculations_lod_include_ex2a.png)

A exibição pode então ser melhorada ao adicionar \[Segment\] a Colunas, e então copiar o cálculo ad-hoc de Linhas para Rótulo (segurando a tecla Ctrl ao mesmo tempo que arrasta). Na imagem abaixo, Segmento também foi arrastado para Cor, e as cores foram editadas para haver um efeito estético. Como resultado, pode-se ver a soma média de vendas por estado ao longo das variadas categorias e segmentos.

![Um gráfico de barras que mostra a média de vendas por segmento e categoria.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calculations_lod_include_ex2.png)