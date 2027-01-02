---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e93802beedd9bc3ba92799a1ae7b4e91f4d1a3b2ea7ebad89971118ff3632194
title: "Etapa 3: Criar agendas para tarefas de fluxo"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server/pt-br/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19e0018b2f9e27dac58d09f96739b108ccee0f852e2bab8ab971b562894f28b4
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Etapa 3: Criar agendas para tarefas de fluxo

## Criar uma nova agenda:

1. Na guia **Agendas**, clique em **Nova Agenda**.
    
    ![A guia Agendas no Tableau Server ou Tableau Cloud mostra o botão Novas agendas.](/tableau/current/pt-br/server/pt-br/Img/prep_conductor_schedules.png)
2. Insira as seguintes informações na caixa de diálogo **Nova agenda** e clique em **Criar**.
    
    - **Nome:** digite um nome descritivo para a agenda. Normalmente, isso inclui a descrição da frequência da agenda.
    - **Tipo:** selecione Fluxo como o tipo de tarefa.
    - **Prioridade:** defina uma prioridade padrão de 1 a 100, em que 1 é a prioridade mais alta. Esse valor será atribuído às tarefas por padrão. Se duas tarefas estiverem pendentes na fila, aquela com a prioridade mais alta será executada primeiro. Se não houver prioridade de tarefa atribuída, o padrão será 0, que é a prioridade mais alta. Somente os administradores podem alterar a prioridade da tarefa. Para obter mais informações, consulte [Como os trabalhos do servidor agendados são priorizados](https://help.tableau.com/current/server/pt-br/task_prioritization.htm).
    - **Execução:** escolha se um agendamento será executado em paralelo ou em série. Agendas executadas em paralelo são executadas em todos os processos do processador em segundo plano disponíveis para que possam ser concluídas mais rapidamente.
    - Tarefas vinculadas (versão 2021.3 e posterior): marque a caixa de seleção se a agenda puder ser usada para agendar fluxos para execução um após o outro. Tarefas vinculadas requerem um método de execução Paralelo.
        
        A partir da versão 2022.1, esta opção é habilitada por padrão. Em versões anteriores, o administrador do servidor deve habilitar primeiro as tarefas vinculadas para o servidor, antes que você possa configurar agendamentos para oferecer suporte a tarefas vinculadas. Para obter mais informações, consulte [Etapa 2: Configurações de fluxo para o Tableau Server](https://help.tableau.com/current/server/pt-br/prep_conductor_configure_server_site_settings.htm).
    - **Frequência:** você pode definir uma agenda horária, diária, semanal ou mensal.
        
        ![A caixa de diálogo Criar agenda no Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/prep_conductor_new_schedule.png)

## Próxima etapa

[Etapa 4: Lista de permissões para locais de entrada e saída](https://help.tableau.com/current/server/pt-br/prep_conductor_configure_network_shares.htm)

### Quem pode fazer isso

Os administradores do Tableau Server podem criar e modificar as agendas. As agendas são criadas no nível do servidor e aplicam-se a todos os sites em um servidor.