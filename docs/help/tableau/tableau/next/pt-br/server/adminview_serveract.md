---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ce88d894db8958fad69b28e5741c486f542a359bd6cbe35e32bdac858cc0998
title: Tráfego para exibições
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70e194edc6e4109ef1dd6ac528190e606ba46bde410ea140909bbf4ba5cad02e
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Pular para o conteúdo principal](#main-content)

# Tráfego para exibições

O Tráfego para exibições fornece a capacidade de ver quanto do tráfego do usuário vai para as exibições.

É possível filtrar quais informações são exibidas e o período em que foram originadas ao selecionar a exibição, pasta de trabalho e intervalo de tempo. Os administradores de servidor podem especificar o site.

![Dois gráficos de linhas exibem contagens totais de visualizações por dia e hora para dois usuários distintos.](/tableau/next/pt-br/server/pt-br/Img/adminview_user_traffic_views.png)

Duas linhas de tempo na parte superior da exibição mostram como as exibições são usadas em um intervalo de tempo que você especifica (o padrão é os últimos 7 dias):

- Qual a contagem total de exibições por dia—Mostra a contagem de exibições por dia, baseada nos filtros que você define. Focalize o ponteiro do mouse sobre um ponto na linha para ver a contagem de exibições. Selecione o ponto para atualizar as outras seções da exibição com base na sua seleção.
- Qual a contagem de exibições total por hora—Mostra a contagem de exibição por hora do dia. Os filtros e qualquer seleção afetam esse gráfico.

Dois gráficos de barra na parte inferior da exibição mostram os resultados que passam pelo filtro Contagem de exibição mínima na parte superior da exibição. Mostram as exibições mais frequentemente acessadas e os usuários que acessam mais as exibições. Somente as exibições e usuários com contagens maiores ou iguais ao valor mínimo de contagem de exibição:

- Quais exibições são mais visualizadas—É uma lista das exibições mais acessadas. Como nas outras seções da exibição, a informação é limitada por filtros e por qualquer seleção que você fizer.
- Quem acessa as exibições com mais frequência—Mostra os usuários que acessam as exibições com mais frequência e tem a limitação de filtros e de qualquer seleção que você fizer.