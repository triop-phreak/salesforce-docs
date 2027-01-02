---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9426bf4ed76e44ebb1ea49b49b28a0ba869a0f5eb0d9ee78a512663babc7579f
title: Ativar a IA no Tableau para seu site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7264096f59429af77588741959c6e414756ed17b3dc340ab978f9db33cb57c32
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Ative a IA no seu site do Tableau Cloud

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

A IA no Tableau traz recursos confiáveis de IA generativa para toda a plataforma Tableau.A IA no Tableau pode aprimorar a análise de dados sugerindo etapas para ajudar você a limpar os dados nos fluxos do Tableau Prep, criando cálculos para os fluxos do Tableau Prep ou ao criar uma visualização, recomendando perguntas esclarecedoras para explorar os dados, resumindo as principais métricas, criando visualizações atraentes diretamente dos conjuntos de dados e ajudando a explorar e obter informações em painéis.

A IA no Tableau foi desenvolvida pela IA generativa e herda a [Camada de confiança do Einstein](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm) e os controles de segurança.Para saber mais sobre a IA no Tableau, consulte [IA no Tableau](https://help.tableau.com/current/tableau/pt-br/about_tableau_gai.htm).Para obter informações gerais sobre a IA generativa do Einstein, consulte [Sobre a IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) na ajuda do Salesforce.

Este tópico inclui procedimentos para quatro cenários diferentes e orienta você pelas etapas necessárias para configurar a IA para uso no Tableau Cloud em cada um desses cenários.As etapas que você segue dependem do que você está tentando fazer:

- **Experimentar a IA grátis**: se você já é cliente do Tableau Cloud, mas não tem o Tableau+, pode iniciar uma avaliação de 60 dias de recursos selecionados do Tableau Agent.Para obter mais informações, consulte [Experimentar o Tableau Agent em um site existente](#Try-AI-Discover).
- **Clientes de teste:** se você estiver testando IA no Tableau com uma avaliação, vá para as instruções mais adiante neste tópico: [Ative a IA no Tableau com uma nova avaliação de site do Tableau Cloud](#GenAI_trial).
- **Clientes do Tableau Pulse:** os administradores do Tableau Cloud podem ativar resumos de informações e melhor correspondência semântica para o Ask Q&A no Tableau Pulse.Para obter mais detalhes, veja [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Clientes do Tableau Cloud+ e Tableau+:** os clientes do Tableau Cloud+ e do Tableau+ podem configurar o Tableau Agent no Pulse, bem como outros recursos de IA generativa e do Tableau Agent.Esses recursos exigem etapas de configuração adicionais no Salesforce e são descritos em [Configurar sites do Tableau Cloud para IA](#GenAI_config_SF_Tab).

**Acesso ao Tableau Agent em outros aplicativos**

- **Tableau Desktop** (versão 2025.1 e posterior): os usuários conectados a um site do Tableau Cloud com o Tableau Cloud+ ou Tableau+ com IA habilitada poderão acessar o Tableau Agent e definir as configurações do Tableau Agent em painéis (versão 2026.2.4 e posterior).Para obter mais detalhes, veja [Criar exibições e explorar dados com o Tableau Agent](https://help.tableau.com/current/pro/desktop/pt-br/desktop_einstein.htm) na Ajuda do Tableau Desktop e da Criação na Web.
- **Tableau Prep** (versão 2025.2 e posterior): os usuários que estiverem conectados a um site do Tableau Cloud com o Tableau Cloud+ ou o Tableau+ com a IA ativada poderão acessar o Tableau Agent no Tableau Prep Builder e no Tableau Cloud para a criação na Web do Tableau Prep, a fim de ajudar a limpar e transformar seus dados.Para obter mais detalhes sobre esse recurso, consulte [Criar fluxos do Tableau Prep com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm) na ajuda do Tableau Prep.
- **Tableau Server** (versão 2025.3 e posterior): use o Tableau Agent ao se conectar ao Tableau Server com a IA habilitada.Para obter mais informações sobre como usar o Tableau Agent com o Tableau Server, consulte [Ativar a AI no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

## Pré-requisitos para habilitar IA no Tableau Cloud

**Observação**: a IA no Tableau não está disponível para usuários Government Cloud.

Os clientes do Tableau Cloud têm algumas opções para configurar a IA generativa em seus sites.As etapas necessárias dependem de quais recursos você tem acesso e deseja.

- Recursos do Tableau Pulse, como resumos de informações e melhor correspondência semântica para Ask Q&A, precisam ser ativados nas configurações do site do Tableau Cloud, mas não exigem que você faça login em uma organização do Salesforce.
- O Tableau Agent no Pulse deve ser ativado nas configurações de site do Tableau Cloud e também requer uma conexão com uma organização do Salesforce.Para obter mais informações, consulte [Configurar sites do Tableau Cloud para IA](#GenAI_config_SF_Tab) e [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai).
- Para usar a IA generativa com outros recursos, como criação na Web do Tableau Cloud, Tableau Prep e Tableau Catalog, você precisa ter o Tableau Cloud+ ou Tableau+, e a configuração é necessária tanto no Tableau quanto no Salesforce.Para obter instruções, consulte [Configurar sites do Tableau Cloud para IA](#GenAI_config_SF_Tab).Para ativar a IA no Tableau para esses recursos, você precisará do seguinte:
    
    - Um site do Tableau Cloud com o Tableau Cloud+ ou o Tableau+.Para obter mais informações, consulte [Sobre o Tableau Cloud+ Edition](https://help.tableau.com/current/online/pt-br/to_tab_cloud_plus_features.htm) ou [Sobre o Tableau+](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm)
    - Uma organização Salesforce que tem a IA generativa do Einstein configurada.Ao adquirir o Tableau Cloud+ ou o Tableau+, uma organização do Salesforce será provisionada para você, caso ainda não tenha uma, mas será necessário configurá-la para a IA generativa do Einstein.As instruções abaixo explicam isso.
    - A instância do Data Cloud.Ao adquirir o Tableau Cloud+ ou o Tableau+, uma instância do Data Cloud será fornecida, caso você ainda não tenha uma.
    - As permissões e credenciais adequadas para Tableau e Salesforce.Elas são explicadas abaixo.
    
    Para obter instruções completas, acesse [Configurar sites do Tableau Cloud para IA](#GenAI_config_SF_Tab) abaixo.

### Permissões e credenciais para conectar o Tableau e o Salesforce

Para conectar sua organização Salesforce ao seu site do Tableau, você precisará de credenciais de usuário com as seguintes funções e permissões:

- **Tableau**: função do _administrador de site do Tableau Cloud (Explorer ou Creator)_.Para obter mais informações sobre a configuração desta função de site e suas permissões, consulte [Definir funções do site de usuários](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).
- **Salesforce**: permissão para _personalizar o perfil do aplicativo._Para obter mais informações sobre essa permissão, consulte [Recursos do usuário com permissão de perfil “Personalizar aplicativo”](https://help.salesforce.com/s/articleView?id=000386451&type=1) na ajuda do Salesforce.
    
    Se você receber o erro “API\_CURRENTLY\_DISABLED: API is disabled for this User” ao tentar se conectar à sua organização do Salesforce, verifique o perfil do usuário em Sistema > Permissões do sistema e certifique-se de que a caixa de seleção API habilitada esteja marcada.

**Observação**: quando a organização do Salesforce é provisionada para clientes do Tableau Cloud+ ou do Tableau+, o usuário administrador criado já deve ter a permissão Personalizar aplicativo atribuída.Para obter mais informações sobre esta permissão, consulte [Permissões personalizadas](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5), e [Conceder permissões em configurações personalizadas](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) na ajuda do Salesforce.

## Configurar sites do Tableau Cloud para IA

Para aproveitar ao máximo a IA generativa no Tableau, você deve fazer alterações de configuração no Salesforce e no seu site do Tableau Cloud.Esse é um processo de várias etapas, e os procedimentos a seguir descrevem como fazer isso.Essas opções estão disponíveis para clientes do Tableau.

Resumidamente, a configuração inclui duas partes principais: configurar a IA generativa do Einstein no Salesforce e, em seguida, configurá-la no seu site do Tableau Cloud.

**Observação**: se você tiver uma instância existente do Salesforce com Tableau+, precisará trabalhar com seu administrador do Salesforce para garantir a configuração adequada da organização do Salesforce.Depois que o administrador do Salesforce concluir a configuração da organização do Salesforce, ele poderá fornecer um conjunto de credenciais para um usuário do Salesforce com as permissões necessárias para o administrador do Tableau.O administrador do Tableau pode usar essas credenciais para habilitar a conexão da IA no Tableau e nessa organização do Salesforce.

Aqui está um esboço dessas etapas, seguido de instruções detalhadas:

- Configurar a IA generativa do Einstein de aplicativos no Salesforce:
    
    [Etapa 1: ativar sua organização do Salesforce](#GenAI_activate_SForg).
    
    [Etapa 2: configurar um usuário do arquiteto do Data Cloud](#setup_dc_permissions).
    
    [Etapa 3: ative a nuvem de dados](#GenAI_enable_DC).
    
    [Etapa 4: configurar o Salesforce Org](#configure_SF_org).

- [Configurar IA no Tableau](#GenAI_config_Tab)

### Configurar IA generativa do Einstein de aplicativos no Salesforce

Para configurar a IA generativa do Einstein para sua organização do Salesforce, conclua as etapas a seguir.

#### Etapa 1: ativar sua organização do Salesforce

Após a conclusão da compra, a Salesforce enviará um convite por e-mail para ativar seu novo Salesforce Org.Sua ativação provisionará o Salesforce Org e finalizará a criação do seu usuário do Salesforce Org.

**Nota**: se você forneceu uma Salesforce Org existente, trabalhe com seu administrador do Salesforce para ativar o Data Cloud e a IA generativa do Einstein.Se sua organização estiver configurada como um Data Cloud One Companion, você precisará executar as etapas da Configuração de IA generativa na organização inicial à qual está conectada.Para obter mais informações, consulte o conteúdo de [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) na ajuda do Salesforce.

#### Etapa 2: configurar um usuário do arquiteto do Data Cloud

Para ativar o Data Cloud, você precisa ter o conjunto de permissões do Arquiteto do Data Cloud.Se você não vê Configuração do Data Cloud no seu menu de configuração, conclua as etapas desta seção.Caso contrário, prossiga para a próxima seção para ativar o Data Cloud.

Para obter mais informações sobre conjuntos de permissões do Data Cloud, consulte [Conjuntos de permissões padrão do Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) na ajuda do Salesforce.

![O menu de configuração do Salesforce.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_data_cloud_setup2.png)

##### Adicionar o conjunto de permissões do arquiteto do Data Cloud a um usuário

1. No canto superior direito, selecione o ícone Configurar![Ícone de engrenagem de configuração do Salesforce](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_icon_19x20.png).
2. Selecione Configuração no menu suspenso.
    
    ![A opção de menu de configuração do Salesforce.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_data_cloud_setup3.png)
3. Na caixa Localização rápida, digite Usuários, então selecione **Usuários** nos resultados.
    
    ![O menu de configuração dos usuários](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_users.png)
4. Na página Usuários, selecione o usuário que deve ter permissões do Data Cloud.Clique no Nome de usuário, Pseudônimo, ou Nome de usuário para abrir e editar o perfil do usuário.
    
    ![Página da lista de usuários administradores no Salesforce.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_user_list.png)
5. Para visualizar os conjuntos de permissões atribuídos ao usuário, na página Perfil do usuário, passe o mouse sobre Atribuições de conjunto de permissões, então selecione Editar tarefas.Se o usuário já tiver atribuído o conjunto de permissões do Arquiteto do Data Cloud ou Administrador de marketing do Data Cloud, ele aparecerá nos primeiros 5 conjuntos de permissões.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_user_permissions.png)
6. Na página Conjuntos de permissões, selecione a permissão do Arquiteto do Data Cloud nos Conjuntos de permissões disponíveis e selecione a seta Adicionar para adicioná-la aos Conjuntos de permissões habilitados.Em seguida, selecione Salvar.
    
    ![A página Conjuntos de permissões no Salesforce.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_add_permissions.png)

Agora você deve ver Configuração da nuvem de dados no menu Configurar.

![Menu Configuração do Salesforce com opção de menu Configuração do Data Cloud destacada](/tableau/current/pt-br/online/pt-br/Img/tab_gai_data_cloud_setup.png)

#### Etapa 3: ative a nuvem de dados

Habilite o Data Cloud em sua organização Salesforce provisionada.Os usuários devem ter o conjunto de permissões do Arquiteto do Data Cloud atribuído para habilitar o Data Cloud.Para obter mais informações sobre como configurar o Data Cloud no Salesforce, consulte [Definir e Ativar no Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) na ajuda do Salesforce.

1. Faça login em seu Salesforce Org no Salesforce.
2. No canto superior direito, selecione o ícone Configurar![Ícone de engrenagem de configuração do Salesforce](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_icon.png).
3. Selecione Configuração do Data Clould no menu suspenso.Se você não vir essa opção, talvez seus usuários não tenham as permissões do Data Cloud configuradas.Se for esse o caso, siga as etapas em [Etapa 2: configurar um usuário do arquiteto do Data Cloud](#setup_dc_permissions).
    
    ![Menu Configuração do Salesforce com opção de menu Configuração do Data Cloud destacada](/tableau/current/pt-br/online/pt-br/Img/tab_gai_data_cloud_setup.png)
4. Na página de Configuração do Data Cloud, selecione Iniciar para começar a provisionar o Data Cloud da sua organização.Isso pode demorar alguns minutos.
    
    ![Página de configuração do Data Cloud na organização do Salesforce.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_datacloud.png)

O processo é executado automaticamente.Quando concluído, sua página ficará parecida com a página abaixo.

![Tela de boas-vindas ao Data Cloud após a conclusão da configuração inicial.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_datacloud2.png)

#### Etapa 4: configurar o Salesforce Org

Configure sua organização do Salesforce para ativar a IA generativa do Einstein.A configuração do Data Cloud deve ser concluída para que você possa ativar a Camada de Confiança do Einstein, configurar o mascaramento de dados e ativar a coleta e o armazenamento de dados de IA generativa do Einstein.

Será necessário fazer o seguinte:

- Ative o Einstein Generative AI para sincronizar o Einstein e o Data Cloud e usar recursos de IA generativa.
- Configure o Einstein Trust e configure o mascaramento de dados para Informações de Identificação Pessoal (PII).
- (Opcional) Ative a coleta e o armazenamento de dados do Einstein para armazenar seus dados de auditoria e feedback da IA generativa do Einstein no Data Cloud.

Para obter mais informações, consulte [Configurar IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) na Ajuda do Salesforce.

##### Ative Einstein

1. Na sua organização Salesforce, se você ainda não estiver nas páginas Configurar, selecione o ícone de Configurar![Ícone de engrenagem de configuração do Salesforce](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_icon.png) no canto superior direito da página.Em seguida, selecione Configuração no menu suspenso.
2. Na caixa Localização rápida da configuração, digite Configuração do Einstein, então selecione Configuração do Einstein nos resultados.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_einstein.png)
3. Habilite Ligar o Einstein.

![Caixa de diálogo Configuração do Einstein com opções para ativar IA generativa, confiança e auditoria do Einstein](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_einstein_setup.png)

##### Ative a camada de confiança do Einstein

A Camada de confiança do Einstein identifica e mascara informações confidenciais nos prompts antes de enviá-las ao modelo de linguagem grande (LLM).A Camada de confiança do Einstein usa o mascaramento de dados para proteger dados confidenciais, como informações de identificação pessoal (PII), contra exposição a LLMs externos.Conclua esta etapa para criar confiança em sua IA generativa e personalizar controles de privacidade de dados que são integrados à experiência do usuário final.

**Observação**: a configuração do Data Cloud deve ser concluída antes que você possa ativar a Camada de confiança do Einstein e configurar o mascaramento de dados.

1. Na página de configuração do Einstein, na seção Definir as configurações da Camada de confiança do Einstein, selecione Acessar a Camada de confiança do Einstein.
2. Na página Camada de confiança do Einstein, ative o Mascaramento de dados do modelo de linguagem grande e defina as opções de mascaramento de PII para sua organização.
    
    ![Página de configurações de mascaramento de PII e camada de confiança do Einstein.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_trust_pii_2.png "Configurações de mascaramento de PII e camada de confiança do Einstein.")

##### Ativar a coleta e o armazenamento de dados da IA generativa do Einstein

Monitore o uso de IA generativa na sua organização Salesforce e garanta que o uso da IA esteja em conformidade com suas políticas de segurança, privacidade, regulamentação e governança de IA.Esse recurso pode consumir créditos do Data Cloud.Para obter mais informações consulte [Uso da IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage.htm).

**Observação**: a configuração do Data Cloud deve ser concluída antes que você possa ativar a coleta e o armazenamento de dados de IA generativa do Einstein.

1. Na caixa Localização rápida da configuração, digite Auditoria do Einstein e selecione Configuração de auditoria, análise e monitoramento do Einstein nos resultados.
    
    ![Caixa de localização rápida da configuração do Salesforce Org procurando pela página de feedback do Einstein.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_feedback.png)
2. Na página Configuração de auditoria, análise e monitoramento do Einstein, ative Auditoria e feedback.Pode levar algumas horas até que os dados de auditoria da IA Generativa do Einstein estejam disponíveis no Data Cloud.
    
    ![Página de feedback do Einstein no Salesforce Org.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_sf_setup_feedback2.png)

### Configurar IA no Tableau

Ative a funcionalidade de IA generativa para recursos específicos no Tableau Cloud seguindo os procedimentos abaixo.Para alguns recursos, você pode optar por ativá-lo para um único grupo de usuários ou para todos os usuários do seu site.Para obter mais informações, consulte [Ativar a IA no Tableau para usuários em um grupo](#AI_user_groups).

**Observação:** esse recurso usa IA generativa, que é construída na Camada de confiança do Einstein. Seus dados permanecem seguros e protegidos por meio de controles de dados e privacidade perfeitamente integrados à experiência do usuário. Para obter mais informações, consulte [Einstein Trust](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm).

1. Entre no Tableau Cloud como administrador do site.
2. No site onde você deseja ativar os recursos generativos de IA, selecione Configurações.
3. (Opcional) Na seção Configuração de IA por recurso, selecione o menu Ações![Menu Ações.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_menu_24x13.png)e Habilitar ao lado de Tableau Pulse: resume as principais informações de métricas e Tableau Pulse: obtém melhores correspondências semânticas em informações em todos os idiomas ao fazer perguntas.Esses recursos não exigem uma organização Salesforce.
4. Faça login em seu Salesforce Org.
    
    - Selecione Conectar ao Salesforce.
    - Na página Logon|Salesforce, insira as credenciais de usuário do Salesforce da organização do Salesforce.
        
        - A ID de usuário do Salesforce deve receber a permissão Personalizar perfil de aplicativo.Para obter mais informações, consulte [Recursos do usuário com permissão de perfil “Personalizar aplicativo”](https://help.salesforce.com/s/articleView?id=000386451&type=1) na ajuda do Salesforce.
        - Sua organização do Salesforce deve ter IA generativa do Einstein ativada.
        
        ![Página de login do Salesforce com campos para nome de usuário e senha e um botão azul de Logon.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_login_sf.png)
    - Na página Permitir acesso, selecione Permitir.
    - Depois de se conectar com sucesso à sua organização do Salesforce, você também pode editar, testar ou excluir sua conexão conforme necessário.
        
        ![Configuração do site da IA no Tableau mostrando a seção Conectar.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Para cada recurso de IA no Tableau que você deseja ativar, selecione o menu Ações ![Menu Ações](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_menu.png)e, em seguida, selecione Ativar.Selecione dentre os seguintes recursos:
    
    - Tableau Agent no Pulse: descobrir informações mais profundas com análise conversacional: permitir que os usuários explorem grupos de métricas usando o Tableau Agent no Pulse.O Tableau Agent no Pulse usa algoritmos estatísticos para examinar métricas agrupadas e revelar informações que são relevantes, interessantes e que valem a pena investigar.Para obter mais informações sobre este recurso, consulte [Ativar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Observação:** o Enhanced Q&A (Discover) foi renomeado para Tableau Agent no Pulse.A funcionalidade permanece a mesma.Apenas o nome foi alterado.
    - Tableau Agent na criação: cria visualizações ou conclui tarefas para você usando uma interface de usuário conversacional: permitir que os usuários elaborem visualizações e criem e entendam cálculos com a assistência do Tableau Agent na criação na Web do Tableau Cloud e no Tableau Desktop (versão 2025.1 e posterior).Para obter mais informações sobre o Tableau Agent, consulte [Explorar seus dados com o Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein.htm).
    - Tableau Agent em painéis: oferece resumos e informações do painel e permite que os usuários façam perguntas sobre seus dados usando linguagem natural: permitir que os consumidores do painel obtenham rapidamente uma visão geral ou informações sobre seus painéis e consultem a fonte de dados subjacente para fazer perguntas sobre seus dados.Os autores do painel podem controlar o acesso a esses recursos, bem como configurar quais planilhas e informações incluir.Para obter mais informações, consulte [Tableau Agent em painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).
        
        **Observação**: o Tableau Agent em Painéis exige que os usuários tenham o Acesso à IA e o recurso de permissão Consultar dados completos em todas as pastas de trabalho onde desejam usar o Tableau Agent.A permissão Consultar dados completos garante que o agente tenha acesso aos dados subjacentes necessários para funcionar.Como administrador, você também pode configurar uma opção para permitir que os usuários solicitem permissões de acesso diretamente no Tableau Agent.Para obter mais informações, consulte [Permitir que os usuários solicitem permissões para acessar o Tableau Agent em painéis](#request_permissions) e [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).
    - Tableau Agent no Tableau Prep: sugere etapas para limpar e transformar seus dados: permitir que os usuários limpem seus dados, criem campos calculados e criem fluxos com a ajuda do Tableau Agent.Esse recurso está disponível na criação na Web do Tableau Prep no Tableau Cloud e no Tableau Prep Builder (versão 2025.2 e posteriores).Para obter mais informações sobre o Tableau Agent no Tableau Prep, consulte [Criar fluxos do Tableau Prep com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm).
    - Tableau Agent no Tableau Catalog: cria rascunhos de descrições de ativos: permitir que os usuários gerem automaticamente descrições para fontes de dados, pastas de trabalho e tabelas.Para obter mais informações sobre IA generativa no Tableau Catalog, consulte [Gerenciar conteúdo da Web](https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm).
    - Tableau Knowledge: gerenciar e otimizar o conhecimento de negócios para melhorar a precisão do agente de IA: use o Tableau Knowledge para criar grafos de conhecimento conectados que combinam conteúdo confiável do Tableau Cloud (pastas de trabalho, fontes de dados, planilhas) com contexto organizacional e preferências da empresa.Para obter mais informações, consulte Sobre o Tableau Knowledge.
        
        ![Seção IA no Tableau em Configurações do site mostrando a lista de recursos de inteligência artificial disponíveis.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_agent_264.1.png)

#### Ativar a IA no Tableau para usuários em um grupo

Você pode ativar os recursos da IA no Tableau para um único grupo de usuários ou para todos os usuários do seu site.Atualmente, essa opção está disponível para o Tableau Agent no Pulse (recursos selecionados), o Tableau Agent na criação e os recursos do Tableau Agent no Tableau Prep.Para saber como criar um grupo de usuários para esses recursos de IA no Tableau, consulte [Criar um grupo e adicionar usuários a ele](https://help.tableau.com/current/online/pt-br/to_add_users_groups.htm).

1. Na IA no Tableau, selecione o menu Ações![Menu Ações.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_menu_24x13.png)do recurso onde você deseja definir o acesso ao grupo.
2. Se o recurso não estiver ativado, selecione Ativar.
3. Selecione o menu Ações![Menu Ações.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_menu_24x13.png)novamente e Selecionar grupo de usuários.
    
    ![Selecione o menu Ações de grupo de usuários.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_group_menu.png)
4. Na caixa de diálogo Selecionar grupo de usuários, selecione um único grupo de usuários e clique em Aplicar.Somente os usuários desse grupo de usuários poderão acessar o Tableau Agent para a área de recursos selecionada.Todos os outros usuários poderão clicar no ícone do Tableau Agent, mas receberão um erro de permissões.
    
    ![Caixa de diálogo Selecionar grupo de usuários.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_select_user_groups.png)
5. Clique em Salvar na parte superior da página para salvar as configurações do site.

#### Permitir que os usuários solicitem permissões para acessar o Tableau Agent em painéis

Para usar o Tableau Agent em painéis, os usuários devem ter ambas as permissões Acesso à IA e Consultar dados completos concedidas na pasta de trabalho.Você pode permitir que os usuários que abrem o Tableau Agent sem essas permissões as solicitem diretamente da exibição de painel.Quando ativado, o usuário verá uma opção para Solicitar acesso ao abrir o Tableau Agent em um painel.Um e-mail de solicitação de acesso é enviado ao proprietário do conteúdo ou do projeto, que pode conceder as permissões necessárias.

1. Entre no seu site do Tableau Cloud como administrador de site.
2. No painel de navegação, clique em Configurações.
3. Na guia Geral, role até a seção Solicitar acesso a recursos de inteligência artificial.
4. Marque a caixa de seleção para Permitir que os usuários solicitem permissões de Acesso à IA e Consultar dados completos.
    
    ![Caixa de diálogo Configuração do site para habilitar a opção Solicitar acesso a recursos de inteligência artificial.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Na parte superior ou inferior da página Configurações, clique em Salvar.

## Ative a IA no Tableau com uma nova avaliação de site do Tableau Cloud

Você pode testar IA no Tableau em um novo site do Tableau inscrevendo-se para uma avaliação gratuita do Tableau Cloud.Para iniciar sua avaliação, [preencha este formulário de registro](https://www.tableau.com/pt-br/products/trial) ou entre em contato com seu executivo de conta.Após se inscrever, você receberá acesso ao seu novo site do Tableau Cloud.

Como usuário de avaliação, a maior parte da configuração é feita para você.Embora as solicitações sejam gratuitas durante o teste, podem haver limites quanto ao número de solicitações que você pode fazer por hora.

A nova avaliação de site do Tableau Cloud inclui os seguintes recursos de IA no Tableau.

- Tableau Agent no Pulse.Os resumos de insights do Tableau Pulse e a correspondência semântica do Tableau Pulse ao fazer perguntas não exigem o Tableau+, portanto, você não precisa de um site de avaliação para ativar esses recursos.
- O Tableau Agent está disponível para criação de conteúdo na Web no Tableau Desktop (versão 2025.1 e posterior) e no Tableau Prep Builder (versão 2025.2 e posterior).
- Tableau Agent em painéis.

Os seguintes recursos e opções não estão disponíveis ao usar a experiência de avaliação:

- Tableau Agent no Tableau Catalog
- Tableau Knowledge
- Mascaramento de dados personalizado
- Trilha de auditoria no Data Cloud

> [!TIP]
> 
> **Dica:** não é possível adicionar uma versão de avaliação de todos os recursos da IA no Tableau a um site do Tableau já existente.No entanto, você pode experimentar o Tableau Agent no Pulse em um site existente.Para obter mais informações, consulte [Experimentar o Tableau Agent em um site existente](#Try-AI-Discover).

Para começar a usar IA no Tableau, conclua as seguintes etapas:

1. Faça logon no site do Tableau Cloud de avaliação como administrador de site.
2. Selecione Configurações.
3. Na seção IA no Tableau, Configurações de IA por recurso, selecione o menu Ações![Menu Ações](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_actions_menu.png)e, em seguida, selecione Ativar.
    
    **Observação**: para alguns recursos, você pode optar por ativá-lo para um único grupo de usuários ou para todos os usuários do seu site.Para obter mais informações, consulte [Ativar a IA no Tableau para usuários em um grupo](#AI_user_groups).
    
    ![A página de configurações do site da IA no Tableau onde você pode ativar os recursos de IA para seu site de avaliação.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_admin_trials_264.1.png)
4. Selecione dentre os seguintes recursos:
    
    - Resumos de informações do Tableau Pulse: resume os insights principais das métricas que os usuários seguem: permite que os usuários vejam seus resumos de informações personalizadas e obtenham uma visão geral rápida de mudanças importantes em suas métricas.Para obter mais informações sobre IA generativa no Tableau Pulse, consulte [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Correspondência semântica do Tableau Pulse: obtém melhores correspondências em informações em qualquer idioma para o Ask Q&A: permitir que os usuários obtenham os melhores resultados semânticos ao usar o Ask Q&A para explorar uma única métrica, em qualquer idioma.Para obter mais informações sobre este recurso, consulte [Ativar melhores correspondências semânticas para Ask Q&A no Tableau](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent no Pulse: descobrir informações mais profundas com análise conversacional: permitir que os usuários explorem grupos de métricas usando o Tableau Agent no Pulse e exibam informações relevantes, interessantes e que valem a pena investigar.Para obter mais informações sobre este recurso, consulte [Ativar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent na criação: cria visualizações ou conclui tarefas para você usando uma interface de usuário conversacional: permitir que os usuários elaborem visualizações e criem e entendam cálculos com a assistência do Tableau Agent.Para obter mais informações sobre o Tableau Agent na criação na Web do Tableau Cloud, consulte [Explore seus dados com o Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein.htm).
    - Tableau Agent em painéis: oferece resumos e informações do painel e permite que os usuários façam perguntas sobre seus dados usando linguagem natural: permitir que os consumidores do painel obtenham rapidamente uma visão geral ou informações sobre seus painéis e consultem a fonte de dados subjacente para fazer perguntas sobre seus dados.Os autores do painel podem controlar o acesso a esses recursos, bem como configurar quais planilhas e informações incluir.Para obter mais informações, consulte [Tableau Agent em painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).Você deve optar primeiro por ativar esse recurso.
        
        **Observação**: o Tableau Agent em Painéis exige que os usuários tenham o Acesso à IA e o recurso de permissão Consultar dados completos em todas as pastas de trabalho onde desejam usar o Tableau Agent.A permissão Consultar dados completos garante que o agente tenha acesso aos dados subjacentes necessários para funcionar.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).
    - Tableau Agent no Tableau Prep: sugere etapas para limpar e transformar seus dados: permite que os usuários usem o Tableau Agent para ajudá-los a limpar seus dados, criar campos calculados e criar fluxos.Esse recurso está disponível na criação na Web do Tableau Prep no Tableau Cloud e no Tableau Prep Builder (versão 2025.2 e posteriores).Para obter mais informações sobre o Tableau Agent no Tableau Prep, consulte [Criar fluxos do Tableau Prep com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm).
5. Navegue até uma pasta de trabalho do Tableau, um painel ou um fluxo do Tableau Prep e selecione o ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_desktop_agent_icon.png) para abrir o painel do Tableau Agent e digitar uma solicitação.No Tableau Prep Builder, os usuários devem estar conectados ao site do Cloud com a IA no Tableau ativada para ver o ícone.

**Importante**: para usar a IA no Tableau em seu site de produção após o término da sua avaliação, você precisará comprar o Tableau Cloud+ ou o Tableau+, conectar-se a uma organização do Salesforce que tenha a IA generativa do Einstein configurada e concluir as etapas de configuração descritas acima neste tópico.

## Experimentar o Tableau Agent em um site existente

Você pode experimentar o Tableau Agent no Pulse em seu site do Tableau existente com a configuração de site Experimente a IA.Esta avaliação gratuita é de 60 dias e limitada apenas ao Tableau Agent no Pulse.Para saber mais, consulte [Experimentar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/tableau_gai_trial.htm).O Tableau Agent no Pulse era anteriormente conhecido como Enhanced Q&A (Descubra mais).

> [!TIP]
> 
> **Dica:** experimentar a IA em sites do Tableau existentes não gera acesso ao Tableau Agent para criação na Web ou painéis.Para experimentar outros recursos da IA no Tableau, você deve se inscrever para uma nova avaliação de site no Tableau Cloud.Para obter mais informações, consulte [Ative a IA no Tableau com uma nova avaliação de site do Tableau Cloud](#GenAI_trial).

Se você não tem o Tableau+, mas tem um site do Tableau Cloud existente, pode experimentar o Tableau Agent com a configuração de site Experimente a IA.

Você pode experimentar os seguintes recursos de IA no Tableau:

- Tableau Agent no Pulse
- Tableau Agent no Tableau Prep (versão 2026.3.1 e posterior)

Esta avaliação gratuita é de 60 dias e limitada apenas a estes recursos do Tableau Agent.O Tableau Agent no Pulse era anteriormente conhecido como Enhanced Q&A (Descubra mais).Para saber mais, consulte [Experimentar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/tableau_gai_trial.htm).Para obter mais informações sobre o Tableau Agent no Tableau Prep, consulte [Experimentar o Tableau Agent no Prep grátis](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Iniciar sua avaliação

**Observação**: antes de iniciar a avaliação do Tableau Pulse, certifique-se de que ele já esteja configurado no seu site.Para saber como ativar o Tableau Pulse, consulte [Configurar seu site para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm).

Não há como pausar a avaliação depois que ela começa.Iniciar a avaliação ativa automaticamente o Tableau Agent no Pulse e o Tableau Agent no Tableau Prep para seu site.Você pode desativar recursos individuais assim que iniciar a avaliação.No entanto, a avaliação continuará por toda a duração de 60 dias.

1. No painel de navegação do Tableau Cloud, selecione Configurações.
2. Em IA no Tableau > Experimentar a IA, selecione Iniciar avaliação gratuita.
3. Na parte superior da página Configurações, selecione Salvar.
    
    ![Configuração de site da IA no Tableau para experimentar a IA grátis.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Não há nenhuma configuração adicional necessária para a avaliação.A IA no Tableau é alimentada pela IA generativa do Einstein no Salesforce, mas você não precisa conectar seu site de Tableau ao Salesforce durante a avaliação.A avaliação se conecta automaticamente a uma organização Salesforce compartilhada.

### Limitar a avaliação a usuários específicos

Por padrão, o Tableau Agent no Tableau Pulse e no Tableau Prep está disponível para todos os usuários em seu site.Se você quiser que apenas um subconjunto dos usuários possa testar o Tableau Agent no Tableau Prep, é possível limitar o acesso a grupos de usuários específicos.

1. No painel de navegação do Tableau Cloud, selecione Configurações.
2. Em IA no Tableau > Configurações de IA por recurso, selecione o menu Ações (...) do recurso.
3. Selecione Acesso do usuário.
4. Selecione os grupos de usuários aos quais quer limitar o acesso e selecione Aplicar.
    
    ![Caixa de diálogo Selecionar grupo de usuários.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_site_setting_select_user_groups.png)
5. Na parte superior da página Configurações, selecione **Salvar**.