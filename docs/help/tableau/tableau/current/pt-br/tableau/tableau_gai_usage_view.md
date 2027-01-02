---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72b4f438df23a6e2a1942ba3ff60bf2ec5a670ea6863ff987011dddc67c7ae93
title: Visualizar consumo de crédito
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dfd149cd0584845b173cc50e5d56358e7575803fa430cf576be6241d0d9765c
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Visualizar consumo de crédito

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Observação**: a partir de outubro de 2025, a IA no Tableau não consome mais créditos de solicitação do Einstein para uso de IA. Outros serviços, como Data 360, ainda podem consumir outros tipos de créditos. Para obter mais informações, consulte [Perguntas frequentes sobre solicitação do Einstein e atualizações de cartões de taxa de crédito Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1).

Se você usar recursos de IA generativa no Tableau, ele poderá consumir créditos do Data 360 se você estiver usando o recurso de coleta e armazenamento de dados do Einstein (também conhecido como trilha de auditoria). Para obter mais informações sobre este recurso, consulte[Dados de auditoria e feedback da AI generativa](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) na ajuda do Salesforce.

Para ajudar você a controlar seu uso, você pode usar as seguintes opções:

**No Salesforce Data 360**:

- Use a Carteira Digital para visualizar o número total de créditos do Data 360 e quantas solicitações restam.
    
    **Observação**: você pode ver um saldo para as solicitações do Einstein em sua Carteira Digital. No entanto, as solicitações do Einstein não serão mais consumidas pelos recursos de IA no Tableau a partir de 6 de outubro de 2025.
- Visualize painéis pré-criados para ver o número de usuários, o número de solicitações, o uso semanal de tokens e o feedback do usuário por área de recurso.

**No Tableau**:

- Conecte-se ao Data 360 e crie visualizações usando os dados das tabelas da Carteira Digital. Para obter mais informações sobre como se conectar às tabelas de dados da Carteira Digital no Tableau, consulte [Consultar dados de carteira digital no Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) na ajuda do Salesforce.

## Visualizar o consumo de crédito com a Carteira Digital

A Carteira Digital é uma ferramenta gratuita de gerenciamento de contas oferecida no Data 360 para sua organização do Salesforce. Ele fornece dados e ferramentas quase em tempo real para ajudar você a gerenciar o uso do consumo. Na página inicial da Carteira Digital, você pode ver um resumo do número de créditos consumidos e quantos ainda faltam. Você também pode analisar os detalhes para ver uma análise do uso por tipo, dia e hora. Para obter informações mais sobre a IA generativa da Carteira , consulte [Sobre a IA generativa da Carteira](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) na ajuda do Salesforce.

![A página de resumo da carteira digital no Salesforce Data Cloud.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_digital_wallet_summary.png)

### Permissões

Para acessar a Carteira Digital na sua organização Salesforce, você deve ter a atribuição de permissão de Visualizar consumo. Se o seu perfil de usuário for Administrador do sistema, essa permissão será habilitada por padrão e você poderá acessar os Cartões de consumo da carteira digital para visualizar seu uso de consumo de crédito.

Como administrador do sistema, você pode adicionar a permissão Visualizar consumo para um conjunto de permissões personalizado. Então esse conjunto de permissões pode ser aplicado a vários perfis e usuários individuais. Para obter mais informações sobre permissões personalizadas, consulte [Permissões personalizadas](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) na ajuda do Salesforce.

Você também pode adicionar a permissão Visualizar consumo para um Perfil do usuário com o objetivo de dar acesso a todos os usuários com esse tipo de perfil. Para obter mais informações sobre as permissões da Carteira digital, consulte [Permissões de carteira digital](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) na ajuda do Salesforce.

Para habilitar essa permissão para um perfil de usuário, faça o seguinte:

1. No Salesforce Org, no canto superior direito, selecione o ícone Configuração ![Ícone de engrenagem de configuração do Salesforce](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_setup_icon_19x20.png).
2. Selecione Configuração no menu suspenso.
    
    ![A opção de menu de configuração do Salesforce.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_data_cloud_setup3.png)
3. Na caixa Localização rápida, digite Usuários, então selecione **Perfis** nos resultados.
    
    ![Menu Configurar usuários do Salesforce mostrando a opção Perfis.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Na página Perfis, selecione o Nome do perfil do tipo de usuário que deve ter as permissões Visualizar consumo. Clique no Nome do perfil para abrir e editar as permissões para todos os usuários com esse perfil.
    
    ![Página de perfis de usuários do Salesforce.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_setup_profiles.png)
5. Na página Perfis do usuário, role para baixo até a seção Sistema, então selecione Permissões do sistema.
    
    ![Página de configurações de perfis de usuário do Salesforce.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_setup_sys_permissions.png)
6. Na página Permissões do sistema, clique em Editar.
    
    ![Opção Editar permissões do sistema Salesforce.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Role para baixo até a permissão Visualizar consumo e selecione a caixa de seleção Habilitada. Em seguida, clique em Salvar.
    
    ![Página de perfis de usuários do Salesforce mostrando a permissão do sistema “Exibir consumo” habilitada.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_set_user_permission_dw.png)

### Ver Carteira digital

Você pode navegar para a Carteira digital em sua Salesforce Org via Cartões de consumo no Iniciador de aplicativos. Para obter mais informações sobre como acessar a Carteira Digital, consulte [Acessar a Carteira Digital](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) na ajuda do Salesforce.

1. Em Salesforce Org, no canto superior direito, clique no Iniciador de aplicativos.
2. Digite Cartões de consumo na caixa de pesquisa e selecione-o nos resultados.
    
    ![Iniciador de aplicativos do Salesforce mostrando Cartões de consumo na caixa de pesquisa.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_view_dw.png)

## Monitorar o uso de consumo com painéis pré-criados

Use o painel Auditoria e feedback de IA generativa do Einstein para monitorar o uso dos recursos de IA generativa do Tableau. Você pode visualizar e analisar contagens de solicitações semanais, engajamento do usuário, feedback do usuário e consumo de tokens.

Para acessar e usar este painel, você deve primeiro ativar Coleta e armazenamento de dados de IA generativa de Einstein no Salesforce Org. Para obter mais informações sobre como ativar a coleta e o armazenamento de dados de IA generativa do Einstein no Salesforce Org, consulte [Configure o Salesforce Org](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#configure-your-salesforce-org) e [Ativar a coleta e o armazenamento de dados de IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) na ajuda do Salesforce.

**Observação**: se você não vir nenhum resultado no seu painel, verifique a configuração do site IA no Tableau e certifique-se de ter entrado no Salesforce Org e ativado a IA no Tableau para criação na Web do Tableau Cloud, Tableau Prep ou Tableau Catalog. Ver [Configurar IA no Tableau](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#configure-tableau-ai). Os resultados devem aparecer dentro de 24 horas.

![Painel de auditoria e feedback de IA generativa do Einstein.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Para ver o painel de auditoria e feedback no Data 360, faça o seguinte:

1. Na sua organização Salesforce, clique em Iniciador de aplicativos, e no campo de pesquisa, digite Nuvem de dados.
    
    ![O menu do Iniciador de aplicativos no Salesforce mostrando a lista de aplicativos.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_data_cloud.png)
2. No Data 360, no canto superior direito, selecione o menu suspenso e selecione Painéis na lista.
    
    ![Menu Mais do Salesforce Data Cloud.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_data_cloud_more_menu.png)
3. Em Painéis, no painel esquerdo, em PASTAS, clique em Todas as pastas.
    
    - Na caixa de pesquisa, digite Einstein.
    - Clique em Auditoria e feedback de IA generativa do Einstein
        
        ![Pasta Todos os painéis do Salesforce Org mostrando pastas de painéis de IA generativa do Einstein.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_dashboards_all_folders.png)
4. Na pasta Auditoria e feedback de IA generativa do Einstein, clique Dados de auditoria e feedback de IA generativa do Einstein
    
    ![Link do painel de auditoria e feedback de IA generativa do Einstein.](/tableau/current/pt-br/tableau/pt-br/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

O painel será aberto e será adicionado à lista Recente.