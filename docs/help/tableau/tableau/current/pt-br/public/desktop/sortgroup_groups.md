---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43539e5324f70808d773698417e00b263e9dda346663d86d3e71ff3bf2c53383
title: Agrupar dados para corrigir erros de dados ou combinar membros de dimensão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19dd6509de844658cf0a1798bf2166e16b2fce2b63db380ebe2cad66c8020e5f
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Agrupar dados para corrigir erros de dados ou combinar membros de dimensão

Se você estiver usando grupos para corrigir os erros de dados (por exemplo, para combinar "CA" e "Califórnia") ou para combinar os membros da dimensão (por exemplo, para combinar as regiões "Leste" e "Oeste" ), a opção mais fácil é selecionar os cabeçalhos na exibição.

1. Mantenha a tecla CTRL ou Shift pressionada no teclado para selecionar vários cabeçalhos na exibição. No Mac, mantenha pressionada a tecla Command.
2. Para criar um grupo, execute um dos seguintes procedimentos:
    
    - No Tableau Desktop, clique no botão Grupo ![Um ícone de clipe de papel e um ícone de menu de contexto.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc1.png) na barra de ferramentas, clique com o botão direito do mouse e selecione Grupo ou clique no ícone Grupo na dica de ferramentas.
    - No Tableau Server ou Tableau Cloud, clique no ícone Grupo na dica de ferramentas.
    
    ![Um gráfico de barras com duas linhas e três colunas. A primeira coluna é denominada Subcategoria e contém os valores Acessórios, Eletrodomésticos, Arte, Pastas,](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc2.png)

Os membros selecionados serão combinados em um único membro. Neste exemplo, a visualização agora mostra SUM(Sales) em todos os compartimentos, envelopes e prendedores como uma única marca. Um padrão é criado automaticamente usando os nomes de membros combinados. A dimensão na divisória Linhas ou Colunas é substituída pelo novo campo agrupado.

![Um gráfico de barras com duas colunas. A primeira coluna é denominada "Subcategoria" e contém as subcategorias de produtos. A segunda coluna é denominada "Vendas" e contém a soma das vendas de cada subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc3.png)