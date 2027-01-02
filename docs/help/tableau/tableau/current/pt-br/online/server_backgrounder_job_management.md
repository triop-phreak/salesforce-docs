---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd638bf1552ed138bb3b49d5200642db9a0dfe4e403c5336523e070cb794675f
title: Gerenciar trabalhos do Processador em segundo plano no Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/pt-br/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c0b2b7d7f8f25e99d41616125e9cb4efb409b6d695e83c4f7369874149f148a
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar trabalhos do Processador em segundo plano no Tableau Cloud

No Tableau Cloud, os usuários podem agendar atualizações de extração, assinaturas ou fluxos para serem executados periodicamente.Esses itens agendados são chamados de **Tarefas**.O processo do Processador em segundo plano inicia instâncias exclusivas dessas tarefas para executá-las no horário agendado.As instâncias exclusivas das tarefas iniciadas como resultado são chamadas de **Trabalhos**.Os trabalhos também são criados para execuções iniciadas manualmente, selecionando **Executar agora** na interface da Web, programaticamente por meio da API REST ou dos comandos tabcmd.

Por exemplo, uma tarefa de atualização de extração é criada para ser executada diariamente às 9:00.Essa é uma tarefa de atualização de extração e, todos os dias às 9:00, um trabalho será criado para o Processador em segundo plano executar.

A execução de todos esses trabalhos pode significar que o Processador em segundo plano usa muitos recursos várias vezes ao dia.Usando o recurso Gerenciamento de trabalhos, os administradores de site podem obter mais detalhes sobre esses trabalhos que ocorrem em seu Site e tomar medidas a respeito desses trabalhos, a fim de gerenciar melhor o uso de recursos do .

As configurações **Executar agora** na página de configurações **Geral** também possibilitam o gerenciamento dos recursos, permitindo ou impedindo que os usuários executem os trabalhos manualmente. Por padrão, essa opção é selecionada para permitir que os usuários executem os trabalhos manualmente.Limpe a caixa de seleção para evitar que os usuários executem os trabalhos manualmente.

A página Trabalhos que contém as informações sobre os trabalhos pode ser acessada, navegando até o menu **Tarefas existentes** do menu de navegação esquerdo.

**Observação:** as informações sobre os trabalhos só podem ser visualizadas pelos administradores do site.

## Visão geral

Este tópico descreve como exibir e entender as informações exibidas na página Trabalhos.

O site do Tableau Cloud vem com capacidade para atender a todas as necessidades analíticas dos usuários.A capacidade de um site inclui o armazenamento e as tarefas que precisam ser executadas no site para extrações, métricas, assinaturas e fluxos.(O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm).) A página de trabalhos permite monitorar as tarefas do seu site do Tableau Cloud.Para obter mais informações sobre a capacidade do site, consulte [Capacidade do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm).

Na parte superior da página, há estatísticas de alto nível para o número de trabalhos com **Falha**, **Concluídos** e **Cancelados** nas últimas 24 horas.A aplicação de filtros não altera esses valores.

![Tabela da página de trabalhos exibindo IDs de trabalho, status, tipos de tarefa e tempos de execução.](/tableau/current/pt-br/online/pt-br/Img/jobs_page.png)

Para cada trabalho gerado, há uma ID de trabalho, o status desse trabalho, a prioridade, o tipo de tarefa pelo qual o trabalho foi gerado, o conteúdo associado ao trabalho, o tempo de execução atual — se o trabalho estiver em andamento, o tempo de fila atual — se estiver em fila, bem como o tempo médio de execução e o tempo médio de fila.

Selecione um nome na coluna **Conteúdo** para acessar a página desse conteúdo.Se o conteúdo foi excluído, a coluna **Conteúdo** não mostra um nome ou link.

**Observação:** a prioridade de tarefas e agendamentos não pode ser ajustada no Tableau Cloud.

O Tableau registra tempos de execução históricos e os tempos em fila para calcular o tempo médio de execução e o tempo médio na fila.Os tempos médios de execução e os tempos médios de fila são calculados como médias ponderadas usando a seguinte fórmula: (tempo de execução atual ou média de tempo de fila x 4) + tempo de execução ou tempo de fila mais recente)/ 5.

Para obter mais informações sobre um trabalho e sua tarefa, selecione a ID de trabalho para abrir a página Detalhes da tarefa.Também é possível usar a ID de trabalho para encontrar o trabalho nas exibições administrativas.

### Detalhes da tarefa

A partir de outubro de 2026, a página **Detalhes da tarefa** mostra informações sobre a tarefa e o histórico de execução de um trabalho dos últimos 30 dias.Use-a para confirmar se uma tarefa está sendo executada conforme o esperado.Se algo der errado, é possível descobrir por que um trabalho falhou e quem é o proprietário do conteúdo, ou identificar padrões como falhas repetidas ou tempos de fila mais longos.

É possível abrir a página **Detalhes da tarefa** a partir da página Trabalhos de duas maneiras:

- Selecione uma ID de trabalho.
- Selecione as reticências ao lado da ID de trabalho e, em seguida, selecione **Visualizar detalhes**.

**Observação:** se o conteúdo associado a um trabalho foi excluído, selecionar a ID de trabalho abre uma caixa de diálogo em vez da página Detalhes da tarefa.

![Uma página Detalhes da tarefa exibindo as configurações da tarefa e uma tabela de histórico de execução de trabalhos.](/tableau/current/pt-br/online/pt-br/Img/task_details.png)

No alto da página, é possível ver informações sobre a tarefa:

- **Conteúdo**: o conteúdo associado à tarefa.Selecione o nome para acessar a página do conteúdo.
- **Proprietário do conteúdo**: o usuário que possui o conteúdo.
- **Projeto**: o projeto que contém o conteúdo.
- **Site**: o site que contém o conteúdo.
- **Última execução bem-sucedida**: a data e a hora da última vez em que a tarefa foi executada com sucesso.
- **Data e hora da próxima execução**: a data e a hora em que a tarefa está agendada para ser executada novamente.
- **Tempo médio de execução**: o tempo médio que os trabalhos da tarefa levam para serem executados, calculado como uma média ponderada dos trabalhos recentes da tarefa.
- **Tempo médio de fila**: o tempo médio que os trabalhos da tarefa aguardam na fila antes de começarem, calculado da mesma forma que o tempo médio de execução.
- **Tipo de tarefa**: o tipo de tarefa, como uma atualização de extração, assinatura ou fluxo.
- **Agendamento**: a frequência com que a tarefa é executada, incluindo a hora e o fuso horário.
- **Prioridade**: a prioridade da tarefa.Números menores têm maior prioridade.
- **Criador da tarefa**: o usuário que criou a tarefa.

A seção **Histórico de execução de trabalho**s lista cada trabalho que a tarefa gerou nos últimos 30 dias, com o trabalho mais recente primeiro.Role a tela para baixo para carregar trabalhos mais antigos.Para cada trabalho, é possível ver:

- **ID do trabalho**: o número da ID do trabalho.Use-a para localizar o trabalho nas exibições administrativas.
- **LUID de trabalho**: o identificador exclusivo do trabalho.Use-o para fazer referência ao trabalho na API REST.
- **Status**: o status do trabalho, como Concluído, Falha ou Cancelado.
- **Detalhes**: mensagens sobre o trabalho.Por exemplo, um trabalho de assinatura mostra quantas exibições foram enviadas com sucesso.Outras mensagens incluem um motivo de falha, uma mensagem de atraso ou o motivo pelo qual o trabalho foi cancelado.
- **Bridge**: para trabalhos de atualização do Bridge, o pool e o cliente do Bridge em que o trabalho foi executado.
- **Agendado em**: a data e a hora em que o trabalho foi agendado para execução.
- **Iniciado em**: a data e a hora em que o trabalho começou a ser executado.
- **Concluído em**: a data e a hora em que o trabalho foi concluído.
- **Tempo de fila**: o tempo que o trabalho esperou na fila antes de ser iniciado.
- **Tempo de execução**: o tempo que a tarefa levou para ser executada.

### Tipos de tarefa

Existem vários tipos de tarefas:

- Extrações: inclui a criação de extração, as atualizações de extração incrementais e as atualizações de extração completas.As extrações podem ser executadas em uma agenda ou manualmente com **Executar agora**.
    
    - Atualização do Bridge: inclui atualizações completas e incrementais de extratos que usam as agendas do Cloud.Para obter mais informações, consulte [Sobre os trabalhos de atualização do Bridge](#bridge).
- Assinaturas: inclui assinaturas para pastas de trabalho e exibições.As assinaturas podem ser executadas de acordo com um agendamento ou quando os dados são atualizados.Para obter mais informações, consulte [Criar uma assinatura para uma exibição ou pasta de trabalho](https://help.tableau.com/current/online/pt-br/subscribe_user.htm).
- Fluxo: inclui fluxos agendados e manuais.Consulte [Capacidade de tempo de execução do trabalho](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm) para obter informações sobre o tempo máximo de execução para fluxos e [Capacidade de trabalhos simultâneos](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm) para limites de capacidade ao executar trabalhos de fluxo simultâneos.Agendar mais fluxos do que o número de blocos de recursos que você possui pode resultar em erro.Consulte o artigo da Base de dados de conhecimento [Trabalho de fluxo pendente](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=pt-br) para obter mais informações.
- Criptografia: inclui o seguinte:
    
    - Extrair criptografia e descriptografia
    - Criptografia e descriptografia de fluxo
    - Rechaveamento de extrações e fluxos

### Filtros

É possível filtrar para ver apenas determinados trabalhos.Os filtros disponíveis são por tipo de Status do trabalho, Tipo de tarefa e Intervalo de tempo.Para o filtro Intervalo de tempo, você pode escolher entre 1 e 24 horas, em incrementos de quatro horas.

## Cancelamento de trabalhos

As atualizações de extração, assinaturas e trabalhos de execução de fluxo podem ser canceladas.Você pode cancelar apenas um trabalho de cada vez e não há suporte para a seleção de vários trabalhos de uma só vez para cancelamento.

Ao cancelar uma tarefa, um e-mail com o tempo que o trabalho foi cancelado, o conteúdo afetado e o tempo de execução do trabalho antes de ser cancelado será enviado para os destinatários selecionados na caixa de diálogo **Cancelar trabalho**.Além disso, você pode adicionar suas observações personalizadas a serem incluídas no e-mail.

Se você não selecionar nenhum destinatário, a tarefa será cancelada, mas nenhum e-mail será enviado.

Para cancelar um trabalho, selecione as reticências ao lado da ID de trabalho e use a caixa de diálogo para cancelar o trabalho:

![Botão Cancelar.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_cancel.png)

## Status

Há sete tipos de status em que os trabalhos podem estar e passar o mouse sobre cada status exibirá informações mais relevantes.

- **Concluído:** este trabalho aparece como **Concluído com êxito** e você pode ver a hora em que o trabalho foi concluído na dica de ferramenta exibida, ao passar o mouse sobre o status.
    
    ![Uma marca de seleção verde aparece ao lado da palavra “Concluído”.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_completed.png)
    
    ![Uma mensagem indica que um trabalho foi concluído com sucesso em 13 de junho de 2019, às 10h23.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_completed_tootip.png)
- **Em andamento:** este trabalho aparece como **Em Andamento**. O tempo pelo qual o trabalho está sendo executado é exibido na dica de ferramenta ao passar o mouse sobre o status.
    
    ![Ícone de Em andamento.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_inprogress.png)
    
    ![Uma dica de ferramenta mostrando o tempo de execução do trabalho em andamento.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_inprogress_tooltip.png)
- **Em andamento:** este trabalho está **Em andamento**, mas está **atrasado**. O Tableau rastreia os tempos médios de execução do mesmo trabalho e, se o tempo de execução atual for maior do que o tempo médio de execução, o trabalho será considerado atrasado.O tempo maior do que a média pelo qual o trabalho está sendo executado e o tempo médio de execução são fornecidos na dica de ferramenta exibida ao passar o mouse sobre o status.
    
    ![Ícone em andamento indicando um tempo de execução do trabalho maior do que as execuções anteriores.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_late.png)
    
    ![Uma dica de ferramenta mostrando o tempo de execução do trabalho em andamento que excede os tempos de execução anteriores.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_late_tooltip.png)
- **Pendente:** este trabalho está **Pendente** no momento, aguardando para ser executado quando houver capacidade disponível do Processador em segundo plano. O tempo pelo qual o trabalho está na fila é exibido na dica de ferramenta ao passar o mouse sobre o status.
    
    ![Ícone de Trabalho na fila.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_queued.png)
    
    ![Uma dica de ferramenta mostrando o tempo de fila em andamento.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_queued_tooltip.png)
- **Pendente:** o fluxo não pode ser executado porque o número de blocos de recursos é menor que o número de fluxos agendados, e o site atingiu seu limite de simultaneidade.
    
    ![Ícone de Trabalho na fila.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_queued.png)
    
    ![Uma notificação informando que um trabalho na fila não pode ser executado porque o site atingiu o limite de simultaneidade de atualização de extração.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_pending_flow.png)
- **Pendente:** este trabalho está **Pendente** no momento, mas está **atrasado**. O Tableau rastreia os tempos médios de fila do mesmo trabalho e, se o tempo de fila atual for maior do que o tempo médio de fila, o trabalho será considerado atrasado.O tempo maior do que a média pelo qual o trabalho está na fila é fornecido na dica de ferramenta exibida ao passar o mouse sobre o status.
    
    ![Ícone de Tarefa na fila indicando um tempo de fila maior do que as execuções anteriores.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_queued_late.png)
    
    ![Uma dica de ferramenta mostrando o tempo de fila em andamento que excede os tempos de fila anteriores.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_queued_late_toolip.png)
- **Cancelado:** este trabalho foi **Cancelado** por um administrador do Site.A hora em que o trabalho foi cancelado e o tempo em que foi executado antes do cancelamento são fornecidos na dica de ferramenta ao passar o mouse sobre o status.
    
    ![Um ponto de exclamação amarelo e a palavra "Cancelado".](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_canceled.png)
    
    ![Uma mensagem indica que um trabalho foi cancelado em 11 de junho de 2019 às 21h55 após ser executado por 29,5 minutos.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_canceled_tooltip.png)
- **Falha:** este trabalho está sendo exibido como **Falha**. A hora em que o trabalho falhou, o tempo em que foi executado antes de falhar e o motivo pelo qual o trabalho falhou são fornecidos na dica de ferramenta ao passar o mouse sobre o status.
    
    ![Um ponto de exclamação vermelho ao lado da palavra “Falha”.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_failed.png)
    
    ![A mensagem indica que uma tarefa falhou em 11 de junho de 2019 às 4h23 após ser executada por 51,6 minutos devido a credenciais inválidas.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_failed_tooltip.png)
- **Suspenso:** esta tarefa está sendo exibida como **Falha** com um ícone de pausa.Se a tarefa falhar 5 vezes consecutivamente, ela será suspensa.As tarefas suspensas ainda estão disponíveis, mas o Processador em segundo plano não criará trabalhos para essas tarefas até que sejam retomadas pelo usuário.
    
    ![Ícone de Trabalho suspenso.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_suspended.png)
    
    ![Uma dica de ferramenta explicando que tarefas suspensas não podem ser executadas.](/tableau/current/pt-br/online/pt-br/Img/backgrounder_job_suspended_details.png)

### Sobre os trabalhos de atualização do Bridge

Embora os trabalhos de atualização do Bridge possam gerar os mesmos status de outros tipos de trabalho, eles diferem das seguintes maneiras:

- **Cancelamento de trabalhos:** os trabalhos de atualização do Bridge não podem ser cancelados na página Trabalhos.Em vez disso, certifique-se de que os clientes do Bridge estejam configurados com o limite de tempo limite adequado para evitar qualquer uso indevido de atualizações.Para obter mais informações, consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm#timeout).
- **Status do trabalho "Enviado ao Bridge"**: um trabalho atualização do Bridge concluído significa que o trabalho de atualização foi enviado com sucesso para um cliente do Bridge no pool.
- **Status do trabalho "Concluído"**: a atualização foi concluída com sucesso.
- **Status de trabalho "Falha"**: se uma atualização falhar por qualquer motivo, o status muda para "Falha". O editor (proprietário da fonte de dados) será notificado através de um alerta de conta e um alerta de e-mail de falha.Esses alertas fornecem ao editor medidas de solução de problemas para ajudar a resolver o problema.
- **Trabalhos de assinatura e atualização do Bridge:** os trabalhos de assinatura não podem ser iniciados por trabalhos de atualização do Bridge concluídos.Isso ocorre porque um trabalho de atualização do Bridge concluído indica apenas se o trabalho de atualização foi enviado com êxito para um cliente Bridge no pool e não se o trabalho de atualização foi concluído com êxito.

**Observações:**

- Os trabalhos de atualização originários das agendas do Bridge (herdado) não são capturados na página Trabalhos.Para monitorar os trabalhos de atualização para as agendas do Bridge (herdado), você pode consultar a exibição de administrador de Extrações do Bridge.Para obter mais informações, consulte [Extrações do Bridge](https://help.tableau.com/current/online/pt-br/adminview_bridge_extract.htm).
- Para solucionar problemas do Bridge visualizados na página Trabalhos, consulte [Solução de problemas de pooling](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#errors).

### Soluções de monitoramento para Data Connect e Tableau Bridge

Várias soluções de monitoramento estão disponíveis no Tableau Cloud para ajudar você a gerenciar diferentes cenários de monitoramento para o Data Connect e o Tableau Bridge.Todas essas soluções estão disponíveis para administradores por padrão.As Informações administrativas podem ser disponibilizados para outras pessoas, se desejado.

- Página de trabalhos: monitore o status do trabalho de extração em tempo real para trabalhos realizados nas últimas 24 horas, conforme descrito anteriormente neste tópico.
- Exibições administrativas: monitore o status e o desempenho do trabalho de extração em tempo real.Inclui histórico de trabalhos recentes para análise de longo prazo.Consulte Exibições administrativas [Localizar exibições administrativas](https://help.tableau.com/current/online/pt-br/adminview.htm).
- Informações administrativas: monitore o status e o desempenho do trabalho usando fontes de dados do Tableau Cloud publicadas em seu ambiente.Esses dados são atualizados diariamente e mostram dados históricos para análises de longo prazo.Ele pode ser compartilhado com usuários não administradores, se desejado.[Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

Para obter mais informações sobre como usar essas ferramentas e outras práticas recomendadas para implantar o Data Connect e o Bridge, baixe o whitepaper, [Acessando seus dados de rede privada com o Tableau Cloud - Práticas recomendadas para Data Connect e Tableau Bridge](https://www.tableau.com/pt-br/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).