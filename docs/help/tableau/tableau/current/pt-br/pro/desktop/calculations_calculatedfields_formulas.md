---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef6d8465beb5d9a7842904b87582f4c087a4464b310d85e9e12b49e849a5594b
title: Criar um campo calculado simples
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 755af3c681bc7c5cde1099ed84b3b2fe1e1a632d809478f1b4e9287434f03efe
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar um campo calculado simples

Algumas vezes, a fonte de dados não contém um campo (ou coluna) necessário para a análise. Por exemplo, a fonte de dados pode conter campos com valores de Vendas e Lucro, mas não para Raio de lucro. Se este for o caso, é possível criar um campo calculado para o Raio de lucro usando os dados dos campos Vendas e Lucro.

Este tópico demonstra como criar um campo calculado simples usando um exemplo.

## Etapa 1: criar o campo calculado

1. Em uma planilha no Tableau, selecione Análise > Criar campo calculado.
2. No Editor de cálculo aberto, forneça um nome para o campo calculado. Neste exemplo, o campo calculado é chamado **Raio de lucro**.

## Etapa 2: inserir uma fórmula

1. No Editor de cálculo, insira a fórmula a seguir:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    As fórmulas usam uma combinação de funções, campos e operadores. Para saber mais sobre como criar fórmulas no Tableau, consulte [Escrever cálculos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/functions_operators.htm) e [Funções no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/functions.htm).
2. Ao terminar, clique em **OK**. O novo campo calculado é adicionado ao painel Dados com um = na frente do ícone do tipo de dados para indicar que é um campo calculado.

Agora você está pronto para usar o campo calculado na exibição.

## Verifique seu trabalho! Veja como criar um campo calculado simples em ação:

## Consulte também

[Introdução a cálculos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_create.htm)

[Escrever cálculos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/functions_operators.htm)

[Funções no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/functions.htm)

[Criar expressões de nível de detalhe no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_lod.htm)

[Transformar valores com cálculos de tabela](https://help.tableau.com/current/pro/desktop/pt-br/calculations_tablecalculations.htm)