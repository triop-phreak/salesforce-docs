---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbe48a2b46b95c80790d327f492742e55b4aae0700a957a7e88cdd7af6b0e6f1
title: Estatísticas para utilização do espaço
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5afe5fc310291d0599c6906b3c0dc4db5a762c54c55d102e1bd9ad2f731223be
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Pular para o conteúdo principal](#main-content)

# Estatísticas para utilização do espaço

A exibição Estatísticas para utilização do espaço pode ajudar a identificar qual conteúdo do Tableau usa mais espaço em disco no servidor. A utilização do espaço em disco é exibida por usuário, projeto e tamanho do conteúdo do Tableau (pasta de trabalho, fonte de dados, saída de fluxo ou conexão virtual) e é arredondada para o número inferior mais próximo.

Observe que as conexões virtuais exigem Data Management. Consulte [Sobre Data Management](https://help.tableau.com/v0.0/server-linux/pt-br/dm_overview.htm) para obter detalhes.

Para abrir essa exibição, clique em Status do site no painel de navegação esquerdo e, em Painel, clique em Estatísticas para uso do espaço.

![Um gráfico de barras na exibição do administrador mostra a utilização do espaço em um site, categorizada por usuário, projeto, pasta de trabalho e fonte de dados.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_space.png)

Use o filtro Tamanho mínimo para controlar qual conteúdo do Tableau é exibido, com base na quantidade de espaço que ocupa.

Três gráficos de barra oferecem a você as informações sobre utilização de espaço no seu Tableau Server:

- Quais usuários usam mais espaço—Mostra os usuários proprietários de fontes de dados e pastas de trabalho que usam mais espaço. Clique em um nome de usuário para filtrar os próximos dois gráficos para tal usuário. Clique na barra de fonte de dados ou na barra de pasta de trabalho para um usuário filtrar os próximos dois gráficos daquele tipo de objeto para aquele usuário. Clique no usuário selecionado ou barra para limpar a seleção.
- Quais projetos usam mais espaço—Mostra os projetos com fontes de dados e pastas de trabalho que usam mais espaço. Se um usuário ou tipo de objeto for selecionado no gráfico Quais usuários usam mais espaço, as informações específicas à seleção serão exibidas.
- Quais pastas de trabalho, fontes de dados, fluxos e conexões virtuais usam mais espaço — mostra qual conteúdo do Tableau usa mais espaço. As barras são codificadas por cor, com base no tempo decorrido desde a última atualização.

Mova o cursor sobre qualquer barra para exibir detalhes da utilização:

![Os usuários são organizados por site, com sua respectiva utilização de espaço representada em um gráfico de barras na visualização do administrador.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_space_usage02.png)

Clique em uma barra para selecioná-la e, baseado nisso, atualizar as outras áreas da exibição.