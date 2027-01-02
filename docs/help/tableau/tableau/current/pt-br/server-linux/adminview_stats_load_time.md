---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce97a313f05ef20ee802c488a683c052b773d90440e3ec17e97ea77c06039a0e
title: Estatísticas para tempos de carregamento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51497451ac1876e02990c10fb3e55435688dfca209a4db1fac31e869921fa47b
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Pular para o conteúdo principal](#main-content)

# Estatísticas para tempos de carregamento

A exibição Estatísticas para utilização do tempo mostra quais exibições são as mais caras em relação ao desempenho do servidor. É possível filtrar por exibição e intervalo de tempo. Os administradores de servidor podem filtrar por site. Também é possível limitar a exibição com base no tempo de carregamento em segundos, usando o filtro deslizante Tempo de Carregamento. O tempo de carregamento é para o servidor. Dependendo do navegador e da rede do seu cliente, o tempo de carregamento real pode variar um pouco.

O gráfico Tempo médio de carregamento mostra o tempo médio de carregamento para exibições baseadas nos filtros que você definiu. Focalize um ponto para ver os detalhes. Selecione um ponto na linha para atualizar o restante da exibição para a seleção:

![O gráfico de linhas exibe os tempos de carregamento das visualizações na última hora, enquanto o gráfico de dispersão visualiza os tempos de carregamento das visualizações individuais.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_loadtime.png)

A exibição Tempo exato de carregamento mostra o tempo exato para carregar as exibições listadas. Uma linha vertical mostra o tempo de carregamento médio para cada exibição. Selecione uma marca para observar os detalhes de uma instância específica do carregamento da exibição:

![Uma tabela com uma lista de visualizações e seus tempos de carregamento.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_load_time_exact.png)