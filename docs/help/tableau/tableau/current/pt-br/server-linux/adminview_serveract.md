---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bd45ff12aab4f393b06222403a9ba796773decfc2d3597eb7d700ecd6cf64a9
title: Tráfego para exibições
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da2af7a8f84e74ca683c85719ced890292f1334b00f2dcfa8f84657b5e7d883
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Pular para o conteúdo principal](#main-content)

# Tráfego para exibições

O Tráfego para exibições fornece a capacidade de ver quanto do tráfego do usuário vai para as exibições.

É possível filtrar quais informações são exibidas e o período em que foram originadas ao selecionar a exibição, pasta de trabalho e intervalo de tempo. Os administradores de servidor podem especificar o site.

![Dois gráficos de linhas exibem contagens totais de visualizações por dia e hora para dois usuários distintos.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_user_traffic_views.png)

Duas linhas de tempo na parte superior da exibição mostram como as exibições são usadas em um intervalo de tempo que você especifica (o padrão é os últimos 7 dias):

- Qual a contagem total de exibições por dia—Mostra a contagem de exibições por dia, baseada nos filtros que você define. Focalize o ponteiro do mouse sobre um ponto na linha para ver a contagem de exibições. Selecione o ponto para atualizar as outras seções da exibição com base na sua seleção.
- Qual a contagem de exibições total por hora—Mostra a contagem de exibição por hora do dia. Os filtros e qualquer seleção afetam esse gráfico.

Dois gráficos de barra na parte inferior da exibição mostram os resultados que passam pelo filtro Contagem de exibição mínima na parte superior da exibição. Mostram as exibições mais frequentemente acessadas e os usuários que acessam mais as exibições. Somente as exibições e usuários com contagens maiores ou iguais ao valor mínimo de contagem de exibição:

- Quais exibições são mais visualizadas—É uma lista das exibições mais acessadas. Como nas outras seções da exibição, a informação é limitada por filtros e por qualquer seleção que você fizer.
- Quem acessa as exibições com mais frequência—Mostra os usuários que acessam as exibições com mais frequência e tem a limitação de filtros e de qualquer seleção que você fizer.