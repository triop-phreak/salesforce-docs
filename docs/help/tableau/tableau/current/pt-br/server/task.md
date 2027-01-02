---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ffb3044270b8e3501fa71b76588df687fcd2afcf8c127fdfa3a24cca772f740
title: Gerenciar tarefas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/task.md
canonical_url: https://help.tableau.com/current/server/pt-br/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaad3e19836ae930c870be8e0c0cc18c84cbabb00a949066d0dad2b9d53490b5
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar tarefas

Os administradores podem alterar a prioridade das atualizações de extração agendadas relacionadas a outras tarefas do servidor, atualizar manualmente as extrações ou excluir as agendas. Eles também podem alterar a prioridade para agendas de fluxo.

## Gerenciar tarefas de atualização

1. Entre no site que tem as agendas que deseja gerenciar e clique em Tarefas.
2. Selecione uma ou mais atualizações de extração agendadas.
3. No menu Ações, faça o seguinte:
    
    - Selecione Alterar agenda e escolha uma nova agenda na lista.
    - Selecione Executar agora para atualizar manualmente.
        
        **Observação:** caso uma extração não tenha uma atualização agendada, você poderá atualizá-la sob demanda na página Conexões de dados.
    - Selecione Alterar prioridade e insira um número entre 1 e 100 para mover a extração para cima ou para baixo na lista de prioridade.
        
        ![Uma caixa de diálogo para alterar a prioridade de atualização de um extrato selecionado.](/tableau/current/pt-br/server/pt-br/Img/sched5.png)
    - Selecione Excluir para remover totalmente o agendamento das fontes de dados selecionadas.

## Gerenciar tarefas de fluxo

Os administradores podem alterar a frequência de uma agenda de fluxo, alterar a prioridade, bem como editar uma agenda para um fluxo ou executar manualmente o fluxo, tudo na página Tarefas.

1. Entre no site que tem as agendas que deseja gerenciar e clique em Tarefas.
2. Na guia Fluxo, selecione um ou mais fluxos que deseja gerenciar.
3. No menu Ações, faça o seguinte:
    
    - Selecione Executar agora para executar os fluxos manualmente.
    - Selecione Editar tarefa para editar a tarefa de fluxo.
    - Selecione Alterar agenda, escolha uma nova agenda na lista e selecione Alterar frequência.
    - Selecione Alterar prioridade e insira um número entre 1 e 100 para mover o fluxo para cima ou para baixo na lista de prioridade.
        
        ![Caixa de diálogo Prioridade de mudanças.](/tableau/current/pt-br/server/pt-br/Img/prep_schedule_tasks_change_priority.png)
    - Selecione Excluir para remover totalmente o agendamento dos fluxos selecionados.

## Consulte também

[Habilitar o agendamento da atualização de extração e a notificação de falha](https://help.tableau.com/current/server/pt-br/schedule_enable.htm)