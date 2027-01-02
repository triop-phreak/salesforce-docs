---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85bffe3def62f004919d383bde5351a751f29db8e70637a505f7ea621760a2d9
title: Sobre o espaço de trabalho de fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff191c7462405866da04771e645e171d4c37b3a2c152af698ebc77ddb6c28f67
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre o espaço de trabalho de fluxo

Depois de publicar o fluxo, você pode agendar tarefas ou tarefas vinculadas (versão 2021.3 e posteriores) no Tableau Server para executar os fluxos automática e regularmente e manter os dados de saída atualizados. Você também pode executar seus fluxos manualmente a qualquer momento (sem exigência de Data Management).

O Tableau Prep Conductor aproveita muito da mesma funcionalidade de gerenciamento de fluxos que você pode ver ao gerenciar pastas de trabalho ou fontes de dados do Tableau Desktop em Tableau Server . Por exemplo, assim como as atualizações de extração, as tarefas de fluxo agendadas e as execuções de fluxo sob demanda são enfileiradas como tarefas em segundo plano. Mas quando se trata de trabalhar com fluxos, existem algumas diferenças.

## Página de Visão geral do fluxo

A página de Visão geral de fluxo é a página de destino principal onde você pode visualizar dados sobre seu fluxo e cronograma, monitorar e manter o fluxo. Se você não tem o Data Management, você terá opções diferentes.

Abra a página Visão geral do fluxo clicando em um fluxo em sua lista. Você pode navegar até lá em Conteúdo > Explorar > Todos os fluxos ou abrindo o projeto que contém os fluxos.

![A página Visão geral do fluxo do Tableau Prep.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_parameters_flow_overview.png)

1. O cabeçalho lista o nome do fluxo, o proprietário do fluxo e a data em que o fluxo foi modificado pela última vez. A partir da versão 2020.4, clique em Editar para editar os fluxos existentes.
    
    Adicione um fluxo aos seus favoritos ou, no menu Mais ações![A opção de menu Mais opções representada por 3 pontos.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_rmoremenu.png), você também pode editar, executar, baixar o fluxo, definir permissões, alterar o proprietário do fluxo, restaurar versões anteriores do fluxo e muito mais.
2. Visualize e edite a descrição do fluxo e defina marcas para ajudar outras pessoas a encontrar os fluxos que procuram.
3. Visualize as etapas de saída para um fluxo juntamente com quaisquer parâmetros aplicados ao fluxo (versão 2021.4 e posterior), o status da última atualização, qualquer agenda à qual a saída foi atribuída e quaisquer erros da última execução do fluxo. Você também pode clicar no botão Executar![O botão Executar fluxo aparece como uma seta voltada para a direita em um círculo.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_run_button.png) para executar todas as etapas de saída ou etapas de saída individuais sob demanda.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Parâmetros</span></td><td><p>Caso o fluxo inclua parâmetros de usuário, o valor do parâmetro executado pela última vez no fluxo aparece e você pode ver todas as saídas geradas na coluna <span class="uicontrol">Saída</span>. Quando o fluxo for executado, você será solicitado a inserir os valores dos parâmetros.</p><p>Os parâmetros do sistema (versão 2023.2 e posterior) são gerados automaticamente no tempo de execução do fluxo e o tipo de parâmetro do sistema aparece na coluna <span class="uicontrol">Parâmetros</span>. Para ver o último valor de parâmetro do sistema aplicado ao fluxo, edite o fluxo.</p><p>Para obter mais informações sobre como usar parâmetros nos fluxos, consulte <a href="https://help.tableau.com/current/prep/pt-br/prep_parameters.htm" target="_blank">Criar e usar parâmetros em fluxos</a> na ajuda do Tableau Prep.</p></td></tr><tr><td><span class="uicontrol">Status</span></td><td>Depois que um fluxo é executado com sucesso, as saídas que são fontes de dados tornam-se links, nos quais você pode clicar para abrir a página <span class="uicontrol">Fonte de dados</span> para visualizar mais informações sobre a fonte de dados ou editar a conexão de entrada do fluxo.</td></tr><tr><td><span class="uicontrol">Agenda</span></td><td><p>No campo <span class="uicontrol">Agenda</span>, visualize as tarefas agendadas às quais a etapa de saída está atribuída. Uma saída de fluxo pode ser atribuída a uma ou mais tarefas.</p><p>Se nenhuma agenda foi atribuída ainda, clique em <span class="uicontrol">Criar nova tarefa</span> para adicionar a etapa de saída a uma agenda. Para executar imediatamente o fluxo para atualizar uma etapa de saída específica, clique no botão <span class="uicontrol">Executar</span><img src="https://help.tableau.com/current/server-linux/pt-br/Img/prep_server_run_button.png" alt="O botão Executar fluxo aparece como uma seta voltada para a direita em um círculo."> no lado esquerdo da linha.</p></td></tr><tr><td><span class="uicontrol">Erros</span></td><td><p>Se o fluxo tiver erros, a execução do fluxo falhará. Os erros de conectividade podem ser resolvidos diretamente navegando até a guia<span class="uicontrol"> Conexões</span> do fluxo e editando as conexões de entrada.</p><p>Para resolver quaisquer outros erros de fluxo, edite o fluxo, publique-o novamente e tente executá-lo novamente. Se você estiver usando uma versão anterior do Tableau Prep Builder, no menu <span class="uicontrol">Mais ações</span><img src="https://help.tableau.com/current/server-linux/pt-br/Img/prep_server_rmoremenu.png" alt="A opção de menu Mais opções representada por 3 pontos.">, você também pode baixar e abrir o fluxo no Tableau Prep Builder, publicá-lo novamente e tentar executar o fluxo novamente.</p></td></tr></tbody></table>
4. Visualize uma imagem da exibição

### Página de visão geral do fluxo sem o Data Management

Se você não tem o Data Management instalado em seu servidor, ainda pode publicar fluxos para Tableau Server, mas verá menos opções para gerenciar seu fluxo.

![Conexões do Tableau Prep.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_webauth_no_dm_addon.png)

## Página de Conexões de fluxo

Visualize os locais de entrada e saída de um fluxo, tipos de conexão, configurações de autenticação, etapas de entrada e saída e quaisquer erros de conectividade. Você pode definir as configurações de autenticação ao publicar um fluxo. Para obter mais informações, consulte [Publicar um fluxo](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm).

Para tipos de entrada de banco de dados, clique no menu Mais ações![A opção de menu Mais opções representada por 3 pontos.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_rmoremenu.png) para obter uma conexão de entrada, editar a conexão e alterar o nome do servidor, porta, nome de usuário e senha.

![Uma tabela de tipos de conexão e suas fontes no Tableau Prep.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_serverconnections.png)

## Página de Tarefas agendadas de fluxo (Data Management obrigatório)

Visualize todas as agendas às quais o fluxo está atribuído, as saídas incluídas nessas agendas e quaisquer parâmetros aplicados ao fluxo (versão 2021.4 e posterior). Como administrador, você pode clicar no link da agenda para abrir a página Agendas e ver uma lista de fluxos atribuídos a essa agenda. Para obter mais informações sobre como atribuir fluxos em uma agenda, consulte Agendar tarefa de fluxo na ajuda do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_conductor_online_schedule_flow_task.htm) ou [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_conductor_schedule_flow_task.htm).

Para visualizar as saídas em uma agenda ou as tarefas atribuídas a uma tarefa vinculada (versão 2021.3 e posterior), clique nos links na coluna Tipo de agenda.

Você também pode adicionar novas tarefas ou gerenciar as existentes nesta página. Para executar uma ação em uma tarefa existente, marque a caixa de seleção em um cartão de tarefa e clique no menu suspenso Ações para executar, editar ou excluir a tarefa.

Se a execução do fluxo falhar após um número configurado de tentativas consecutivas, o fluxo será automaticamente suspenso.

Você pode ver esse status na guia Visão geral e também nesta guia. Você pode retomar as tarefas suspensas neste menu.

Para obter informações sobre como definir o limite para tarefas de fluxo suspensas, consulte [Etapa 5: configurações opcionais do servidor](https://help.tableau.com/current/server/pt-br/prep_conductor_config_server_optional.htm). Para obter mais informações sobre as tarefas de fluxo suspensas, consulte [Ver e solucionar erros](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_monitor_flow.htm#View_Errors).

**Observação**: a página Tarefas agendadas para fluxos foi reprojetada na versão 2021.3. A exibição pode parece diferente dependendo da versão do Server.

![A página Fluxo com a guia Tarefas agendadas selecionada](/tableau/current/pt-br/server-linux/pt-br/Img/prep_parameters_scheduled_tasks.png)

## Página de agendas

Na página Agendas, você pode visualizar os fluxos atribuídos a uma agenda e os detalhes sobre as execuções do fluxo. Se a agenda incluir tarefas vinculadas (versão 2021.3 e posterior), o número de fluxos incluídos nelas é mostrado.

Você pode executar a agenda sob demanda e executar todos os fluxos atribuídos a ela. Você também pode selecionar um ou mais fluxos e, em seguida, usar o menu Ações para alterar a agenda ou prioridade do fluxo, excluir fluxos selecionados da agenda ou retomar fluxos suspensos.

Para obter informações sobre como configurar uma agenda, consulte a [Etapa 3: criar agendas para tarefas de fluxo](https://help.tableau.com/current/server/pt-br/prep_conductor_create_schedule_definitions.htm).

![Uma tabela que mostra detalhes do fluxo, incluindo prioridade, status, última execução, próxima execução agendada e erros.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_schedules_page.png)

## Histórico de execução de fluxo (Data Management obrigatório)

Visualize, pesquise e classifique uma lista de corridas históricas para um fluxo. Esta página também inclui detalhes sobre a execução do fluxo, como tipo de execução, os valores de parâmetro aplicados aos fluxos incluídos em cada execução do fluxo (versão 2021.4 e posterior), duração e número de linhas que foram geradas.

Se a saída do fluxo tiver um erro, passe o mouse sobre o erro para visualizar as mensagens. Se aplicável, clique no link Ir para conexões na mensagem de erro para navegar até a página Conexões para corrigir os erros de conectividade. Você também pode editar o fluxo diretamente para corrigir quaisquer erros ou clicar em Baixar o fluxo para baixar e corrigir erros de fluxo no Tableau Prep Builder e, em seguida, republicar o fluxo para continuar a gerenciá-lo usando o Tableau Prep Conductor.

**Observação**: o histórico de execução de um fluxo persistirá, a menos que o fluxo seja excluído.

![A guia Histórico de execução é selecionada, e a coluna Erros exibe uma mensagem sobre os erros.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_parameters_run_history.png)

## Histórico de revisão de fluxo

Se você precisar reverter um fluxo para uma versão anterior, no menu Mais ações![A opção de menu Mais opções representada por 3 pontos.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_rmoremenu.png) para o fluxo, selecione Histórico de revisão. Na caixa de diálogo Histórico de revisão, selecione a versão do fluxo na lista para a qual deseja reverter.

![Uma tabela de Histórico de revisão com a opção para restaurar uma revisão.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_server_revisionhistory.png)

## Quem pode fazer isso

Os Administradores do servidor podem ativar as chaves de licença do Data Management.

Os administradores de servidor podem habilitar o Tableau Prep Conductor.

Os criadores podem criar, editar e executar fluxos manualmente. Se o Data Management estiver instalado, os criadores podem executar fluxos em uma agenda.