---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a804ea3ebc4ea4b59ef96690b0a021f6621846dac4750374f8df40eaeee929f
title: "Etapa 3: Criar agendas para tarefas de fluxo"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 402ed890e4a6f601ff688f0b821c28d4c4cc53077b1b15c7441d0167e15378e4
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Etapa 3: Criar agendas para tarefas de fluxo

## Criar uma nova agenda:

1. Na guia **Agendas**, clique em **Nova Agenda**.
    
    ![A guia Agendas no Tableau Server ou Tableau Cloud mostra o botão Novas agendas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_schedules.png)
2. Insira as seguintes informações na caixa de diálogo **Nova agenda** e clique em **Criar**.
    
    - **Nome:** digite um nome descritivo para a agenda. Normalmente, isso inclui a descrição da frequência da agenda.
    - **Tipo:** selecione Fluxo como o tipo de tarefa.
    - **Prioridade:** defina uma prioridade padrão de 1 a 100, em que 1 é a prioridade mais alta. Esse valor será atribuído às tarefas por padrão. Se duas tarefas estiverem pendentes na fila, aquela com a prioridade mais alta será executada primeiro. Se não houver prioridade de tarefa atribuída, o padrão será 0, que é a prioridade mais alta. Somente os administradores podem alterar a prioridade da tarefa. Para obter mais informações, consulte [Como os trabalhos do servidor agendados são priorizados](https://help.tableau.com/current/server/pt-br/task_prioritization.htm).
    - **Execução:** escolha se um agendamento será executado em paralelo ou em série. Agendas executadas em paralelo são executadas em todos os processos do processador em segundo plano disponíveis para que possam ser concluídas mais rapidamente.
    - Tarefas vinculadas (versão 2021.3 e posterior): marque a caixa de seleção se a agenda puder ser usada para agendar fluxos para execução um após o outro. Tarefas vinculadas requerem um método de execução Paralelo.
        
        A partir da versão 2022.1, esta opção é habilitada por padrão. Em versões anteriores, o administrador do servidor deve habilitar primeiro as tarefas vinculadas para o servidor, antes que você possa configurar agendamentos para oferecer suporte a tarefas vinculadas. Para obter mais informações, consulte [Etapa 2: Configurações de fluxo para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_configure_server_site_settings.htm).
    - **Frequência:** você pode definir uma agenda horária, diária, semanal ou mensal.
        
        ![A caixa de diálogo Criar agenda no Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_new_schedule.png)

## Próxima etapa

[Etapa 4: Lista de permissões para locais de entrada e saída](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_configure_network_shares.htm)

### Quem pode fazer isso

Os administradores do Tableau Server podem criar e modificar as agendas. As agendas são criadas no nível do servidor e aplicam-se a todos os sites em um servidor.