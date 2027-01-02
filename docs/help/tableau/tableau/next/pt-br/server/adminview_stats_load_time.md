---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6292154eba25194adb2a861c9b4f29dcee1ce85a38f8401143c7a0a37fb2659b
title: Estatísticas para tempos de carregamento
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6553b8b3ee22d72e6c6f9691bc6d03df2acb3b65277adb0f3e603c0f6d3db4a5
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Pular para o conteúdo principal](#main-content)

# Estatísticas para tempos de carregamento

A exibição Estatísticas para utilização do tempo mostra quais exibições são as mais caras em relação ao desempenho do servidor. É possível filtrar por exibição e intervalo de tempo. Os administradores de servidor podem filtrar por site. Também é possível limitar a exibição com base no tempo de carregamento em segundos, usando o filtro deslizante Tempo de Carregamento. O tempo de carregamento é para o servidor. Dependendo do navegador e da rede do seu cliente, o tempo de carregamento real pode variar um pouco.

O gráfico Tempo médio de carregamento mostra o tempo médio de carregamento para exibições baseadas nos filtros que você definiu. Focalize um ponto para ver os detalhes. Selecione um ponto na linha para atualizar o restante da exibição para a seleção:

![O gráfico de linhas exibe os tempos de carregamento das visualizações na última hora, enquanto o gráfico de dispersão visualiza os tempos de carregamento das visualizações individuais.](/tableau/next/pt-br/server/pt-br/Img/adminview_loadtime.png)

A exibição Tempo exato de carregamento mostra o tempo exato para carregar as exibições listadas. Uma linha vertical mostra o tempo de carregamento médio para cada exibição. Selecione uma marca para observar os detalhes de uma instância específica do carregamento da exibição:

![Uma tabela com uma lista de visualizações e seus tempos de carregamento.](/tableau/next/pt-br/server/pt-br/Img/adminview_load_time_exact.png)