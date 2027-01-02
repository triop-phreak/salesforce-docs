---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a01697db8b6c07ee342c2eb7dca2359276bbc4108a339ea520d1764cff318b9a
title: Desempenhos das exibições
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b598acc196907a929fd626eef7401f0aa94ce96e490c65019dfac4ae523c074
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Pular para o conteúdo principal](#main-content)

# Desempenhos das exibições

**Observação:** esta exibição só está disponível para administradores de servidor. Para acessar exibições de servidor em implantações de vários sites, clique no menu do site e selecione **Gerenciar todos os sites**. Para obter informações sobre como navegar em exibições administrativas, consulte [Exibições administrativas](https://help.tableau.com/v0.0/server-linux/pt-br/adminview.htm) .

A exibição administrativa de Desempenho das exibições exibe o tempo necessário para as exibições serem carregadas e quantas sessões estão sendo executadas ao mesmo tempo no servidor.

**Importante:** se você atualizar de uma versão mais antiga do Tableau Server para a versão 2025.1.x ou posterior, esteja ciente de que a maneira como a exibição é calculada faz parecer que os tempos de carregamento aumentam significativamente. Isso não reflete uma alteração real no desempenho da exibição. Isso se deve a uma mudança na forma como o gráfico é exibido.

![Um gráfico de série temporal exibe os tempos de carregamento das exibições na semana passada, um gráfico de barras ilustra as contagens de sessões e um gráfico de barras horizontais delineia as exibições individuais.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_performance_of_views.png)

Você pode comparar os picos no número de sessões com picos em períodos de carregamento lento, para identificar as horas do dia em que o tráfego intenso do usuário está tornando o servidor mais lento. Você também pode consultar cada exibição por tempo de carregamento para compreender quais exibições demoram mais para carregar.

Algumas exibições podem demorar muito para carregar, independentemente de quando são visualizadas. Você pode identificar quais pastas de trabalho precisam ser otimizadas com a exibição administrativa Estatísticas para tempos de carregamento. Algumas maneiras simples de otimizar as pastas de trabalho incluem:

- Exibir menos informações em cada exibição.
- Dividir as exibições.
- Reduzir o número de filtros.
- Usar extrações de dados.