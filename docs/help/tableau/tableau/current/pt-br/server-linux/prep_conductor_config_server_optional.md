---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e421464640df9c4d18a9b8ac325656bd552f27993ab2be0ae5ac70d56016506a
title: "Etapa 5: Configurações opcionais do servidor"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_config_server_optional.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_config_server_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6af9b12a6c8374b0258543ba00f8ef0223372333b7c170d4568b8c354fd0bd05
description: Configure optional Tableau Server settings for flow timeouts and suspended tasks.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Etapa 5: Configurações opcionais do servidor

As opções descritas neste tópico não são necessárias para habilitar a publicação e o agendamento de fluxos no Tableau Server. Elas podem ser usadas para personalizar seu ambiente de acordo com suas necessidades.

## Definir o período de tempo limite para fluxos

Defina limites de tempo para duração de execução de um fluxo de forma a garantir que as tarefas subsequentes não sejam impedidas devido a tarefas interrompidas. As duas opções de comando _tsm_ a seguir determinam quanto tempo uma tarefa de fluxo pode ser executada antes que a tarefa em segundo plano do fluxo seja cancelada. Esses dois comandos determinam o valor total de tempo limite para tarefas de fluxo.

O `backgrounder.default_timeout.run_flow` número de segundos antes de uma tarefa de execução de fluxo ser cancelada.

Por exemplo:

`tsm configuration set -k backgrounder.default_timeout.run_flow -v <new value>`

`tsm pending-changes apply`

(Valor padrão: 14400 segundos ou 4 horas)

O comando `backgrounder.extra_timeout_in_seconds` define o número de segundos além da configuração em `backgrounder.querylimit` antes de um processador em segundo plano ser cancelado. Essa configuração garante que um trabalho interrompido não retenha os trabalhos subsequentes. A configuração aplica-se a processos listados em `backgrounder.timeout_tasks`.

Por exemplo:

`tsm configuration set -k backgrounder.extra_timeout_in_seconds -v <value>`

(Valor padrão: 1800 segundos ou 30 minutos)

Verifique os recursos disponíveis nos fluxos de execução do servidor. Recomenda-se que você tenha um nó dedicado para o Tableau Prep Conductor.

## Definir o limite para tarefas de fluxo suspensas

Por padrão, uma tarefa de fluxo é suspensa após 5 falhas consecutivas de tarefas de fluxo. Para alterar o número limite das falhas de tarefa de fluxo que podem ocorrer antes de serem suspensas, use o seguinte comando de conjunto de configurações tsm:

`tsm configuration set -k backgrounder.flow_failure_threshold_for_run_prevention -v <number>`

Isso define o limite para o número de tarefas de fluxo consecutivas com falhas necessárias antes de suspender as tarefas. Esta é uma configuração em todo o servidor.

### Quem pode fazer isso

Os administradores do Tableau Server podem fazer alterações nas configurações do servidor.