---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da152ca058fc7ffdea0669889250a93d124c12431f1b36bc1c5a9e873e095e34
title: Criar um campo calculado simples
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bba60caab0e8b7b1aa1f139425d2b1317ca0b3496e154afd7c1501377dcba390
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
    
    As fórmulas usam uma combinação de funções, campos e operadores. Para saber mais sobre como criar fórmulas no Tableau, consulte [Escrever cálculos no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/functions_operators.htm) e [Funções no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/functions.htm).
2. Ao terminar, clique em **OK**. O novo campo calculado é adicionado ao painel Dados com um = na frente do ícone do tipo de dados para indicar que é um campo calculado.

Agora você está pronto para usar o campo calculado na exibição.

## Verifique seu trabalho! Veja como criar um campo calculado simples em ação:

## Consulte também

[Introdução a cálculos no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_calculatedfields_create.htm)

[Escrever cálculos no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/functions_operators.htm)

[Funções no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/functions.htm)

[Criar expressões de nível de detalhe no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_calculatedfields_lod.htm)

[Transformar valores com cálculos de tabela](https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_tablecalculations.htm)