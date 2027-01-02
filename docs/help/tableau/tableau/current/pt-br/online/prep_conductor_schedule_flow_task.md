---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59ab1279847a5c22b94348d3b870059a0a636c7876d5a491cdcf5497ba66e43e
title: Agendar tarefas de fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 462c78db49ae61b29bfe55380abb92c0115ea88d3d066558aaa5f906aec96436
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Agendar tarefas de fluxo

**Observação**: os fluxos podem ser programados para serem executados no Tableau Cloud ou Tableau Server usando o Tableau Prep Conductor. O Prep Conductor está licenciado por meio do Data Management a cada implantação. Depois de adquirir e licenciar o Data Management, você deve habilitar o Prep Conductor.  
A partir da versão 2020.4.1, você não precisa mais da licença Data Management para publicar fluxos na Web. Como Creator, você também pode criar e editar fluxos diretamente em seu servidor. Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Observação**: com a versão 2024.1, foram introduzidas alterações nos agendamentos de fluxo no Tableau Cloud. A guia Agendamentos no painel de navegação esquerdo foi removida e os usuários com permissões para agendar tarefas de fluxo agora podem criar agendamentos personalizados diretamente na guia Tarefas agendadas dos fluxos.

A partir da versão 2021.3, você pode vincular execuções de fluxo ao agendar tarefas para executar fluxos, um após o outro. Para obter mais informações, consulte [Agendar tarefas vinculadas](#linked_tasks) neste tópico.

A partir da versão 2022.1, você também pode executar tarefas vinculadas por meio da API REST usando os novos métodos de fluxo Consultar tarefas vinculadas , Consultar única tarefa vinculada e Executar tarefa vinculada agora. Para obter mais informações, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) na Ajuda da API REST do Tableau Server.

**Fluxos em execução que incluem parâmetros**

A partir da versão 2021.4, você pode incluir parâmetros de usuário em seus fluxos para torná-los mais dinâmicos. Quando o fluxo é executado, você é solicitado a inserir seus valores de parâmetro. Ao configurar fluxos em uma programação, você especifica valores de parâmetro nesse momento.

Você deve especificar os valores de parâmetro para quaisquer parâmetros necessários. Para parâmetros opcionais, você também pode inserir esses valores ou aceitar o valor atual (padrão) para o parâmetro. Para obter mais informações sobre a execução de fluxos com parâmetros, consulte [Executar fluxos em uma agenda](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#run-flow-schedule) na ajuda do Tableau Prep.

A partir do Tableau Prep Builder e do Tableau Cloud versão 2023.2, você pode aplicar parâmetros de sistema de data ou hora aos nomes de saída de fluxo para tipos de saída de arquivo e de fonte de dados publicada. A hora de início é adicionada automaticamente ao nome da saída do fluxo.

**Observação**: seu administrador deve habilitar o servidor de parâmetros de fluxo e as configurações do site em seu servidor antes que você possa executar fluxos que incluem parâmetros no Tableau Server ou Tableau Cloud. Para obter mais informações, consulte **Criar e interagir com fluxos na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/web_author_flows.htm#flow-parameters) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/web_author_flows.htm#flow-parameters)

## Agendar uma tarefa de fluxo

1. Para criar uma agenda para uma única tarefa, execute um dos seguintes procedimentos:
    - Na página Visão geral do fluxo, guia Tarefas agendadas, clique em Nova tarefa ou clique na lista suspensa e selecione Tarefa única.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_single.png)
    
    - Na página Explorar, no modo de exibição de lista, no menu Ações, selecione Agendar fluxo > Tarefa única. Se você selecionar um fluxo na lista, também poderá usar o menu superior Ações.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/prep_schedule_tasks_explore.jpg)
2. Na guia Tarefa Única da caixa de diálogo Nova tarefa, clique em Definir uma agenda.
3. Clique em Fuso horário. Você é direcionado para a página de configurações. Role a página até Fuso horário para tarefas agendadas, selecione um fuso horário e clique em Salvar alterações.
4. Insira a frequência da tarefa e clique em Salvar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_frequency.png)

É possível definir a frequência de execução como por hora, por dia, por semana ou por mês. Os intervalos de tempo e dia dependem da frequência de repetição que você selecionar, conforme descrito abaixo:

- **Por hora:** a frequência disponível é de cada hora, de uma hora específica até outra hora específica. Isso significa que a tarefa será executada a cada hora durante o horário especificado.
- **Diariamente:** as frequências disponíveis são a cada dois, quatro, seis, oito ou doze horas, ou apenas uma vez por dia. Você também pode escolher um ou mais dias da semana, além de horários de início e término. Isso significa que você pode executar uma tarefa em todos ou determinados dias da semana em intervalos horários específicos ou uma vez por dia.
- **Semanalmente:** a frequência disponível é de um ou mais dias da semana em um horário específico. Isso significa que você pode executar a tarefa em determinados dias da semana, uma vez por semana em uma hora específica.
- **Mensalmente:** você pode configurar isso de duas maneiras diferentes:
    - Você pode selecionar Dia como o intervalo de frequência que, por sua vez, permite selecionar datas específicas do mês. Por exemplo, você pode selecionar a tarefa para executar nos dias 2, 15 e 28 de cada mês às 14h45min.
    - Você também pode escolher o primeiro, segundo, terceiro, quarto, quinto e o último dia da semana em um horário específico. Por exemplo, você pode optar por executar a tarefa todas as quartas-feiras do mês às 14h45min.

7. Selecione uma das opções a seguir:
    - Incluir automaticamente todas as etapas de saída deste fluxo: (padrão) selecione esta opção para incluir todas as etapas de saída atuais e futuras para este fluxo na tarefa agendada. Conforme novas etapas de saída forem adicionadas ao fluxo ao longo do tempo, elas serão em incluídas automaticamente no agendamento quando executadas.
    - Selecionar as etapas de saída a serem incluídas nesta tarefa: marque esta opção e selecione manualmente as etapas de saída a serem incluídas nesta tarefa agendada.
        
        Para incluir todas as etapas de saída na tarefa de fluxo, marque a caixa de seleção ao lado de Etapas de saída. Essa área não poderá ser editada se a opção Incluir automaticamente todas as etapas de saída para este fluxo for selecionada. Selecione o outro botão de opção para habilitar esta seção.
8. Selecione um Tipo de atualização. Para obter mais informações sobre essas configurações, consulte [Atualizar dados de fluxo usando atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).
    
    **Observação**: se uma entrada estiver configurada para usar a atualização incremental e estiver associada a várias saídas, essas saídas deverão ser executadas juntas e usar o mesmo tipo de atualização. Caso contrário, o fluxo falhará.
    
    - Atualização completa (padrão): atualize todos os dados e crie ou anexe dados à tabela com base na configuração de fluxo de saída.
    - Atualização incremental: atualize apenas as novas linhas e crie ou anexe dados à tabela com base na configuração de fluxo de saída. A opção de atualização incremental só estará disponível quando o fluxo estiver configurado para usar esse tipo de atualização.
        
        **Observação**: se nenhuma saída existente for encontrada, o Tableau Prep Conductor executa uma atualização completa em todas as saídas, independente da opção de execução que você selecionar. As execuções de fluxo subsequentes usarão o processo de atualização incremental e recuperarão e processarão apenas as novas linhas, a menos que os dados de configuração de atualização incremental não sejam perdidos ou a saída existente seja removida.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_refresh.png)
9. (opcional) Se você for o proprietário do fluxo, selecione Enviar e-mail quando terminar para notificar os usuários quando o fluxo for bem-sucedido. Para obter mais informações sobre como enviar notificações por email em execuções de fluxo, consulte [Notificar usuários sobre execuções de fluxo bem-sucedidas](https://help.tableau.com/current/online/pt-br/prep_conductor_subscribe_to_flow.htm).
10. Se os fluxos incluírem parâmetros, insira qualquer valor de parâmetro obrigatório ou opcional. Você deve inserir os valores necessários para que o fluxo seja executado.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_param_single.png)
11. Clique em **Criar Tarefa** para criar a tarefa agendada.

## Agendar tarefas vinculadas

_Compatível com Tableau Server e Tableau Cloud, versão 2021.3.0 e posterior._

**Observação**: a partir da versão 2022.1, a funcionalidade de tarefas vinculadas é habilitada por padrão. Os administradores do servidor e do site podem desativar essa funcionalidade na página Configurações e nas agendas de fluxo na caixa de diálogo Agendas Nas versões anteriores, os administradores do servidor devem primeiro habilitar essa funcionalidade para usá-la e gerenciá-la.

Use a opção Tarefas vinculadas para agendar até 50 fluxos para execução, um após o outro. Configure facilmente a lista de fluxo selecionando sua programação e, em seguida, selecione fluxos de downstream para executar na ordem que você escolher.

Os fluxos são executados na ordem especificada na lista. Use o menu para mover fluxos em sua lista ou adicionar novos fluxos upstream ou downstream à lista a qualquer momento.

A duração de cada tarefa vinculada individual é contada para o limite de tempo de execução do fluxo total. Se o limite de tempo de execução for atingido quando uma tarefa de fluxo for executada, a tarefa de fluxo atingirá o tempo limite, a tarefa vinculada falhará e nenhum fluxo downstream será executado. Para obter mais informações, consulte [Capacidade de execução de trabalho](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm#jobruntimecapacity).

Selecione as saídas que deseja incluir na execução do fluxo e defina as configurações para informar ao Tableau o que fazer com os fluxos restantes na agenda quando a execução do fluxo anterior falhar.

1. Para criar uma agenda para uma tarefa vinculada, execute um dos seguintes procedimentos:
    - Na página Visão geral do fluxo, guia **Tarefas agendadas**, clique em **Nova tarefa** e selecione a guia Tarefa vinculada ou clique na lista suspensa e selecione Tarefa vinculada.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_linked.png)
    - Na página Explorar, no modo de exibição de lista, no menu Ações, selecione Agendar fluxo > Tarefa vinculada. Se você selecionar vários fluxos na lista, também poderá usar o menu superior Ações.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/prep_schedule_tasks_explore.jpg)
    
    Se a etapa de saída não for atribuída a uma tarefa, você também poderá criar uma nova tarefa a partir da página Visão geral. Nessa página, no campo Agendas, clique em Criar nova tarefa.
2. Na guia Tarefa vinculada da caixa de diálogo Nova tarefa, clique em Defina uma agenda.
3. Insira a frequência da tarefa e clique em Salvar.
4. Clique na lista suspensa Selecionar etapas de saída para selecionar as saídas de fluxo a serem executadas. Por padrão, todas as saídas de fluxo são incluídas. Para selecionar saídas específicas, desmarque a caixa de seleção Incluir todas as etapas de saída atuais e futuras para este fluxo.
    
    O fluxo em que a tarefa é iniciada é definido automaticamente como o primeiro fluxo a ser executado, mas você pode usar o menu para alterar a ordem de execução, após adicionar outros fluxos à sua lista.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_linked_refresh.png)
5. Selecione o tipo de atualização entre as seguintes opções:
    
    **Observação**: se uma entrada estiver configurada para usar a atualização incremental e estiver associada a várias saídas, essas saídas deverão ser executadas juntas e usar o mesmo tipo de atualização. Caso contrário, o fluxo falhará.
    
    - Atualização completa (padrão): atualize todos os dados e crie ou anexe dados à tabela com base na configuração de fluxo de saída.
    - Atualização incremental: atualize apenas as novas linhas e crie ou anexe dados à tabela com base na configuração de fluxo de saída. A opção de atualização incremental só estará disponível quando o fluxo estiver configurado para usar esse tipo de atualização. Para obter mais informações, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm)
        
        **Observação**: se nenhuma saída existente for encontrada, o Tableau Prep Conductor executará uma atualização completa para todas as saídas, independentemente da opção de execução selecionada. As execuções de fluxo subsequentes usam o processo de atualização incremental e recuperam e processam apenas as novas linhas, a menos que os dados de configuração de atualização incremental não sejam perdidos ou a saída existente seja removida.
6. (opcional) Se você for o proprietário do fluxo, selecione Enviar e-mail quando terminar para notificar os usuários quando o fluxo for bem-sucedido. Para obter mais informações sobre como enviar notificações por email em execuções de fluxo, consulte [Notificar usuários sobre execuções de fluxo bem-sucedidas](https://help.tableau.com/current/online/pt-br/prep_conductor_subscribe_to_flow.htm).
7. Defina suas opções de falha de fluxo:
    - Adicionar aviso de qualidade de dados: selecione esta opção para definir uma mensagem de aviso no fluxo para que os usuários dos dados estejam cientes dos problemas. A mensagem permanece até que o fluxo seja executado com sucesso. Se o fluxo já tem um aviso de qualidade de dados, esta opção é mostrada selecionada e não pode ser desativada.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_error.png)
    - Parar as tarefas restantes: selecione esta opção para evitar que as tarefas downstream na lista sejam colocadas em fila para serem executadas.
    - Envie-me por e-mail: notificações por e-mail são enviadas automaticamente ao proprietário do fluxo e ao criador de tarefa vinculada quando o fluxo falha, é suspenso ou cancelado.
8. Se os fluxos incluírem parâmetros, insira qualquer valor de parâmetro obrigatório ou opcional. Você deve inserir os valores necessários para que o fluxo seja executado.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_link_param.png)
9. Clique no menu suspenso da segunda tarefa para adicionar o próximo fluxo. Os fluxos que usam as saídas do fluxo anterior são mostrados automaticamente, ou clique em Exibir todos os fluxos para ver todos os fluxos disponíveis
10. Selecione um ou mais fluxos e clique em Adicionar ou clique em Adicionar próxima tarefa para adicionar mais tarefas de execução de fluxo à sua lista.
    
    Se você não tiver permissão para executar o fluxo, deverá entrar em contato com o proprietário do fluxo para conceder permissões antes de adicionar o fluxo à sua lista.
11. Repita as etapas 4 a 6 para configurar suas opções de execução de fluxo.
12. (Opcional) Clique na lista suspensa ao lado de qualquer tarefa numerada para abrir o menu para alterar a ordem de suas tarefas de fluxo ou inserir novas tarefas entre as existentes.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/prep_conductor_schedule_move.png)
13. Clique em **Criar tarefas** para criar as tarefas vinculadas agendadas.

### Quem pode fazer isso

- O administrador do servidor pode fazer isso em todos os sites no servidor. O administrador do site pode fazer isso nos sites aos quais têm acesso se as configurações do site que permitem que os usuários publiquem e agendem tarefas estiverem habilitadas.
- Nas tarefas vinculadas, o administrador do servidor pode fazer isso em todos os sites em que estão habilitadas as configurações do servidor para permitir que os usuários agendem tarefas vinculadas. O administrador do site pode fazer isso em sites aos quais eles têm acesso, se as configurações do site para permitir que os usuários agendem tarefas vinculadas estiverem habilitadas.
- Proprietários de fluxo e líderes de projeto com a função de site Creator podem criar tarefas de fluxo para fluxos ou projetos de sua propriedade, respectivamente.

Os administradores de site, os proprietários de fluxo e os líderes de projeto podem criar tarefas de fluxo para fluxos ou projetos que eles possuem respectivamente. Somente a função de site Creator e acima pode criar ou editar uma tarefa de fluxo.

Para obter mais informações, consulte [Definir funções de usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm) e [Propriedade de conteúdo e permissões](https://help.tableau.com/current/online/pt-br/permissions.htm)