---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae768f749bc8ce70875e351d8e274931d585132c013e0a09c971b9f70d06cd85
title: Gráficos de desempenho da Resource Monitoring Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66677933f68753246248105d1841d7b114715d1a61e5921f7bfc53b80919974c
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Gráficos de desempenho da Resource Monitoring Tool do Tableau

O Resource Monitoring Tool do Tableau inclui painéis que ajudam a monitorar e analisar várias métricas de desempenho, como uso de recursos de hardware, atividade do usuário e status dos processos do Tableau Server. Eles podem ser úteis para identificar gargalos de desempenho e a integridade geral do Tableau Server.

Esse tópico descreve as informações nos gráficos da página **Desempenho.** A página de desempenho fornece uma visão do painel da integridade geral do Tableau Server e inclui as seguintes guias:

1. **Ambiente:** um painel das métricas de desempenho específicas para o ambiente que você selecionou.
2. **Servidores:** concentra-se nas métricas de recursos de hardware.
3. **Insights:** destaca as visualizações mais lentas e as atualizações de extração mais longas.
4. **Status:** status dos processos do Tableau Server. Informações sobre cada processo nos nós, estejam eles ativos, ocupados ou inativos. Isso é semelhante ao que você pode ver na página Configurações do Tableau Server.

![Menu suspenso Desempenho no Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/rmt-perf-charts-tabs.png)

## Guia Ambiente

Os gráficos na guia de ambiente fornecem uma visão geral da integridade do Tableau Server.

- O lado esquerdo da página tem métricas relacionadas a recursos: Desempenho, Processos do Tableau e Tarefas em segundo plano.
- Os gráficos do lado direito se concentram na atividade do usuário e no impacto: Usuários simultâneos, Solicitações de carregamento de exibição lenta e Solicitações de carregamento de exibição total.

> [!TIP]
> 
> **Dicas de navegação:**  
> No canto superior esquerdo da página, você pode selecionar uma linha do tempo que será aplicada a todos os gráficos desta página. Você também pode selecionar um intervalo de tempo escolhendo uma parte de um gráfico específico (seleção de intervalo).  
> \- Quando você faz uma seleção de intervalo nos gráficos de desempenho de hardware e tarefas em segundo plano, a linha do tempo atua como um filtro para todos os gráficos nesta guia.  
> \- Quando você fizer uma seleção de intervalo no carregamento de exibição lenta e gráficos de atividades do usuário, será automaticamente levado para a página Atividade que fornece mais detalhes para o intervalo de tempo selecionado.

### Gráfico de desempenho

As informações neste gráfico mostram a integridade geral e o uso dos recursos de hardware para cada nó do Tableau Server. Os recursos de hardware incluídos neste gráfico são CPU, memória, fila de disco e rede.

**Observação:** as informações de rede não estão disponíveis e não têm suporte no momento para o Tableau Server em execução no Linux.

### Gráfico de processos do Tableau

Use este gráfico para obter mais detalhes sobre um nó específico e os processos em execução nesse nó. **A partir de 2021.4**, quase todos os processos do Tableau Server são rastreados, com algumas exceções, como controlador de cluster e processo configurados externamente ao cluster do Tableau Server, como repositório externo, repositório de arquivos externo e Independent Gateway. Este gráfico permite que você identifique os processos que estão aumentando a utilização da CPU ou da memória em um nó específico. O gráfico é atualizado dinamicamente para destacar os dez principais processos que estão usando a maioria dos recursos em um nó para o período selecionado.

**Observação:** alguns subprocessos do Tableau Server, como tabprotosrv, postgres e gateway, não são capturados pelo RMT Server e podem causar discrepâncias aparentes entre o gráfico Desempenho e a soma de todos os valores do gráfico Processos do Tableau.

### Gráfico de tarefas em segundo plano

O gráfico é uma visão geral do volume de tarefas em segundo plano, categorizadas pelo tipo de tarefa. Use o botão de alternância para ver o número total de tarefas, a duração média dessas tarefas e um histograma que mostra o tempo de execução para o período selecionado. Essa pode ser uma maneira rápida de fazer uma busca detalhada e ver quais tarefas estão demorando muito para serem executadas.

### Gráfico de usuários simultâneos

Este gráfico mostra o número de usuários que enviaram solicitações no tempo selecionado.

**Observação:** quando você seleciona uma parte deste gráfico, ele vai automaticamente para a página de atividade relacionada e mostra as informações para aquele período específico.

### Gráfico de solicitações de carregamento de exibição lenta

Este gráfico usa uma **linha de base** que é estabelecida para cada exibição e a usa para comparar o tempo que leva para renderizar aquela exibição e determinar se a exibição está demorando mais do que o esperado.

**Na versão 2021.4** a linha de base é estabelecida calculando o valor médio das primeiras 10 vezes que uma pasta de trabalho específica é renderizada.

**Na versão 2021.4.1** e posterior, a linha de base é estabelecida calculando o percentil 95 de 50 vezes que uma pasta de trabalho específica é renderizada com sucesso.

Quando uma linha de base é estabelecida, toda vez que a mesma pasta de trabalho é renderizada no futuro, o tempo gasto para carregá-la é então comparado à sua linha de base. Dependendo se o tempo gasto para renderizar a exibição está dentro do intervalo esperado ou em vários graus fora do intervalo esperado, eles são categorizados da seguinte forma:

- **Normal:** <= 2x a linha de base
- **Longo:** > = 2x a linha de base
- **Muito longo:** >= 4x a linha de base
- **Falha:** falha ao carregar ou resultou em erro

Essa linha de base e as comparações se aplicam apenas à renderização inicial da exibição. Ela se aplica a ações subsequentes, como seleções de filtro. Além disso, quando você publica uma nova versão da pasta de trabalho, ela dispara um recálculo da linha de base.

**Observação:** quando você seleciona uma parte deste gráfico, ele vai automaticamente para a página de atividade relacionada e mostra as informações para aquele período específico.

Para obter uma orientação detalhada sobre como usar este gráfico e investigar o desempenho com renderização de exibição, consulte [Investigação de solicitações de carregamento de exibição lenta](https://help.tableau.com/current/server-linux/pt-br/rmt-slow-view-load-requests.htm) .

### Gráfico de solicitações de carregamento de exibição lenta

Esse gráfico dá uma ideia geral de quantas exibições foram renderizadas em um período. Ele é útil para avaliar o escopo do impacto de um incidente específico.

**Observação:** quando você seleciona uma parte deste gráfico, ele vai automaticamente para a página de atividade relacionada e mostra as informações para aquele período específico.

## Guia Servidores

Os gráficos nesta guia fornecem uma visão mais detalhada do gráfico de **Desempenho** na guia **Ambiente.**

## Guia Informações

### Exibições mais lentas

Este gráfico mostra as exibições mais lentas ordenadas por duração média do carregamento da exibição. O indicador de ponto laranja representa a maior duração do carregamento da exibição. O período representado aqui é o intervalo completo de dados disponíveis, o padrão é 2 semanas.

### Atualizações de extração mais longas

Este gráfico mostra as tarefas Atualizar extração mais lentas ordenadas por duração. As extrações da fonte de dados e as extrações da pasta de trabalho são consideradas. Elas podem ser distinguidas pelo ícone ao lado do nome. O período representado aqui é o intervalo completo de dados disponíveis, o padrão é 2 semanas.

## Guia Status

Essa guia lista os processos do Tableau Server e os status em cada nó do cluster do Tableau Server. Isso não inclui os processos do Tableau Server configurados externamente ao cluster do Tableau Server, como Repositório Externo, Armazenamento de Arquivo Externo e Independent Gateway.

## Quem pode fazer isso

Qualquer usuário da Resource Monitoring Tool pode visualizar os gráficos.

## Tópicos relacionados

- [Monitore o desempenho do Tableau Server com a Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-charts.htm)
- [Páginas de atividade da Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-activity-charts.htm)
- [Páginas de conteúdo da Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-content-pages.htm)