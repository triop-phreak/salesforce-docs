---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7c23d2a12012594d705f5ba3308807dda0ec239b08093b43826505c67713341
title: Tráfego para as fontes de dados conectadas ao Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 584bd1ac7198afc63c7ad64527197f17330623774b740a86c21fe6482bdce2cf
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Tráfego para as fontes de dados conectadas ao Bridge

A exibição administrativa Tráfego para as fontes de dados conectadas ao Bridge fornece ao administrador de site a capacidade de ver a utilização das fontes de dados com conexões em tempo real. Esta exibição pode ajudá-lo a determinar quais fontes de dados são mais usadas e quais são menos usadas. É possível filtrar as informações que visualiza ao selecionar o nome do cliente do Bridge, a fonte de dados e o intervalo de tempo.

Esta exibição mostra um instantâneo da atividade do Tableau Cloud durante os últimos 30 dias.

![Um painel que apresenta o uso da fonte de dados do Bridge e a atividade do usuário nos últimos sete dias.](/tableau/current/pt-br/online/pt-br/Img/adminview_bridge_datasources.png)

A parte superior da exibição mostra como as fontes de dados são usadas no Intervalo de tempo que você especifica (o padrão é os últimos 7 dias):

- Qual a utilização de fonte de dados por projeto — mostra a contagem total de utilização de fonte de dados por projeto, baseada nos filtros que você define. Focalize sobre uma marca para ver o número de vezes que uma fonte de dados foi usada. Selecione a marca para atualizar as outras seções da exibição com base na sua seleção.
- Qual a utilização total de fonte de dados por dia — Mostra a contagem total de utilização de fonte de dados por dia, baseada nos filtros que você define. Focalize sobre um ponto na linha para ver a contagem. Selecione o ponto para atualizar as outras seções da exibição com base na sua seleção.

Dois gráficos de barra na parte inferior da exibição mostram os resultados que passam pelo filtro Interações mínimas. Mostram quais fontes de dados são mais usadas, e quem usa com mais frequência as fontes de dados. Somente as fontes de dados e usuários com contagens de interação maiores ou iguais ao valor de interações mínimas são exibidas:

- Quais fontes de dados são mais usadas — É uma lista das fontes de dados mais usadas. Como nas outras seções da exibição, a informação é limitada por filtros e por qualquer seleção que você fizer.
- Quem usa as fontes de dados com mais frequência — Mostra os usuários que usam com mais frequência as fontes de dados. Isso é afetado por filtros e qualquer seleção feita.