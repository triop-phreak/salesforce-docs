---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bb72ff5440cb3414ba45cf17438dace044927a1845b6561754145a90f3d83f5
title: Tráfego para fontes de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c317dc3c32a4e807d13b589475dea4d2b41bc211edac414a279f27cbfdd72581
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Pular para o conteúdo principal](#main-content)

# Tráfego para fontes de dados

O Tráfego para fonte de dados fornece a capacidade de ver a utilização das fontes de dados na sua instalação do Tableau Server . Isso pode ajudá-lo a determinar quais fontes de dados são mais usadas e quais são menos usadas. É possível filtrar as informações que visualiza ao selecionar a fonte de dados, a ação adotada nessa fonte de dados e o intervalo de tempo. Os administradores de servidor podem especificar o site.

![Um gráfico de linhas exibe o uso total diário da fonte de dados nos últimos sete dias, com pico de 35 em 30 de janeiro.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_datasource.png)

Uma linha de tempo na parte superior da exibição mostra como as fontes de dados são usadas em um intervalo de tempo que você especifica (o padrão é os últimos 7 dias):

- Qual a utilização total de fonte de dados por dia — Mostra a contagem total de utilização de fonte de dados por dia, baseada nos filtros que você define. Focalize o ponteiro do mouse sobre um ponto na linha para ver a contagem. Selecione o ponto para atualizar as outras seções da exibição com base na sua seleção.

Dois gráficos de barra na parte inferior da exibição mostram os resultados que passam pelo filtro Interações mínimas na parte superior da exibição. Mostram quais fontes de dados são mais usadas, e quem usa com mais frequência as fontes de dados. Somente as fontes de dados e usuários com contagens de interação maiores ou iguais ao valor de interações mínimas são exibidas:

- Quais fontes de dados são mais usadas — É uma lista das fontes de dados mais usadas. Como nas outras seções da exibição, a informação é limitada por filtros e por qualquer seleção que você fizer.
- Quem usa as fontes de dados com mais frequência — Mostra os usuários que usam com mais frequência as fontes de dados. Isso é afetado por filtros e qualquer seleção feita.