---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed345e3949447ee0d65ad638350ac6840b56fd179e3b79f43db9b184f525c114
title: Configurar uma agenda de atualização da rede privada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc82060788af58ae1e94333179aab6c9f386943761aec0f040f82f7dbec921a7
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Configurar uma agenda de atualização da rede privada

Este tópico descreve como um proprietário de fonte de dados do Tableau pode configurar e atualizar agendas de atualização para fontes de dados que se conectam a dados da rede privada. As agendas de atualização de fontes de dados que se conectam a dados da rede privada dependem do Tableau Bridge. As tarefas descritas neste tópico assumem que o Bridge foi configurado e está sendo mantido pelo administrador do site. As exceções são destacadas.

Este tópico não aborda a configuração de agendas de atualização para conexões virtuais. Para obter mais informações sobre conexões virtuais, consulte [Agendar atualizações de extração para uma conexão virtual](https://help.tableau.com/current/online/pt-br/dm_vconn_extract.htm).

**Observações:**

- O Bridge aceita manter os dados atualizados em fontes de dados inseridas nas pastas de trabalho. Consulte [Usando fontes de dados inseridas](https://help.tableau.com/current/online/pt-br/to_bridge_eds.htm).
- Para instalar e configurar agendas de atualização para fontes de dados baseada em nuvem privada, consulte [Conecte-se a dados de nuvem privada](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm).

## Agendas de atualização do Bridge versus agendas do Bridge herdado

Em fontes de dados configuradas para usar conexões de extração, o Bridge usa agendas de atualização para manter os dados atualizados.

Existem dois tipos de agendas de atualização que você pode configurar para o Bridge usar: 

- Agendas de atualização do Bridge
- Cronogramas legados do Bridge: para dar aos clientes mais tempo para migrarem dos cronogramas legados, a descontinuação dos cronogramas legados do Bridge foi adiada para a versão 2025.2. Até lá, as programações legadas continuarão a ter suporte do Tableau. Para obter mais informações sobre como migrar para as agendas de atualização do Bridge, consulte a seção abaixo, [Migrar do Bridge herdado para agendas de atualização do Bridge](#migrate).  
    **Observação:** Os agendamentos do Bridge herdados não oferecem suporte a atualizações para conexões virtuais.

A agenda usada pode depender de alguns fatores, incluindo a versão na qual a agenda original foi criada e o tipo de dados subjacentes aos quais a fonte de dados se conecta. Resumindo, as agendas de atualização do Bridge são designadas para deixar as tarefas de gerenciamento de clientes para o administrador do site e permitem que você execute todas as tarefas de gerenciamento de fontes de dados diretamente no Tableau Cloud.

#### Versão

A partir do Bridge 2021.4.3, as atualizações de extração para fontes de dados publicadas baseadas em arquivo podem usar agendas de atualização do Bridge. As agendas de atualização do Bridge para fontes de dados baseadas em arquivo exigem que pelo menos um cliente Bridge 2021.4.3 (ou posterior) seja configurado e adicionado ao pool de clientes pelo administrador do site.

A partir do Bridge 2024.2.1, as atualizações de extração para fontes de dados inseridas baseadas em arquivo podem usar agendas de atualização do Bridge. As agendas de atualização do Bridge para fontes de dados inseridas baseadas em arquivo exigem que pelo menos um cliente Bridge 2024.2.1 (ou posterior) seja configurado e adicionado a um pool nomeado pelo administrador do site.

Por padrão, as agendas criadas para fontes de dados baseadas em arquivo, que foram criadas antes do Bridge 2021.4.3, usam agendas do Bridge herdado. Agendas do Bridge herdado podem ser convertidas em agendas do atualização do Bridge.

### Comparar agendas

A tabela a seguir descreve as diferenças entre as programações de atualização do Bridge e de legado do Bridge.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Agenda de atualização do Bridge</th><th style="font-weight: bold;">Agenda do Bridge herdado</th></tr><tr><td><strong>Tipos de dados compatíveis</strong></td><td><p>Dados relacionais</p><p>Dados do arquivo</p><p>Dados locais</p><p>Dados na nuvem privada</p></td><td><p>Dados relacionais</p><p>Dados do arquivo</p><p>Dados locais</p></td></tr><tr><td><strong>Tipos de consultas compatíveis</strong></td><td><p>Fontes de dados publicadas</p><p>Ao vivo e Extração</p><p>Fontes de dados inseridas</p><p>Conexões virtuais</p><p>Atualização incremental</p></td><td><p>Fontes de dados publicadas</p><p>Ao vivo e Extração</p></td></tr><tr><td><strong>Gestão de agenda</strong></td><td><p>Página Fonte de dados</p><p>Pasta de trabalho (somente conexões ativas)</p><p>Gerenciamento de agenda distribuído</p><p>Integrado com as agendas do Tableau Cloud, permitindo mais controle e visibilidade compartilhada</p></td><td><p>Página Fonte de dados</p><p>Acessível somente por usuário conectado ao cliente Bridge</p></td></tr><tr><td><strong>Suporte a recursos adicionais</strong></td><td><p>Aceita pooling para balancear cargas de trabalho</p><p>Monitoramento disponível: <a href="https://help.tableau.com/current/online/pt-br/server_backgrounder_job_management.htm" target="_blank">Trabalhos</a>, <a href="https://help.tableau.com/current/online/pt-br/adminview_insights.htm" target="_blank">Informações administrativas</a> e <a href="https://help.tableau.com/current/online/pt-br/adminview_backgrnd.htm">Exibições administrativas</a>.</p><p>API REST:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Executar Extrair Atualizar Agora</a></p><p>API REST:<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Atualizar fonte de dados agora</a></p></td><td>Não suportado</td></tr></tbody></table>

## Gerenciar agendas

Embora as tarefas de agendamento sejam exatamente as mesmas, há dois pontos de entrada principais para configurar uma agenda de atualização do Bridge para uma fonte de dados que se conecta a dados da rede privada. O primeiro ponto de entrada é durante o processo de publicação da fonte de dados do Tableau Desktop. O segundo ponto de entrada é a qualquer momento após o processo de publicação da fonte de dados.

### Configurar uma agenda

Na maioria dos casos, você configurará uma agenda à medida que publica a fonte de dados no Tableau Desktop.

**Observação**: extrações programadas de fontes de dados publicadas não oferecem suporte a vários pools. Vários pools podem ser necessários quando você tem uma conexão em uma única fonte de dados com fontes de dados localizadas em dois ou mais locais de rede.

1. No Tableau Desktop, crie sua fonte de dados.
2. Selecione Servidor > Publicar fonte de dados para iniciar o processo de publicação. Se ainda não se conectou ao Tableau Cloud, você será solicitado a entrar.
3. Na caixa de diálogo Publicar fonte de dados no Tableau Cloud, configure as opções da fonte de dados e clique no botão Publicar. Isso abre uma janela do navegador para o Tableau Cloud.
    
    **Observação:** dependendo dos dados aos quais a fonte de dados está conectada ou de como você configurou a fonte de dados, a caixa de diálogo será o padrão para publicar uma extração ou oferecerá a opção de publicar uma extração. Se você tiver opções fornecidas, selecione a opção de publicar uma extração.
4. Na caixa de diálogo Publicação concluída, clique no botão Agendar atualização de extração.
    
    ![Uma caixa de diálogo confirma a publicação bem-sucedida dos dados e solicita que você agende uma atualização de extração.](/tableau/current/pt-br/online/pt-br/Img/bridge_online_publish_done_schedule.png)
5. Na caixa de diálogo Criar uma atualização de extração, selecione uma agenda para a atualização. Para obter mais informações sobre como configurar a agenda, consulte [Agendar atualizações no Tableau Cloud](https://help.tableau.com/current/online/pt-br/schedule_add.htm).
    
    ![Uma caixa de diálogo para criar extração com opção para selecionar o tipo de atualização, a frequência e o fuso horário.](/tableau/current/pt-br/online/pt-br/Img/bridge_schedule_integ.png)
6. Clique no botão Criar.

### Adicionar ou atualizar uma agenda existente

Se por algum motivo você não puder agendar uma atualização durante o processo de publicação da fonte de dados, adicione uma agenda nova ou atualize uma agenda posteriormente.

1. Entre no Tableau Cloud e navegue até a fonte de dados.
2. Na página Fonte de dados, clique na guia Atualizações de extrações.
3. Execute um destes procedimentos:
    
    1. Para configurar uma nova agenda, clique no botão Nova atualização de extração e configure uma agenda para a atualização.
    2. Para atualizar uma agenda existente, marque a caixa de seleção ao lado da agenda, clique no menu Ações e selecione Alterar a frequência para reconfigurar a agenda para a atualização.
4. Clique no botão Criar.

### Alterar tipo de conexão de atualização

Por padrão, o Tableau Cloud usa o Bridge quando uma fonte de dados publicada tem pelo menos uma nuvem pública e uma conexão local.

Para obter mais informações sobre como editar o tipo de conexão, consulte [Alterar o tipo de conexão de uma atualização para usar o Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_sync_signout_unlink.htm#use_cloud).

## Alternativa: gerenciar agendas do Bridge herdado

Como opção, você poderá usar a agenda do Bridge herdado para manter os dados atualizados.

**Observações:**

- **Importante:** o suporte para programações de Bridge legado será removido na versão 2025.2. Para garantir uma transição tranquila, recomendamos que você use as agendas de atualização do Bridge. Para obter mais informações, consulte [Migrar do Bridge herdado para agendas de atualização do Bridge](#migrate).
- As agendas de atualização do Bridge têm maior flexibilidade, suportam mais tipos de fontes de dados e oferecem uma administração muito mais simples do Tableau Bridge.
- As agendas do Bridge herdado só podem ser preenchidas com sucesso se você inserir as credenciais da fonte de dados na conexão por meio do cliente Bridge. Para obter mais informações, consulte [Inserir ou atualizar as credenciais de banco de dados](https://help.tableau.com/current/online/pt-br/to_sync_client_settings.htm#embed-credentials).
- Quando você usa uma agenda do Bridge herdado, o tempo exibido no cliente e o tempo exibido no Tableau Cloud correspondem ao fuso horário da máquina a partir do qual o cliente está executando.

### Migrar do Bridge herdado para agendas de atualização do Bridge

As agendas de atualização para fontes de dados baseadas em arquivo criadas antes do Bridge 2021.4.3 usam agendas do Bridge herdado por padrão. Você pode migrar agendas herdadas do Bridge para usar programações de atualização do Bridge para manter seus dados atualizados. As agendas de atualização do Bridge são executadas em clientes Bridge gerenciados pelo administrador do site e aproveitam os pools de clientes disponíveis para realizar as atualizações.

1. Certifique-se de ter um pool nomeado com pelo menos um cliente atribuído a ele. Os pools são usados para distribuir (ou balancear a carga) tarefas de atualização de dados entre os clientes disponíveis. Os pools também oferecem a capacidade de dedicar clientes para manter dados específicos atualizados e manter a segurança centralmente.
2. Nesse pool, forneça os domínios dos locais de rede privada que você deseja tornar acessíveis ao Bridge em nome do Tableau Cloud. Para obter mais informações, consulte [Configurar o pooling](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#configure-pooling).
3. Valide se o cliente está configurado para ser executado no modo de serviço e não no modo de aplicativo. (Mais informações: [Linux](https://help.tableau.com/current/online/pt-br/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#application--versus-service-mode)).
4. Na agenda legada, vá até a fonte de dados publicada e clique na guia Extrair atualizações para exibir a Agenda do Bridge (legada).
    
    ![](/tableau/current/pt-br/online/pt-br/Img/bridge_legacy_convert.png)
5. Use o menu de ação para excluir todas as programações herdadas.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/bridge_extract_legacy.png)
6. Na guia Conexões, clique em Editar conexãoe, em seguida, digite o nome de usuário e a senha para a conexão.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/bridge_edit_conn_legacy.png)
7. Para todas as fontes de dados publicadas, Senha inserida na conexão e Rede privada deve ser selecionado.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/bridge_embed_legacy.png)
8. Na guia Extrair atualizações, clique em Nova atualização de extração para agendar uma atualização para o pool nomeado.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/bridge_new_legacy.png)
9. Clique em Criar para adicionar a atualização agendada de substituição. A nova agenda está listada como Agenda em vez de Agenda do Bridge herdado.
10. Continue esse processo para quaisquer programações legadas do Bridge que estejam em execução no seu site. Você pode encontrar uma lista de todas as agendas atuais do Bridge herdado entrando no Cliente do Bridge no computador do cliente. Todas as agendas ativas do Bridge herdado serão exibidos no cliente.

### Configurar uma agenda do Bridge herdado

**Importante:** o suporte para programações de Bridge legado será removido na versão 2025.2. Para garantir uma transição tranquila, recomendamos que você use as agendas de atualização do Bridge. Para obter mais informações, consulte [Migrar do Bridge herdado para agendas de atualização do Bridge](#migrate).

Assim como os fluxos de trabalho de agendas do atualização do Bridge, na maioria dos casos, você configurará uma agenda do Bridge herdado à medida que publica a fonte de dados no Tableau Desktop.

1. No Tableau Desktop, crie sua fonte de dados.
2. Selecione Servidor > Publicar fonte de dados para iniciar o processo de publicação. Se ainda não se conectou ao Tableau Cloud, você será solicitado a entrar.
3. Na caixa de diálogo Publicar fonte de dados no Tableau Cloud, configure as opções da fonte de dados e clique no botão Publicar. Isso abre uma janela do navegador para o Tableau Cloud.
4. Na caixa de diálogo Publicação concluída, clique no botão Agendar atualização de extração. É exibida a caixa de diálogo Criar atualização de extração, em que você configura a agenda do Bridge herdado.
5. Na caixa de diálogo Criar atualização do extrato, siga cada etapa para configurar a agenda.
    
    ![Menu suspenso do Tableau Bridge com opção de agendamento com o Bridge.](/tableau/current/pt-br/online/pt-br/Img/bridge_schedule_leg_moved.png)
    
    **Observações:** 
    
    - **Para atualizar durante um período específico em dias selecionados:** selecione Por hora, especifique o intervalo de tempo durante o dia usando as listas suspensas De e Para e selecione os dias da semana.
        
        Para otimizar o desempenho no servidor, as tarefas de atualização são distribuídas em um intervalo de até cinco minutos do tempo do dia que você especificar. Por exemplo, se você definir uma agenda por hora, a ocorrência definida para execução em 1:00 AM poderia ser executada a qualquer hora entre 1:00 e 1:05 AM.
    - **Atualização completa ou incremental:** se disponível, especifique se você deseja uma atualização completa ou incremental. Como padrão, o Tableau Cloud executa uma atualização completa. A atualização incremental só estará disponível se você tiver configurado a fonte de dados para uma atualização incremental no Tableau Desktop antes da publicação. Para obter informações, consulte [Atualizar extrações](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm) na ajuda do Tableau.
6. Clique no botão Criar.

### Adicionar uma agenda nova ou atualizar uma agenda do Bridge herdado existente

**Importante:** o suporte para programações de Bridge legado será removido na versão 2025.2. Para garantir uma transição tranquila, recomendamos que você use as agendas de atualização do Bridge. Para obter mais informações, consulte [Migrar do Bridge herdado para agendas de atualização do Bridge](#migrate).

Se não conseguir agendar uma atualização durante o processo de publicação da fonte de dados, adicione uma agenda nova ou atualize uma agenda do Bridge herdado posteriormente. Novo (para sites que foram migrados)

1. Entre no Tableau Cloud e navegue até a fonte de dados.
2. Na página Fonte de dados, clique na guia Atualizações de extrações.
3. Execute um destes procedimentos:
    
    1. Para configurar uma nova agenda do Bridge herdado, no menu de ações da fonte de dados, selecione Agendar com Bridge herdado, configurar a agenda e clicar no botão Atualizar agenda.
        
        ![Um menu suspenso lista opções para um produto de propriedade de Neil.](/tableau/current/pt-br/online/pt-br/Img/bridge_schedule_leg_menu.png)
    2. Para atualizar uma agenda do Bridge herdado existente, marque a caixa de seleção ao lado da agenda existente, clique no menu de ações da fonte de dados e selecione Alterar agenda. Neste fluxo de trabalho, você não pode alterar o cliente que realiza a atualização. Você precisa alterar o cliente que executa a atualização, consulte [Alterar o cliente que executa a agenda do Bridge herdado](#change-computer). Quando terminar, clique no botão Alterar agenda.

### Outras tarefas de gerenciamento de agenda do Bridge herdado

#### Adicionar uma nova agenda ou atualizar uma agenda existente do cliente

Se, em vez do seu administrador de site, você estiver gerenciando os clientes “nomeados” adicione uma nova adicionar uma agenda nova ou atualize uma agenda do Bridge herdado existente diretamente do cliente Bridge.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. Passe o cursor na fonte de dados e clique no ícone Agendar. Isso abre uma janela do navegador para a página Fonte de dados no Tableau Cloud.
3. Repita as etapas de 2 e 3 da seção [Adicionar uma agenda nova ou atualizar uma agenda do Bridge herdado existente](#Add) acima.

#### Adicionar um novo computador (cliente) para executar uma atualização agendada

Como parte do processo de agendamento, na caixa de diálogo Agendamento, você deve especificar uma máquina. O computador especificado é o cliente Bridge que executa a atualização.

A agenda do Bridge herdado mostra os clientes aos quais você se conectou.

![Fonte de dados de atualização do Tableau Bridge com o menu suspenso para selecionar um computador na sua rede onde um cliente Bridge está instalado.](/tableau/current/pt-br/online/pt-br/Img/bridge_schedule_leg_client.png)

Se o cliente que você deseja selecionar não estiver disponível na lista suspensa, pode devido a estes motivos: 

- Você não está conectado ao cliente.
- O cliente não está devidamente registrado ou conectado ao site. Acesse e abra o cliente e certifique-se de que ele tenha um status verde ou "Conectado".
- O administrador de site gerencia todos os clientes na organização. Ao usar as agendas do Bridge herdado, o proprietário da fonte de dados e o usuário conectado ao cliente devem ser os mesmos. Se o administrador do site estiver conectado ao cliente, ele ou ela deverá transferir a propriedade da fonte de dados para si mesmo para agendar uma atualização.

#### Cancelar uma atualização em andamento

Em alguns casos, pode ser necessário cancelar uma atualização em andamento. Cancele uma atualização de uma fonte de dados que usa apenas a agenda do Bridge herdado.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. Clique no botão Cancelar atualização. Essa ação cancelará a atualização em andamento.
    
    ![Uma janela do Tableau Bridge com opções de site, pedidos e modo.](/tableau/current/pt-br/online/pt-br/Img/bridge_cancelrefresh.png)

**Observação:** um cliente pode realizar uma atualização do Bridge herdado por vez. Se precisar atualizar mais de uma extração do Bridge herdado mesmo tempo, discuta com o administrador de site sobre configurar clientes adicionais em diferentes computadores para realizar as atualizações de extração.

#### Alterar o cliente que executa a agenda do Bridge herdado

Se estiver trabalhando com uma agenda do Bridge e deseja alterar o local ou a máquina que realiza a atualização, configure uma nova agenda de atualização. Só é possível agendar uma atualização usando um cliente com o qual está conectado.

Para configurar uma nova agenda do Bridge herdado, consulte [Configurar uma agenda do Bridge herdado](#Set). Quando terminar de configurar uma nova agenda de atualização, certifique-se de excluir a agenda anterior idêntica a nova.

**Importante:** se a fonte de dados exigir credenciais de banco de dados para acessar os dados subjacentes, volte ao cliente e edite as informações de conexão para inserir as credenciais do banco de dados novamente. Você pode usar a Conexão de teste no cliente para verificar se a fonte de dados pode acessar os dados subjacentes.

#### Remover um cliente de um site

Depois de alterar o cliente que executa a agenda do Bridge herdado, considere remover permanentemente o cliente do site se ele não estiver mais sendo usado para outras tarefas de atualização de dados.

1. Efetue logon no Tableau Cloud.
2. No canto superior direito do navegador, clique na imagem de perfil ou nas iniciais e selecione Minhas configurações de conta.
3. Em Clientes conectados, clique em Excluir próximo ao cliente que deseja remover do site.

## Verificar uma atualização anterior ou futura

Verifique quando uma atualização anterior ocorreu ou descubra quando a próxima atualização ocorrerá.

1. Entre no Tableau Cloud e navegue até a fonte de dados.
2. Na página Fonte de dados, clique na guia Atualizações de extrações.
3. Ao lado da agenda, revise as colunas Última atualização e Próximo.

## Excluir uma agenda de atualização

1. Faça logon no Tableau Cloud e navegue até a fonte de dados cuja agenda de atualização você deseja excluir.
2. Na página da fonte de dados, clique na guia Atualizações de extrações.
3. Marque a caixa de seleção ao lado da agenda que deseja excluir e selecione Ações > Excluir.