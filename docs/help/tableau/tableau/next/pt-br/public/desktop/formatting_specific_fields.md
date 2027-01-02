---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbb72477a13a7b5965c1c9135e0bc88a9d30e668f7d9eb1b4fd2c146952db180
title: Formatar campos e rótulos do campo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e9e3cb3f1958b285b5962e12c60d05072fa3e731015505bfba477f7b12525e6
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Formatar campos e rótulos do campo

Formate um campo específico em uma exibição, bem como os rótulos de campos individuais. Dessa maneira, as suas alterações de formatação limitam-se somente a onde os campos aparecem na exibição, ou somente em um rótulo individual.

## Formatar um campo

Na exibição abaixo, o campo Mês(Data do pedido) foi formatado de modo que os cabeçalhos usem a fonte Semibold do Tableau em azul. Observe que os valores de cabeçalho ao longo do eixo Lucro não são afetados.

![Menu do seletor de cores com uma opção de cor azul selecionada para um campo.](/tableau/next/pt-br/public/desktop/pt-br/Img/field1.png)

**Para formatar um campo específico:**

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo e selecione Formatar.
    
    ![Um menu suspenso com opções para formatar um campo na divisória Linhas.](/tableau/next/pt-br/public/desktop/pt-br/Img/field2.png)
    
    O painel Formatar é aberto com as configurações para o campo selecionado.
2. Faça as alterações no painel Formatar.
    
    Para campos discretos como Região ou Nome do cliente, o usuário pode especificar propriedades de fonte e alinhamento para áreas de cabeçalho e painel. Para campos contínuos, como Lucro ou Vendas, é possível formatar as propriedades de fonte para o painel e o eixo, bem como as cores de marcas de escala e número. Para obter mais informações sobre outras opções de eixos, consulte [Editar eixos](https://help.tableau.com/v0.0/public/desktop/pt-br/formatting_editaxes.htm). A exibição é atualizada à medida que você faz alterações para que possa visualizar rapidamente as cores e os formatos que funcionam com sua exibição.

## Formatar um rótulo de campo

Rótulos de campo são cabeçalhos de linha e coluna que indicam os campos de dados usados para criar uma exibição. Por padrão, o Tableau mostra os rótulos de campo, mas você pode optar por ocultá-los. Quando os rótulos de campo são exibidos, eles são mostrados em três partes diferentes da exibição: linhas, colunas e canto. A exibição abaixo mostra um exemplo de cada um dos tipos de rótulos de campo.

![Rótulos dos campos Categoria e Região/Data do pedido destacados em uma visualização.](/tableau/next/pt-br/public/desktop/pt-br/Img/field_label1.png)

É possível formatar a fonte, o sombreamento, o alinhamento e os separadores de cada um desses tipos de rótulos de campo.

**Para formatar o rótulo de campo específico:**

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no rótulo de campo da exibição e selecione Formatar.
2. No painel Formatar, especifique as configurações da fonte, do sombreamento e do alinhamento dos rótulos de campo.

**Observação:** quando há várias dimensões nas divisórias de linhas ou colunas, os rótulos de campo são exibidos de modo adjacente uns aos outros na tabela. Cada rótulo de campo é separado dos outros por um símbolo de barra. Especifique um separador diferente no painel Formatar.