---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb609d446080774fadad46a25231f79591ecafccb8e566978e2793de4239266a
title: Datas personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36b2e125d79104df44f9321f8832bb91da2e7ee9bc9e7f4891984a9f68e96e5a
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Datas personalizadas

As datas personalizadas são úteis se sempre usar uma data em um nível específico ou desejar criar cálculos que dependam de uma data em compartimento ou truncada.

Você pode criar uma data personalizada no painel Dados ou escrever um cálculo com as funções `DATEPART` ou `DATETRUNC`.

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo de data no painel Dados e selecione Criar > Criar data personalizada.
2. Na lista Detalhe, selecione o nível no que deseja.
3. Especifique se você deseja que a data personalizada do cliente seja discreta (Partes da data) ou contínua (Valor da data).
    
    ![Interface para criação de filtro de data personalizado com opções de detalhamento por trimestres.](/tableau/current/pt-br/public/desktop/pt-br/Img/customdate1.png)
4. Opcional: Insira seu próprio nome para o campo.
5. Ao concluir, clique em OK.

As datas personalizadas criadas dessa maneira aparecem como novos campos no painel Dados .

## Exemplo - formatar cabeçalhos de coluna como Mês, Dia, Ano

Este exemplo usa a fonte de dados Exemplo - Superloja.

1. Arraste \[Data do pedido\] até Colunas.
2. Arraste Vendas até Linhas.
3. Clique com o botão direito do mouse em \[Data do pedido\] na divisória Colunas e escolha Mais > Personalizar.
4. Na caixa de diálogo Personalizar data, escolha Mês / Dia /Ano na lista suspensa Detalhe.

Os cabeçalhos da coluna na exibição agora estão no formato correto:

![Um gráfico de linhas das tendências de vendas de 4 de janeiro de 2011 a 2 de fevereiro de 2011.](/tableau/current/pt-br/public/desktop/pt-br/Img/month_day_year.png)