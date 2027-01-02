---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9ab5df1a05d9560ec81d27fa17978deca1f9d447ce6933173d8a0b12f82a196
title: Publicar um fluxo no Tableau Server ou Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_conductor_publish_flow.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbe52f452c740e005b2ded44c57afafaed1e9b2bcb677610fb507d62b333af6c
description: Publish a flow to Tableau Server or Tableau Cloud from Tableau Prep Builder.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Publicar um fluxo no Tableau Server ou Tableau Cloud

> [!IMPORTANT]
> 
> **Importante**: a partir da versão 2020.4.1, Data Management não é mais necessário para publicar os fluxos no Tableau Server ou no Tableau Cloud ou para executar os fluxos manualmente na Web. Ele só será necessário (com o Tableau Prep Conductor habilitado) se você planejar a execução de fluxos de acordo com a agenda.

Publique seus fluxos no Tableau Server ou Tableau Cloud para compartilhá-los com outras pessoas ou executá-los automaticamente em uma programação e atualizar a saída do fluxo usando o Tableau Prep Conductor. Você também pode executar fluxos individuais manualmente no servidor. Os fluxos criados ou editados na Web (versão 2020.4 e posteriores) devem ser publicados antes da execução.

A partir versão 2026.2.4 do Tableau Cloud, como Creator, você também pode carregar fluxos diretamente em seu site. Para obter mais informações, consulte [Gerenciar um fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_manage_flow.htm).

Para obter informações sobre publicação de fluxos na Web, consulte **Publicação de fluxos** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm#publishing-flows) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm#publishing-flows). Para obter informações sobre a execução de fluxos, consulte [Executar o fluxo](https://help.tableau.com/current/prep/pt-br/prep_conductor_run_flow.htm) .

## Antes de publicar

Para garantir que você possa executar o fluxo, verifique o seguinte:

1. Verifique se não há erros no fluxo.
    
    Haverá falhas nos fluxos que contêm erros ao tentar executá-los no Tableau Server ou Tableau Cloud. Os erros no fluxo são identificados por um ponto de exclamação vermelho e um ponto vermelho com um indicador de Erros no canto superior direito da tela.
    
    ![Um fluxo do Tableau Prep mostrando o ícone de erro do triângulo vermelho para etapas de fluxo com erros.](/tableau/current/pt-br/prep/pt-br/Img/prep_flow_error.png)
2. Verifique se o fluxo não inclui conectores de entrada ou recursos que não são compatíveis com a sua versão do Tableau Server. Os fluxos criados na Web são sempre compatíveis com a versão do servidor em que são criados.
    
    Você ainda pode publicar fluxos no Tableau Prep Builder, incluindo conectores ou recursos que ainda não são compatíveis com a sua versão do Tableau Server, mas você não pode agendar a execução deles.
    
    Por exemplo, o conector SAP HANA foi introduzido na versão 2019.1.4 do Tableau Prep Builder, mas esse conector não é compatível até a versão 2019.2 do Tableau Server para o Tableau Prep Conductor. Ao publicar o fluxo, você verá uma mensagem como o exemplo abaixo:
    
    ![Uma notificação de que uma versão desatualizada do Tableau Prep Conductor está em operação.](/tableau/current/pt-br/prep/pt-br/Img/prep_incompatible2.png)
    
    **Observação**: para agendar a execução de fluxos no Tableau Server, você deve usar o Tableau Server versão 2019.1 ou posteriores e ter o Tableau Prep Conductor habilitado.
    
    Para executar seu fluxo no Tableau Server, é necessário tomar as medidas apropriadas para tornar o fluxo compatível. Para obter mais informações sobre como trabalhar com fluxos incompatíveis, consulte [Compatibilidade de versão com o Tableau Prep](https://help.tableau.com/current/prep/pt-br/prep_conductor_compatibility.htm).
3. Os fluxos que incluem etapas de entrada ou saída com conexões a um compartilhamento de rede exigem uma lista de permissões. O Tableau Cloud não oferece suporte a essa opção e os arquivos devem ser empacotados com o fluxo na publicação.
    
    **Observação**: no momento, os fluxos criados na Web só podem ser gerados para uma fonte de dados publicada ou um banco de dados.
    
    **Tableau Prep Builder**
    
    As etapas de entrada e saída do fluxo que apontam para os arquivos armazenados em um compartilhamento de rede (caminho UNC) não são permitidas, a menos que o arquivo e o caminho estejam acessíveis pelo servidor e incluídos na lista de permissões da sua organização. Se você publicar o fluxo sem adicionar o local do arquivo à sua lista segura, o fluxo será publicado, mas você receberá um erro ao tentar executar o fluxo manualmente ou usando um agendamento no Tableau Server.
    
    Se os arquivos não estiverem armazenados em um local da lista de permissões, você verá uma mensagem de aviso ao publicar o fluxo.
    
    ![Uma mensagem de erro informando que o local de saída não está na sua lista segura e vinculando a lista para adicioná-lo.](/tableau/current/pt-br/prep/pt-br/Img/prep_serverfiles_safelist.png)
    
    Clique no link "lista" na mensagem para ver uma lista de locais permitidos. Mova seus arquivos para um dos locais na lista e verifique se o fluxo aponta para esses novos locais.
    
    ![A lista de locais de arquivos da lista segura.](/tableau/current/pt-br/prep/pt-br/Img/prep_conductor_safelist_locations.png)
    
    No Tableau Server, para configurar os caminhos de rede permitidos, use as opções de comando tsm descritas na [Etapa 4: lista de permissões para locais de entrada e saída](https://help.tableau.com/current/server/pt-br/prep_conductor_configure_network_shares.htm) na ajuda do Tableau Server.
    
    Se não quiser mover seus arquivos para um local da lista de permissões, será necessário empacotar os arquivos de entrada com o fluxo e publicar a saída do fluxo no Tableau Server como uma fonte de dados publicada. Para obter mais informações sobre como definir essas opções, consulte [Publicar um fluxo no Tableau Prep Builder](#Publish) neste tópico.
4. (**Somente para o Tableau Prep Builder**) Se as etapas de saída de fluxo forem definidas como Publicar como uma fonte de dados, todas as etapas de saída de fluxo devem apontar para o mesmo servidor ou site em que o fluxo é publicado. Elas podem apontar para diferentes projetos nesse servidor ou site, mas apenas um servidor ou site pode ser selecionado.
    
    Para definir o local de publicação para as etapas de saída, faça o seguinte:
    
    1. No painel Fluxo, selecione uma etapa de saída.
    2. No painel Publicação, selecione **Publicar como fonte de dados**.
    3. Selecione o servidor ou site e o projeto no qual deseja publicar o fluxo. Entre no servidor ou site, se necessário.
    4. Insira um nome e uma descrição para cada saída.
        
        O nome do arquivo de saída deve ser diferente o suficiente para que a pessoa que executa o fluxo possa identificar facilmente quais arquivos de saída serão atualizados. O nome do arquivo é mostrado na página Visão geral e Conexões do fluxo em Tableau Server ou Tableau Cloud.
    5. Salve seu fluxo.
        
        ![O campo Salvar saída em é definido como Fonte de dados publicada. Uma tabela de dados é exibida.](/tableau/current/pt-br/prep/pt-br/Img/prep_publishasdatasource2.png)
        
        Para obter mais informações sobre como configurar as etapas de saída para publicação, consulte [Criar arquivos de extração de dados e fontes de dados publicadas](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#Extract).
5. Definir o método de autenticação do servidor (versão 2025.3 e posterior)
    
    Para oferecer melhor suporte para logon único (SSO) e autenticação multifator (MFA) ao entrar no Tableau Server ou no Tableau Cloud do Tableau Prep Builder, é possível optar por autenticar usando o navegador incorporado fornecido com Tableau Prep ou o navegador externo. A configuração padrão é Usar configurações do servidor.
    
    Ao entrar, o Tableau Prep Builder verificará se o método de autenticação preferencial do servidor está definido como Navegador externo. Isso é habilitado pelo administrador. Se essa configuração não estiver ativada, o Tableau Prep usará o navegador inserido como padrão. Você também pode selecionar manualmente uma opção diferente no menu, e o Tableau Prep usará o método selecionado ao autenticar.
    
    ![Menu do método de autenticação do Tableau Prep Builder Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_server_authentication_method_menu.png)
    
    Para visualizar ou alterar seu método de autenticação, faça o seguinte:
    
    1. No Tableau Prep Builder, no menu superior, selecione Servidor > Método de autenticação do servidor.
    2. No menu, clique em uma das seguintes opções para definir seu método de autenticação:
        
        - Usar as configurações do servidor (padrão): use o método de autenticação preferencial definido pelo administrador. Ele pode ser o navegador padrão ou o navegador inserido. Para obter mais informações sobre como configurar essa definição como administrador, consulte [Opções de tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserverauthenticationprepbuilderexternalbrowser).
        - Navegador inserido: use a versão padrão do Chromium fornecida com o Tableau Builder.
        - Navegador padrão: use o navegador padrão definido para sua máquina, como Chrome, Edge, Firefox, Safari e assim por diante.

## Publicar um fluxo no Tableau Prep Builder

**Observação**: quando você publica um fluxo, é automaticamente designado como o proprietário do fluxo padrão. Se o fluxo se conectar a uma fonte de dados publicada, o servidor usará o proprietário do fluxo para se conectar à fonte de dados publicada. Somente o administrador do Site ou do Servidor pode alterar o proprietário do fluxo e somente para ele próprio.

1. Abra seu fluxo no Tableau Prep Builder.
2. No menu superior, selecione **Servidor** > **Publicar fluxo**.
    
    ![Um menu de servidor com opção para Publicar fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_server_publish_flow.png)
3. Preencha os campos para sua plataforma. Em seguida, clique em **Publicar**. O Tableau Server ou Tableau Cloud é aberto automaticamente na página de **Visão geral** do fluxo no seu navegador padrão.

1. Na caixa de diálogo Publicar no Tableau Server, preencha os seguintes campos:
    - **Projeto:** clique na opção suspensa para selecionar o projeto na hierarquia. Esse deve ser o mesmo projeto no qual os arquivos de saída estão publicados.
    - **Nome:** digite um nome para o fluxo. Esse nome é exibido no servidor, nas páginas de Fluxo. Se quiser substituir um fluxo existente, clique na opção suspensa para selecionar um nome na lista.
    - **Descrição (opcional):** insira uma descrição para o fluxo.
    - **Marcas (opcional):** clique em Adicionar para digitar em uma ou mais marcas, a fim de identificar seu fluxo para que os usuários possam localizá-lo facilmente. Marcas também podem ser adicionadas após a publicação nas páginas de Fluxo no Tableau Server.
2. Clique em Editar na seção Conexões para editar as configurações de conexões ou alterar a autenticação.
    
    ![Um formulário para publicar um fluxo no Tableau Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_serverfiles2.png)
    
    #### Arquivos
    
    Por padrão, as conexões de entrada de arquivo são empacotadas com o fluxo. Os arquivos empacotados não são atualizados quando o fluxo é executado no Tableau Server. Todos os arquivos devem ter a mesma configuração, Upload ou Conexão direta.
    
    **Conexão direta**
    
    Para recuperar os dados mais atuais ao atualizar os arquivos de saída, selecione a Conexão direta se o Tableau Server puder se conectar ao local do arquivo e a localização estiver incluída na lista de permissões da organização.
    
    ![Publique o fluxo no Tableau Server com botões de opção para escolher uma conexão.](/tableau/current/pt-br/prep/pt-br/Img/prep_serverfiles.png)
    
    **Arquivos armazenados em um compartilhamento de rede**
    
    Se as etapas de entrada ou saída apontarem para arquivos armazenados em um compartilhamento de rede (caminho UNC) e o local não estiver incluído na lista de permissões da sua organização, você verá uma mensagem de aviso. Clique no link da mensagem para ver uma lista de locais confiáveis, mova os arquivos e aponte as etapas de entrada e saída para o novo local de arquivo. Para obter mais informações, consulte a Etapa 3 em [Antes de publicar](#pre-publish).
    
    Para obter informações sobre como adicionar locais à lista de permissões da sua organização, consulte [Etapa 4: incluir locais de entrada e saída à lista de permissões](https://help.tableau.com/current/server/pt-br/prep_conductor_configure_network_shares.htm) na ajuda do Tableau Server.
    
    ![Uma mensagem de erro informando que o local de saída não está na sua lista segura e vinculando a lista para adicioná-lo.](/tableau/current/pt-br/prep/pt-br/Img/prep_serverfiles_safelist.png)
    
    **Parâmetros no caminho do arquivo de entrada**
    
    A partir da versão 2022.1.1, você pode agendar e executar fluxos na Web que incluem parâmetros no caminho do arquivo de entrada. Isso requer uma conexão de arquivo direta.
    
    Se seus arquivos estiverem empacotados com o fluxo, ou você estiver usando uma versão anterior do Tableau Prep, todos os parâmetros incluídos nos caminhos de arquivo serão alterados para o valor atual (padrão) e o caminho do arquivo se tornará estático. Para obter mais informações sobre como usar parâmetros em fluxos, consulte [Aplicar parâmetros às etapas de entrada](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#parameters_input_steps).
    
    #### Bancos de dados
    
    Se o fluxo se conectar a um ou mais bancos de dados, selecione um dos tipos de autenticação a seguir a ser usado para se conectar às fontes de dados de entrada de fluxo.
    
    - **Conta Run As do servidor:** a conta de usuário Run As do servidor autenticará todos os usuários.
    - **Prompt de usuário:** você deve editar a conexão no Tableau Server e inserir as credenciais do banco de dados antes de executar o fluxo.
    - **Senha inserida:** as credenciais usadas para se conectar aos dados serão salvas com a conexão e usadas quando o fluxo é executado em uma agenda. Se você abrir o fluxo para editá-lo, precisará inserir novamente suas credenciais.
        
        ![A caixa de diálogo Fluxo de publicação no Tableau Online com configurações de conexão. A senha incorporada está selecionada.](/tableau/current/pt-br/prep/pt-br/Img/prep_publishwithdatabase.png)
        
        **Adicionar credenciais** (versão 2020.1.1 e posterior)
        
        Se você se conectar a conectores de nuvem, poderá adicionar suas credenciais diretamente da caixa de diálogo Publicar fluxo para inserí-las ao fluxo.
        
        1. Clique em Editar na seção Conexões ou clique em Editar credenciais na mensagem de aviso. Em seguida, clique em Adicionar credenciais no menu suspenso Autenticação.
            
            ![A caixa de diálogo Publicar fluxo no Tableau Server mostrando a caixa de diálogo Conexões com a opção Adicionar credenciais.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred2.png)
        2. Na caixa de diálogo de confirmação, clique em Continuar. O Tableau Prep Builder abre automaticamente a página Configurações de conta do servidor ao qual você está conectado.
            
            ![A caixa de diálogo Adicionar credenciais à sua conta.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred3.png)
        3. Adicione suas credenciais e, em seguida, navegue de volta para o Tableau Prep Builder.
            
            ![A guia Configurações da conta no servidor mostra uma lista de fontes de dados e botões para adicionar suas credenciais.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred4.png)
        4. Na caixa de diálogo Terminar de adicionar credenciais, clique em Concluído.
            
            ![A caixa de diálogo Concluir a adição de credenciais com um botão Concluído.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred5.png)
        5. Clique em Editar na seção Conexões e verifique se as credenciais foram adicionadas e incorporadas ao fluxo.
            
            ![A caixa de diálogo Publicar fluxo no Tableau Server mostrando a caixa de diálogo Conexões com credenciais recém-adicionadas.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred6.png)

1. Na caixa de diálogo Publicar no Tableau Cloud, preencha os seguintes campos:
    - **Projeto:** clique na opção suspensa para selecionar o projeto na hierarquia. Esse deve ser o mesmo projeto no qual os arquivos de saída estão publicados.
    - **Nome:** digite um nome para o fluxo. Esse nome é exibido no servidor, nas páginas de Fluxo. Se quiser substituir um fluxo existente, clique na opção suspensa para selecionar um nome na lista.
    - **Descrição (opcional):** insira uma descrição para o fluxo.
    - **Marcas (opcional):** clique em Adicionar para digitar em uma ou mais marcas, a fim de identificar seu fluxo para que os usuários possam localizá-lo facilmente. Marcas também podem ser adicionadas após a publicação nas páginas de Fluxo no Tableau Server.
2. Clique em Editar na seção Conexões para editar as configurações de conexões ou alterar a autenticação.
    
    ![Um formulário para publicar um fluxo no Tableau Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_serverfiles2.png)
    
    #### Arquivos
    
    O Tableau Cloud não suporta conexões diretas de arquivos para dados da etapa de entrada e você deve empacotar seus arquivos com o fluxo. Os arquivos empacotados não são atualizados quando o fluxo é executado no Tableau Cloud.
    
    Não é possível executar o Tableau Prep Conductor para atualizar fluxos do Tableau Prep que se conectam a arquivos simples por meio do Bridge. Para habilitar atualizações de fluxo bem-sucedidas do Prep Conductor, mova o arquivo simples para um local acessível diretamente pelo Tableau Cloud (Google Drive, Box, Dropbox etc.)
    
    **Observação**: o agendamento e a execução de fluxos que incluem parâmetros no caminho do arquivo de entrada não têm suporte no Tableau Cloud porque isso requer uma conexão direta de arquivo. Quando você publica o fluxo, quaisquer parâmetros incluídos nos caminhos de arquivo são alterados para o valor atual (padrão) e o caminho do arquivo torna-se estático.  
      
    Como alternativa, você pode executar fluxos com parâmetros no caminho do arquivo no Tableau Prep Builder ou usando a linha de comando. Para obter mais informações sobre como usar parâmetros em fluxos, consulte [Aplicar parâmetros às etapas de entrada](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#parameters_input_steps).
    
    #### Bancos de dados
    
    Para manter os dados atualizados ao publicar fluxos no Tableau Cloud, é possível se conectar diretamente apenas a fontes de dados hospedadas na nuvem. Para obter mais informações sobre conexões diretas com suporte do Tableau Cloud, consulte [Permitir conexões diretas com dados hospedados em uma plataforma de nuvem](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm).
    
    Se você se conectar a fontes de dados locais, a partir da versão 2025.1, poderá usar um cliente do Tableau Bridge para se conectar e atualizar seus dados no Tableau Cloud. Para usar o cliente do Tableau Bridge:
    
    - O cliente do Tableau Bridge deve ser configurado para usar um pool de clientes do Bridge (não o pool padrão)
    - Um ou mais clientes de ponte conectados devem ser incluídos no pool e os clientes devem estar ativos
    - O domínio deve ser especificado através do Lista de permissões de rede privada e configurado para fazer parte do pool.
    
    ![Configurações do site do Tableau Bridge mostrando a configuração do pool do Bridge.](/tableau/current/pt-br/prep/pt-br/Img/prep_bridge_setting.png)
    
    Para obter mais informações, consulte [Configurar o pool do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm) na ajuda do Tableau Cloud.
    
    **Observação**: Ao conectar-se a fontes de dados locais em versões anteriores do Tableau Prep, você deve primeiro converter as fontes de dados em uma fonte de dados publicada e o Tableau Cloud pode usar um cliente do Tableau Bridge para se conectar aos dados, se o Tableau Bridge estiver configurado para a fonte de dados.
    
    Para obter mais informações sobre como usar um Tableau Bridge, consulte [Permitir que os publicadores mantenham conexões em tempo real para dados locais](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#clientsummary).
    
    Se o fluxo se conectar a uma fonte de dados baseada em nuvem que ofereça suporte a uma conexão direta, selecione um dos seguintes tipos de autenticação para se conectar às fontes de dados de entrada de fluxo.
    
    - **Prompt de usuário:** você deve editar a conexão no Tableau Cloud e inserir as credenciais do banco de dados antes de executar o fluxo.
    - **Senha inserida:** as credenciais usadas para se conectar aos dados serão salvas com a conexão e usadas quando o fluxo é executado em uma agenda. Se você abrir o fluxo para editá-lo, precisará inserir novamente suas credenciais.
    
    ![A caixa de diálogo Fluxo de publicação no Tableau Online com configurações de conexão.](/tableau/current/pt-br/prep/pt-br/Img/prep_publishdatasource_online.png)
    
    - Se você não estiver usando um cliente do Tableau Bridge para se conectar à sua fonte de dados local, selecione o botão de opção Publicar fonte de dados. A seleção desta opção converte a conexão de entrada da fonte de dados em uma fonte de dados publicada quando você publica o fluxo no Tableau Cloud.
    
    Se o Tableau Bridge estiver configurado para a fonte de dados e ela for compatível com Tableau Cloud, os dados poderão ser atualizados quando o fluxo for executado. Consulte [Permitir conexões diretas a dados hospedados em uma plataforma de nuvem](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm) para obter mais informações.
    
    - Para substituir as conexões de fonte de dados no local para o fluxo no Tableau Prep Builder pela fonte de dados publicada, selecione Atualizar entradas de fluxo para usar fontes de dados publicadas na seção Mais opções antes de publicar o fluxo.
    
    Se você não marcar a caixa de seleção, o fluxo no Tableau Prep Builder permanecerá conectado à fonte de dados local e o fluxo no Tableau Prep Builder poderá ficar fora de sincronia com a versão publicada do fluxo. Para continuar trabalhando com o fluxo, é necessário baixá-lo do Tableau Cloud para editá-lo e, em seguida, republicá-lo.
    
    ![A caixa de diálogo Publicar fluxo no Tableau Online com a caixa de seleção Atualizar entradas de fluxo para usar fontes de dados publicadas destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_conductor_publish_online4.png)
    
    **Adicionar credenciais** (versão 2020.1.1 e posterior)
    
    Se você se conectar a conectores de nuvem, poderá adicionar suas credenciais diretamente da caixa de diálogo Publicar fluxo para inserí-las ao fluxo.
    
    1. Clique em Editar na seção Conexões ou clique em Editar credenciais na mensagem de aviso. Em seguida, clique em Adicionar credenciais no menu suspenso Autenticação.
        
        ![A caixa de diálogo Publicar fluxo no Tableau Online mostrando a caixa de diálogo Conexões com a opção Adicionar credenciais.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_Online_cred2.png)
    2. Na caixa de diálogo de confirmação, clique em Continuar. O Tableau Prep Builder abre automaticamente a página Configurações de conta do servidor ao qual você está conectado.
        
        ![A caixa de diálogo Adicionar credenciais à sua conta.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred3.png)
    3. Adicione suas credenciais e, em seguida, navegue de volta para o Tableau Prep Builder.
        
        ![A guia Configurações da conta no servidor mostra uma lista de fontes de dados e botões para adicionar suas credenciais.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred4_254.png)
    4. Na caixa de diálogo Terminar de adicionar credenciais, clique em Concluído.
        
        ![A caixa de diálogo Concluir a adição de credenciais com um botão Concluído.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_cred5.png)
    5. Clique em Editar na seção Conexões e verifique se as credenciais foram adicionadas e incorporadas ao fluxo.
        
        ![A caixa de diálogo Publicar fluxo no Tableau Online mostrando a caixa de diálogo Conexões com credenciais recém-adicionadas.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_cloud_Online_cred6.png)

### Quem pode fazer isso

- Administrador do servidor, Creator (administrador de site) e Creator (Criador) têm acesso total de conexão e publicação.
- O Creator pode realizar as tarefas de criação na Web.
- Explorer (pode publicar)