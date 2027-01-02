---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8708699ca5dff948b97c0f5faae2f845033ba497403d5454de1cff01ada948bc
title: Ações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e11063f5cf29dae5c7db2bd38091c3fffb721e161a0bcb0ecfbf0592c48565ba
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ações

Adicione contexto e interatividade aos seus dados por meio de ações. Os usuários interagem com suas visualizações selecionando ou passando o mouse sobre as marcas ou selecionando um link em um menu de dica de ferramenta. As ações que você configura podem responder com navegação e alterações na exibição.

Por exemplo, em um painel que mostre as vendas domésticas por vizinhança, as ações podem mostrar informações relevantes sobre uma vizinhança selecionada. Selecionar uma vizinhança em uma exibição pode destacar um mapa, filtrar uma lista de casas e abrir uma página da Web com dados relevantes do censo. Para obter informações relacionadas e exemplos, consulte [Um guia geral de ações do painel](https://public.tableau.com/pt-br/s/blog/2015/06/rough-guide-dashboard-actions) no blog do Tableau Public.

## Tipos de ação

Existem vários tipos de ações, cada uma com uma finalidade diferente:

- **Filtrar**. Use os dados de uma exibição para filtrar dados em outra.
- **Destacar**. Chame atenção para marcas de interesse esmaecendo todas as outras.
- **Ir para a URL**. Crie hyperlinks para recursos externos, como página da Web ou arquivo.
- **Ir para a planilha**. Simplifica a navegação para outras planilhas, painéis ou histórias na mesma pasta de trabalho.
- **Alterar parâmetro**. Deixa que os usuários alterem os valores de parâmetro ao interagirem diretamente com marcas em uma visualização.
- **Alterar valores definidos.** Deixa que os usuários alterem os valores em um conjunto ao interagirem diretamente com marcas em uma visualização.

## Ordem das operações

As ações são realizadas pelo Tableau em uma ordem específica:

1. Parâmetro
2. Definir
3. Filtrar
4. Ir para a planilha
5. Destacar
6. Ir para a URL

Dentro de cada tipo, as ações são executadas em ordem alfabética. Ou seja, se houver duas ações de filtro, _“Uma ação de filtro”_ é realizada antes de _“Este é um filtro”_.

## Outros artigos nesta seção