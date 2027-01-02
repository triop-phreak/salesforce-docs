---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 300e35e71d6b3e2ab2e175d3d6601bb5f929c98533732c929f3edbb2e58b66da
title: Criar ou modificar uma agenda
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e8c0a3ef71731c0cf71aa951a4fdbdaa6ccff3dff792d6b6386cb7e7c1079fb
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar ou modificar uma agenda

A página Agendas é acessível apenas pelos administradores do Tableau Server. Ela apresenta uma lista de agendas que inclui o nome, o tipo, a que se destinam (escopo), o número de tarefas, o comportamento (processamento serial ou simultâneo) e quando elas estão agendadas para execução.

**Observação**: se as agendas personalizadas para assinaturas forem habilitadas em um ou mais sites, os usuários controlarão as agenda de suas assinaturas nesses sites. Para saber mais, consulte [Habilitar agendas personalizadas para assinaturas](https://help.tableau.com/current/server-linux/pt-br/schedule_enable_custom.htm).

## Para criar uma nova agenda

1. Em um site, clique em Agendas.
2. Clique em **Nova agenda**.

![Uma caixa de diálogo de criação de cronograma com status do site, análise e configurações. Uma lista de opções de status do site inclui painel de controle, estatísticas de conteúdo não utilizado e uso de licença baseado em login.](/tableau/current/pt-br/server-linux/pt-br/Img/new-schedule-create.png)

4. Especifique um Nome descritivo para a agenda.
5. Selecione um **Tipo de tarefa** com a qual a agenda lidará: atualizações de extrações, execuções de fluxos ou entregas de inscrições.
6. Você deve definir uma prioridade de 1 a 100, onde 1 é a prioridade mais alta. Essa é a prioridade que será atribuída às tarefas por padrão. Se duas tarefas estiverem pendentes na fila, o processador em segundo plano avaliará a prioridade da tarefa em relação às atualizações de extração e fluxos, e a prioridade da agenda em relação às assinaturas para determinar qual será executada primeiro. Para obter mais informações, consulte [Como os Trabalhos do servidor agendados são priorizados](https://help.tableau.com/current/server-linux/pt-br/task_prioritization.htm).
7. Execução: escolha se uma agenda será executada em paralelo ou em série. Agendas que são executadas em paralelo são executadas em todos os processos do processador em segundo plano para que sejam concluídas com mais rapidez.
    
    **Observação:** as agendas para a mesma pasta de trabalho sempre serão executadas em série, mesmo que você defina essa opção em paralelo.
8. Conclua a definição da agenda. É possível definir uma agenda por hora, dia, semana ou mês. A **frequência** é preenchida automaticamente com base nas seleções efetuadas.
    
    ![Um menu de navegação com status do site, análise e configurações. Uma lista de opções de status do site inclui painel de controle, estatísticas de conteúdo não utilizado e uso de licença baseado em login.](/tableau/current/pt-br/server-linux/pt-br/Img/new-schedule-monthly.png)
9. Clique em Criar.

## Para modificar uma agenda existente

1. Navegue até a página Agendas.
2. Selecione uma agenda existente, clique na seta suspensa Ações e, em seguida, selecione **Editar configurações**.
    
    ![Uma lista de atualizações de extração agendadas com opções para editar configurações, executar agora, renomear ou excluir.](/tableau/current/pt-br/server-linux/pt-br/Img/sched8.png)
3. Conclua a definição da agenda e clique em Salvar.

## Regras de criação e modificação de agendas

Estas são as regras que você deve seguir ao criar novas agendas ou modificar agendas existentes.

**Observação:** se você tiver agendas que não seguem essas regras, deve modificá-las de acordo. Não seguir as regras pode resultar em um comportamento inesperado e as tarefas podem não ser executadas no horário agendado.

- As agendas executadas a cada 15 ou 30 minutos devem ter horários de início e término na hora. Exemplos de hora: das 05:00 às 06:00.

- As agendas diárias de qualquer recorrência devem ter o mesmo minuto de início e de término. Por exemplo, das 10:35 às 16:35. A hora pode ser diferente. No entanto, se a agenda diária for definida para acontecer apenas uma vez por dia, ela só precisa da hora de início e não da hora de término.

## Consulte também

[Gerenciar tarefas](https://help.tableau.com/current/server-linux/pt-br/task.htm)

[Agendas de atualização de extrações](https://help.tableau.com/current/server-linux/pt-br/publish.htm)

[Agendar tarefas de fluxo](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_schedule_flow_task.htm)