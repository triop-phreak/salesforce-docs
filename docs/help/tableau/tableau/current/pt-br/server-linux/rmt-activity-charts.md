---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65b420ce841ea6774a4172f15fb7e15bb59fb2352bc4cc01a086592378362ff9
title: Páginas de atividade da Resource Monitoring Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa3a7de3fb8ba550500bd58357b1af21df947f3461c60fff3627e3c50e39660b
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Páginas de atividade da Resource Monitoring Tool do Tableau

O Resource Monitoring Tool do Tableau inclui painéis que ajudam a monitorar e analisar várias métricas de desempenho, como uso de recursos de hardware, atividade do usuário e status dos processos do Tableau Server. Eles podem ser úteis para identificar gargalos de desempenho e a integridade geral do Tableau Server.

Este tópico descreve as informações na página **Atividade**. A página de atividades fornece o próximo nível de detalhe para o que é visto nos gráficos da página **Desempenho.** As seleções de filtro em qualquer um desses painéis são transportadas para o outro, para que você possa ver as informações correspondentes enquanto tenta identificar quaisquer problemas de desempenho.

A página de atividades inclui informações detalhadas sobre o seguinte:

- Sessões VizQL
- Tarefas em segundo plano
- Consultas de dados
- Carregamentos de exibição
- Exibições mais lentas

![Guia de atividade da Resource Monitoring Tool do Tableau.](/tableau/current/pt-br/server-linux/pt-br/Img/rmt-activity-tabs.png)

## Sessões VizQL

Mostra uma lista de todas as sessões VizQL no intervalo de tempo selecionado. Uma sessão VizQL é um conjunto de interações que um usuário tem com uma pasta de trabalho no Tableau Server.

Clique em uma ID de sessão para ver um gráfico de resumo e mais detalhes, como as solicitações feitas durante a sessão, a duração da solicitação e as sessões de pasta de trabalho relacionadas. Você também pode ver quaisquer consultas de dados relacionadas, incidentes que foram relatados e a atividade do ambiente filtrada para o mesmo período da sessão VizQL.

## Tarefas em segundo plano

Mostra uma lista de todas as tarefas de segundo plano no intervalo de tempo selecionado.

Clique na hora de início da tarefa para ver mais detalhes sobre a tarefa em segundo plano, incluindo um resumo que mostra uma comparação entre o tempo que levou para concluir a tarefa e a duração média de tempo para concluir tarefas semelhantes. Você também pode ver quaisquer incidentes relacionados que foram relatados e a atividade geral do ambiente durante o tempo em que esta tarefa foi executada.

Clique no nome do site para ver mais informações sobre ele, incluindo o número de pastas de trabalho, exibições e sessões VizQL para cada projeto nesse site.

## Consultas de dados

Mostra uma lista de todas as consultas de dados durante o intervalo de tempo selecionado.

Clique em uma consulta para ver os detalhes de desempenho da consulta, o texto completo da consulta e os detalhes da conexão.

## Carregamentos de exibição

Mostra a lista de visualizações renderizadas no intervalo de tempo selecionado.

O filtro **Categoria de gravidade de tempo de carregamento** permite filtrar as exibições que estão demorando muito mais para carregar do que o normalmente esperado. Isso usa o mesmo conceito de linha de base e comparações usadas no Gráfico de **Solicitação de carregamento de exibição lenta.** A linha de base é estabelecida calculando o valor médio das primeiras 10 vezes que uma pasta de trabalho específica é renderizada. Quando uma linha de base é estabelecida, toda vez que a mesma pasta de trabalho é renderizada no futuro, o tempo gasto para carregá-la é então comparado à própria linha de base.

As categorias para a gravidade do tempo de carregamento são as seguintes:

- **Normal:** <= 2x a linha de base
- **Longo:** > = 2x a linha de base
- **Muito longo:** >= 4x a linha de base
- **Falha:** falha ao carregar ou resultou em erro
- **Processando:** o cálculo da linha de base está em andamento e ainda não foi estabelecido.

## Exibições lentas

Mostra a lista de todas as exibições que demoraram mais tempo em ordem decrescente. Essa lista é baseada no tempo médio de duração do carregamento, em vez de uma comparação com uma linha de base. Você pode restringir essa lista filtrando por duração, editor, site ou uma exibição específica.

- Clique na exibição para ver mais detalhes sobre os tempos de carregamento. Você também pode ver quaisquer incidentes relacionados que foram relatados e a atividade geral do ambiente durante o tempo em que esta tarefa foi executada.
- Clique na pasta de trabalho para ver mais detalhes sobre uma pasta de trabalho específica.

## Quem pode fazer isso

Qualquer usuário da Resource Monitoring Tool pode visualizar os gráficos.

## Tópicos relacionados

- [Monitore o desempenho do Tableau Server com a Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-charts.htm)
- [Gráficos de desempenho da Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-performance-charts.htm)
- [Páginas de conteúdo da Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-content-pages.htm)