---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a05c992200d059cb0c1cb0ea378dd74eebd49a8ddd8dfc631d9c50f361941a5
title: Agendar tarefas de fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ae23faa728dcb3f3cf3f4c51e57f004ab02e579a778ae0f5d3c986793789752
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Agendar tarefas de fluxo

**Observação**: os fluxos podem ser programados para serem executados no Tableau Cloud ou Tableau Server usando o Tableau Prep Conductor. O Prep Conductor está licenciado por meio do Data Management a cada implantação. Depois de adquirir e licenciar o Data Management, você deve habilitar o Prep Conductor.  
A partir da versão 2020.4.1, você não precisa mais da licença Data Management para publicar fluxos na Web. Como Creator, você também pode criar e editar fluxos diretamente em seu servidor. Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/server-linux/pt-br/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Observação**: com a versão 2024.1, foram introduzidas alterações nos agendamentos de fluxo no Tableau Cloud. A guia Agendamentos no painel de navegação esquerdo foi removida e os usuários com permissões para agendar tarefas de fluxo agora podem criar agendamentos personalizados diretamente na guia Tarefas agendadas dos fluxos.

Para agendar fluxos para execução em um horário específico ou em uma base recorrente, crie tarefas agendadas. As tarefas agendadas dependem de agendas pré-configurados. As agendas são criadas pelo administrador do sistema. Para obter informações sobre como criar agendas no Tableau Server, consulte [Etapa 3: Criar agendas para tarefas de fluxo](https://help.tableau.com/current/server/pt-br/prep_conductor_create_schedule_definitions.htm) na ajuda do Tableau Server. As tarefas agendadas são executadas com base na prioridade especificada na agenda. Apenas os administradores podem alterar uma prioridade de agenda. Para obter mais informações, consulte [Como os trabalhos do servidor agendados são priorizados](https://help.tableau.com/current/server/pt-br/task_prioritization.htm).

A partir da versão 2021.3, você pode vincular execuções de fluxo ao agendar tarefas para executar fluxos, um após o outro. Para obter mais informações, consulte [Agendar tarefas vinculadas](#linked_tasks) neste tópico.

A partir da versão 2022.1, você também pode executar tarefas vinculadas por meio da API REST usando os novos métodos de fluxo Consultar tarefas vinculadas , Consultar única tarefa vinculada e Executar tarefa vinculada agora. Para obter mais informações, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) na Ajuda da API REST do Tableau Server.

**Fluxos em execução que incluem parâmetros**

A partir da versão 2021.4, você pode incluir parâmetros de usuário em seus fluxos para torná-los mais dinâmicos. Quando o fluxo é executado, você é solicitado a inserir seus valores de parâmetro. Ao configurar fluxos em uma programação, você especifica valores de parâmetro nesse momento.

Você deve especificar os valores de parâmetro para quaisquer parâmetros necessários. Para parâmetros opcionais, você também pode inserir esses valores ou aceitar o valor atual (padrão) para o parâmetro. Para obter mais informações sobre a execução de fluxos com parâmetros, consulte [Executar fluxos em uma agenda](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#run-flow-schedule) na ajuda do Tableau Prep.

A partir do Tableau Prep Builder e do Tableau Cloud versão 2023.2, você pode aplicar parâmetros de sistema de data ou hora aos nomes de saída de fluxo para tipos de saída de arquivo e de fonte de dados publicada. A hora de início é adicionada automaticamente ao nome da saída do fluxo.

**Observação**: seu administrador deve habilitar o servidor de parâmetros de fluxo e as configurações do site em seu servidor antes que você possa executar fluxos que incluem parâmetros no Tableau Server ou Tableau Cloud. Para obter mais informações, consulte **Criar e interagir com fluxos na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/web_author_flows.htm#flow-parameters) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/web_author_flows.htm#flow-parameters)

## Agendar uma tarefa de fluxo

1. Execute um destes procedimentos:
    - (versão 2022.1 e posterior) Na página Explorar, no modo de exibição de lista, no menu Ações, selecione Agendar fluxo > Tarefa única. Se você selecionar um fluxo na lista, também poderá usar o menu superior Ações.
        
        ![Agende um fluxo para uma única tarefa na guia Explorar.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_schedule_tasks_explore.jpg)
    - Na página Visão geral do fluxo, guia **Tarefas agendadas**, clique em **Nova tarefa** ou clique na lista suspensa e selecione Tarefa única.
        
        ![Agende um fluxo para uma única tarefa na guia Tarefas agendadas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_schedule_tasks_overview.jpg)
        
        Se a etapa de saída não for atribuída a uma tarefa, você também poderá criar uma nova tarefa a partir da página Visão geral. Nessa página, no campo Agendas, clique em Criar nova tarefa.
2. Na caixa de diálogo **Nova tarefa**, na guia Tarefa única (Nova tarefa nas versões anteriores), selecione uma agenda na lista suspensa.
    
    ![Um menu suspenso de opções de agendamento para uma nova tarefa.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_newtask2.png)
3. Selecione uma das opções a seguir:
    
    - Incluir automaticamente todas as etapas de saída deste fluxo: (padrão) selecione esta opção para incluir todas as etapas de saída atuais e futuras para este fluxo na tarefa agendada. Conforme novas etapas de saída são adicionadas ao fluxo ao longo do tempo, elas são incluídas automaticamente no agendamento quando são executadas.
    - Selecionar as etapas de saída a serem incluídas nesta tarefa: marque esta opção e selecione manualmente as etapas de saída a serem incluídas nesta tarefa agendada. 
        
        Para incluir todas as etapas de saída na tarefa de fluxo, marque a caixa de seleção ao lado de Etapas de saída. Essa área não poderá ser editada se a opção Incluir automaticamente todas as etapas de saída para este fluxo for selecionada. Selecione o outro botão de opção para habilitar esta seção.
    
    ![Um formulário para criar uma tarefa que lista etapas de saída, nomes, locais e tipos de atualização.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_newtask.png)
4. (versão 2020.2.1 e posteriores) Selecione um Tipo de atualização. Para obter mais informações sobre essas configurações, consulte [Atualizar dados de fluxo usando atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).
    
    **Observação**: a partir da versão 2020.2.1 e posteriores, se uma entrada estiver configurada para usar a atualização incremental e estiver associada a várias saídas, essas saídas deverão ser executadas juntas e deverão usar o mesmo tipo de atualização. Caso contrário, o fluxo falhará.
    
    - Atualização completa (padrão): atualize todos os dados e crie ou anexe dados à tabela com base na configuração de fluxo de saída.
    - Atualização incremental: atualize apenas as novas linhas e crie ou anexe dados à tabela com base na configuração de fluxo de saída. A opção de atualização incremental só estará disponível quando o fluxo estiver configurado para usar esse tipo de atualização.
        
        **Observação**: se nenhuma saída existente for encontrada, o Tableau Prep Conductor executa uma atualização completa em todas as saídas, independente da opção de execução que você selecionar. As execuções de fluxo subsequentes usarão o processo de atualização incremental e recuperarão e processarão apenas as novas linhas, a menos que os dados de configuração de atualização incremental não sejam perdidos ou a saída existente seja removida.
        
        ![Menu Nova tarefa com Atualização completa selecionada no menu suspenso Tipo de atualização. ](/tableau/current/pt-br/server-linux/pt-br/Img/prep_incremental_server_task.png)
5. (opcional) Se você for o proprietário do fluxo, selecione Enviar e-mail quando terminar para notificar os usuários quando o fluxo for bem-sucedido. Para obter mais informações sobre como enviar notificações por email em execuções de fluxo, consulte [Notificar usuários sobre execuções de fluxo bem-sucedidas](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_subscribe_to_flow.htm).
6. (versão 2021.4 e posterior) Se os fluxos incluírem parâmetros, insira qualquer valor de parâmetro obrigatório ou opcional. Você deve inserir os valores necessários para que o fluxo seja executado.
    
    ![A caixa de diálogo Nova tarefa está aberta, e os Parâmetros obrigatórios estão sendo selecionados.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_parameters_schedule_task.png)
7. Clique em **Criar Tarefa** para criar a tarefa agendada.

## Agendar tarefas vinculadas

_Compatível com Tableau Server e Tableau Cloud, versão 2021.3.0 e posterior._

**Observação**: a partir da versão 2022.1, a funcionalidade de tarefas vinculadas é habilitada por padrão. Os administradores do servidor e do site podem desativar essa funcionalidade na página Configurações e nas agendas de fluxo na caixa de diálogo Agendas Nas versões anteriores, os administradores do servidor devem primeiro habilitar essa funcionalidade para usá-la e gerenciá-la. Para obter mais informações, consulte a [Etapa 2: Configurações de fluxo para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_configure_server_site_settings.htm) e a [Etapa 3: Criar agendas para tarefas de fluxo](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_create_schedule_definitions.htm) .

Use a opção Tarefas vinculadas para agendar até 50 fluxos para execução, um após o outro. Configure facilmente a lista de fluxo selecionando sua programação e, em seguida, selecione fluxos de downstream para executar na ordem que você escolher.

Os fluxos são executados na ordem especificada na lista. Use o menu para mover fluxos em sua lista ou adicionar novos fluxos upstream ou downstream à lista a qualquer momento.

Selecione as saídas que deseja incluir na execução do fluxo e defina as configurações para informar ao Tableau o que fazer com os fluxos restantes na agenda quando a execução do fluxo anterior falhar.

![A guia Tarefas vinculadas para agendar e automatizar execuções de fluxo do Tableau Prep.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks2.png)

1. Execute um destes procedimentos:
    - (versão 2022.1 e posterior) Na página Explorar, no modo de exibição de lista, no menu Ações, selecione Agendar fluxo > Tarefa vinculada. Se você selecionar vários fluxos na lista, também poderá usar o menu superior Ações.
        
        ![Agende um fluxo para uma única tarefa na guia Explorar.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_schedule_tasks_explore.jpg)
    - Na página Visão geral do fluxo, guia **Tarefas agendadas**, clique em **Nova tarefa** e selecione a guia Tarefa vinculada ou clique na lista suspensa e selecione Tarefa vinculada.
        
        ![Agende um fluxo para uma única tarefa na guia Tarefas agendadas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_schedule_tasks_overview.jpg)
        
        Se a etapa de saída não for atribuída a uma tarefa, você também poderá criar uma nova tarefa a partir da página Visão geral. Nessa página, no campo Agendas, clique em Criar nova tarefa.
2. Na caixa de diálogo **Nova tarefa**, na guia Tarefas vinculadas, selecione uma agenda na lista suspensa. Apenas as agendas habilitadas para tarefas vinculadas são mostradas.
    
    ![Uma lista de possíveis agendas para tarefas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_schedule.png)
3. Clique na lista suspensa Selecionar etapas de saída para selecionar as saídas de fluxo a serem executadas. Por padrão, todas as saídas de fluxo são incluídas. Para selecionar saídas específicas, desmarque a caixa de seleção Incluir todas as etapas de saída atuais e futuras para este fluxo.
    
    O fluxo em que a tarefa é iniciada é definido automaticamente como o primeiro fluxo a ser executado, mas você pode usar o menu para alterar a ordem de execução, após adicionar outros fluxos à sua lista.
    
    ![A guia Tarefas vinculadas mostra como você pode reordenar suas execuções de fluxo e definir seu tipo de atualização.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks3.png)
4. Selecione o tipo de atualização entre as seguintes opções:
    
    **Observação**: se uma entrada estiver configurada para usar a atualização incremental e estiver associada a várias saídas, essas saídas deverão ser executadas juntas e deverão usar o mesmo tipo de atualização. Caso contrário, o fluxo falhará.
    
    - Atualização completa (padrão): atualize todos os dados e crie ou anexe dados à tabela com base na configuração de fluxo de saída.
    - Atualização incremental: atualize apenas as novas linhas e crie ou anexe dados à tabela com base na configuração de fluxo de saída. A opção de atualização incremental só estará disponível quando o fluxo estiver configurado para usar esse tipo de atualização. Para obter mais informações, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm)
        
        **Observação**: se nenhuma saída existente for encontrada, o Tableau Prep Conductor executa uma atualização completa em todas as saídas, independente da opção de execução que você selecionar. As execuções de fluxo subsequentes usarão o processo de atualização incremental e recuperarão e processarão apenas as novas linhas, a menos que os dados de configuração de atualização incremental não sejam perdidos ou a saída existente seja removida.
5. (opcional) Se você for o proprietário do fluxo, selecione Enviar e-mail quando terminar para notificar os usuários quando o fluxo for bem-sucedido. Para obter mais informações sobre como enviar notificações por email em execuções de fluxo, consulte [Notificar usuários sobre execuções de fluxo bem-sucedidas](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_subscribe_to_flow.htm).
6. Adicione um aviso de qualidade de dados. Você pode ativar ou desativar o monitoramento de execução de fluxo no nível do fluxo para gerar um aviso de qualidade de dados que será exibido no fluxo se a execução do fluxo falhar. Para obter mais informações sobre como ativar avisos de qualidade de dados, consulte [Como ativar um aviso de qualidade de monitoramento](https://help.tableau.com/current/online/pt-br/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - No menu Mais ações ![Ícone do menu Mais ações.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_moreoptions_icon.png "prep"), ao lado do nome do fluxo, selecione Rótulos de dados > Monitoramento de execução de fluxo.
    - Na caixa de diálogo Monitoramento de execução de fluxo, ative ou desative o monitoramento de execução de fluxo e, opcionalmente, insira uma mensagem de aviso para que os usuários dos dados estejam cientes dos problemas. A mensagem permanece até que o fluxo seja executado com sucesso.
    
    ![Menu para definir um aviso de qualidade de dados de fluxo.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Caixa de diálogo Monitoramento de execução de fluxo.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Defina suas opções de falha de fluxo restantes:
    - Parar as tarefas restantes: selecione esta opção para evitar que as tarefas downstream na lista sejam colocadas em fila para serem executadas.
    - Envie-me por e-mail: notificações por e-mail são enviadas automaticamente ao proprietário do fluxo e ao criador de tarefa vinculada quando o fluxo falha, é suspenso ou cancelado.
8. (versão 2021.4 e posterior) Se os fluxos incluírem parâmetros, insira qualquer valor de parâmetro obrigatório ou opcional. Você deve inserir os valores necessários para que o fluxo seja executado.
    
    ![Caixa de diálogo "Nova tarefa" com a guia "Tarefa vinculada" selecionada. A opção “Parâmetro obrigatório” está aberta.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_parameters_linked_tasks.png)
9. Clique no menu suspenso da 2ª tarefa para adicionar o próximo fluxo. Os fluxos que usam as saídas do fluxo anterior são mostrados automaticamente, ou clique em Exibir todos os fluxos para ver todos os fluxos disponíveis.
    
    Selecione um ou mais fluxos e clique em Adicionar ou clique em Adicionar próxima tarefa para adicionar mais tarefas de execução de fluxo à sua lista.
    
    ![A guia Tarefas vinculadas mostra como você pode adicionar mais fluxos às tarefas vinculadas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks4.png)
    
    Se você não tiver permissão para executar o fluxo, deverá entrar em contato com o proprietário do fluxo para conceder permissões antes de adicionar o fluxo à sua lista.
    
    ![Uma janela de criação de tarefa vinculada com uma mensagem de erro informando que é necessária a permissão do proprietário do fluxo para executar o fluxo selecionado.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_no_permission.png)
10. Repita as etapas 3 a 5 para configurar suas opções de execução de fluxo.
    
    **Observação**: na versão 2021.4 e anterior, clique no ícone Editar![Ícone de lápis representando a função Editar.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_edit_icon.png) ao lado de seu novo fluxo para expandir o painel Opções.
11. (Opcional) Clique na lista suspensa ao lado de qualquer tarefa numerada para abrir o menu para alterar a ordem de suas tarefas de fluxo ou inserir novas tarefas entre as existentes.
    
    ![Um menu suspenso com opções para reordenar suas tarefas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_linked_tasks_move_menu.png)
12. Clique em **Criar tarefas** para criar as tarefas vinculadas agendadas.

### Quem pode fazer isso

- O administrador do servidor pode fazer isso em todos os sites no servidor. O administrador do site pode fazer isso nos sites aos quais têm acesso se as configurações do site que permitem que os usuários publiquem e agendem tarefas estiverem habilitadas.
- Nas tarefas vinculadas, o administrador do servidor pode fazer isso em todos os sites em que estão habilitadas as configurações do servidor para permitir que os usuários agendem tarefas vinculadas. O administrador do site pode fazer isso em sites aos quais eles têm acesso, se as configurações do site para permitir que os usuários agendem tarefas vinculadas estiverem habilitadas.
- Proprietários de fluxo e líderes de projeto com a função de site Creator podem criar tarefas de fluxo para fluxos ou projetos de sua propriedade, respectivamente.

Os administradores de site, os proprietários de fluxo e os líderes de projeto podem criar tarefas de fluxo para fluxos ou projetos que eles possuem respectivamente. Somente a função de site Creator e acima pode criar ou editar uma tarefa de fluxo.

Para obter mais informações, consulte [Definir funções de usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm) e [Propriedade de conteúdo e permissões](https://help.tableau.com/current/online/pt-br/permissions.htm)