---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9001b5e38658dd5bc515db7047864a7f0d4706218966bb20c3d74350faa5a303
title: Use títulos de eixo dinâmico
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e07607d6281b70c5191e92367718b4e19b1a5a5d4428cae2b038482cd5ae53
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Use títulos de eixo dinâmico

A flexibilidade do Tableau permite que os autores analisem rapidamente diferentes conjuntos de dados e visualizem os dados de maneira diferente para uma análise mais profunda. Porém, com essa flexibilidade, vem a responsabilidade de comunicar com precisão os dados usados em uma visualização. Por exemplo, é fundamental comunicar as unidades de medida que mudam com base em um valor de parâmetro. Imagine que você está olhando para uma visualização do tempo que mostra uma previsão de 25 graus. Em Fahrenheit, essa previsão pode ser uma ótima viagem de esqui. Mas em Celsius, essa previsão pode ser uma viagem à praia.

Como autor, você pode usar Títulos de eixo dinâmico para atualizar o título do eixo com base no valor de um parâmetro ou um campo de valor único (por exemplo, um cálculo LOD). Se você usar [parâmetros de troca](https://help.tableau.com/current/pro/desktop/pt-br/parameters_swap.htm), os títulos dos eixos são atualizados para corresponder aos dados que estão sendo usados.

## Tipos de campos compatíveis

Para ser usado como um Título de Eixo Dinâmico, os campos devem ser:

- Um valor único e um [cálculo LOD fixo](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_lod_fixed.htm)
- Um parâmetro
- Um campo constante calculado
- Um conjunto superior 1

## Configurar um título de eixo dinâmico

1. Em uma planilha do Tableau, arraste um campo contínuo para uma divisória.
2. Clicar duas vezes no eixo para abrir a de diálogo Editar eixo.
3. Debaixo da seção Títulos do eixo, escolha o campo que deseja usar para o título do eixo na lista.
4. Feche a caixa de diálogo Editar eixo.

Para um caso de uso mais complexo, primeiro siga as etapas em [Exemplo: trocar medidas usando parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_swap.htm). Em seguira, siga estas etapas:

1. Clique duas vezes eixo X para abrir a caixa de diálogo Editar eixo.
2. Sob a seção Títulos do eixo, selecione Parâmetro e, em seguida, escolha o seletor de espaço o reservado 2.
3. Feche a caixa de diálogo Editar eixo.
4. Repita essas etapas para o eixo Y usando o espaço reservado 1.

Agora, quando os parâmetros são alterados, os títulos dos eixos são atualizados para refletir os dados exibidos.

## Entender as limitações e os casos extremos

Os títulos do eixo dinâmico são apagados quando o tipo de visualização é alterado usando Mostre-me. Além disso, se você usar legendas, elas aparecerão após o Título do eixo dinâmico, assim como acontece com os títulos personalizados. As legendas automáticas são preenchidas apenas quando você tem um eixo de valor de data contínuo que é filtrado para um único ano com pelo menos dois períodos de tempo. A funcionalidade do título do eixo dinâmico não funciona ao usar a planilha em [Histórias](https://help.tableau.com/current/pro/desktop/pt-br/stories.htm) (uma sequência de visualizações que funcionam juntas para transmitir informações).