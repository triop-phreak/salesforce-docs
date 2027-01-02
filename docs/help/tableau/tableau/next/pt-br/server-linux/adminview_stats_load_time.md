---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb5cbe2bda7c42e9c4cf117d12b9b0763a908d28c3d64cb48d5c43f21ba81515
title: Estatísticas para tempos de carregamento
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 469791cba370f3b015da4370de8f63cfc7ed703e75c13672e2f04cd220114b34
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Pular para o conteúdo principal](#main-content)

# Estatísticas para tempos de carregamento

A exibição Estatísticas para utilização do tempo mostra quais exibições são as mais caras em relação ao desempenho do servidor. É possível filtrar por exibição e intervalo de tempo. Os administradores de servidor podem filtrar por site. Também é possível limitar a exibição com base no tempo de carregamento em segundos, usando o filtro deslizante Tempo de Carregamento. O tempo de carregamento é para o servidor. Dependendo do navegador e da rede do seu cliente, o tempo de carregamento real pode variar um pouco.

O gráfico Tempo médio de carregamento mostra o tempo médio de carregamento para exibições baseadas nos filtros que você definiu. Focalize um ponto para ver os detalhes. Selecione um ponto na linha para atualizar o restante da exibição para a seleção:

![O gráfico de linhas exibe os tempos de carregamento das visualizações na última hora, enquanto o gráfico de dispersão visualiza os tempos de carregamento das visualizações individuais.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_loadtime.png)

A exibição Tempo exato de carregamento mostra o tempo exato para carregar as exibições listadas. Uma linha vertical mostra o tempo de carregamento médio para cada exibição. Selecione uma marca para observar os detalhes de uma instância específica do carregamento da exibição:

![Uma tabela com uma lista de visualizações e seus tempos de carregamento.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_load_time_exact.png)