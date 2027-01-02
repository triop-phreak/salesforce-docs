---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d8e9130b78746040638ca4277fee62760c79e8d21cc64f497f53903f3c2e566
title: Processos do Processador em segundo plano do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_backgrounder.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_backgrounder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e7c8137053808dc0d578bff304f8139fa9e7ac222186f7b26365ce331235045
description: Understand the Tableau Server Backgrounder process that runs server jobs.
---
[Pular para o conteúdo principal](#main-content)

# Processos do Processador em segundo plano do Tableau Server

O processo do Processador em segundo plano executa trabalhos de servidor, incluindo atualizações de extração, assinaturas, execuções de fluxo e alertas orientados por dados. Os trabalhos são iniciados tanto a partir de tarefas programadas quanto ao iniciarem manualmente usando o comando 'Executar agora', a API REST ou o tabcmd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Backgrounder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Backgrounder  é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Backgrounder  são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>backgrounder</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece se ocorrer uma falha em um Processador em segundo plano? As tarefas no processo com falha do Processador em segundo plano são repetidas assim que o processo for recuperado. A maioria das tarefas em segundo plano é agendada para ser executada periodicamente, e a mesma tarefa em segundo plano será escolhida e executada normalmente no próximo horário agendado por um Processador em segundo plano em funcionamento.

Os processos do Processador em segundo plano são reiniciados automaticamente, desde que o computador não tenha problemas, e as tarefas com falha serão repetidas.

Para tornar o Processador em segundo plano altamente disponível, configure uma ou mais instâncias para executar em vários nós do cluster.

## Gestão de recursos do Processador em segundo plano

Os Processadores em segundo plano, como mencionado anteriormente neste tópico, executam tarefas do servidor, e podem usar muitos recursos. Há várias maneiras de gerenciar os recursos que o Processador em segundo plano precisa para executar as tarefas do servidor:

- Aumentar a quantidade de instâncias em um nó específico: o Processador em segundo plano é de encadeamento único. Ele só pode lançar um único trabalho de cada vez. Adicionar mais instâncias do processador em segundo plano a um nó pode aumentar o número de trabalhos que podem ser executados em paralelo nesse nó, mas tenha em mente que cada trabalho iniciado pode usar vários segmentos. Você pode adicionar instâncias de Processadores em segundo plano até metade do número de núcleos. Ao decidir onde e quantos Processadores em segundo plano executar, considere que cada processo do Processador em segundo plano iniciado para um trabalho pode usar vários segmentos, então adicionar instâncias do Processador em segundo plano pode limitar a eficácia de cada processo. Também tenha em mente como outros processos de servidor afetarão a capacidade disponível de cada máquina.
- Isolar o processo do processador em segundo plano: se estiver executando o Tableau Server em um cluster de vários nós, poderá dedicar um ou mais nós para a execução do Processador em segundo plano. Para obter mais informações, consulte [Configurações de linha de base recomendadas](https://help.tableau.com/current/server-linux/pt-br/server_baseline_config.htm).
- Funções do nó: também é possível separar o tipo de trabalho ou carga de trabalho que o Processador em segundo plano em um nó faz. Por exemplo, você pode ter um nó dedicado apenas à execução de atualizações de extrações. Para obter mais informações, consulte [Gerenciamento de carga de trabalho por meio das funções de nó](https://help.tableau.com/current/server-linux/pt-br/server_node_roles.htm).
- Restringir os usuários de executar trabalhos manualmente: atualmente, os usuários podem executar atualizações de extração, execução de fluxo e assinaturas usando a interface na Web, a API REST e comandos tabcmd, e podem executá-los a qualquer hora do dia. Isso pode usar recursos do servidor durante os períodos em que o servidor está ocupado fazendo outras atividades. A partir do Tableau Server 2020.1, uma nova configuração Executar agora permite que o administrador do servidor escolha se permite ou não que os usuários executem trabalhos manualmente. Ao desativar a opção Executar agora, você tem um melhor controle sobre como os processadores em segundo plano são utilizados, além de ser capaz de prever melhor a carga. Isso não se aplica ou afeta trabalhos gerados para tarefas agendadas. Para obter mais informações sobre como configurar esta configuração, consulte [Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server-linux/pt-br/maintenance_set.htm).

## Conteúdo relacionado

- [Melhora do desempenho da sincronização de grupos](https://help.tableau.com/current/server-linux/pt-br/groups_globalsync.htm#Improvin)