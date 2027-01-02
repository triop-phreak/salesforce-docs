---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26748851166e2a477c91f2c8bd980122e7ae4382180ee9f247c91a0e1eb14cbb
title: "Etapa 1: ativar sua organização do Salesforce"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b27bee505344ecced4219f1f1ea29d4b5814694cc001dd86993ff92c8f475991
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 1: ativar sua organização do Salesforce

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Administrador do Salesforce

**Sobre esta etapa:** o Tableau Next e Data Cloud exigem uma organização do Salesforce como base. Uma organização (org) é uma implantação do Salesforce que tem um conjunto definido de usuários licenciados. Sua organização inclui todos os seus dados e aplicativos. Todos os usuários do Tableau Next previstos devem existir nesta organização do Salesforce.

## Ativar sua organização do Salesforce

**Por quê:** uma organização do Salesforce é o espaço virtual exclusivo de uma empresa na plataforma de nuvem do Salesforce que contém dados, aplicativos e personalizações do Salesforce. É o hub centralizado e seguro para as operações de negócios de uma empresa no Salesforce, incluindo Tableau Next, Data Cloud e Agentforce.

Como fazer

Após a conclusão da compra, o Salesforce enviará um e-mail com um convite para ativar sua nova organização do Salesforce, caso você ainda não tenha uma. Sua ativação provisiona sua organização do Salesforce e finaliza a criação de um usuário da organização do Salesforce.

Faça logon em sua organização pelo link fornecido em seu e-mail de informações de logon.

**Saiba mais**: [Ativar sua organização do Salesforce](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Verificar se o Data Cloud é provisionado

**Por quê:** o Data Cloud é um pré-requisito para o Tableau Next. O Data Cloud é provisionado automaticamente assim que uma licença do Data Cloud é adicionada à sua organização do Salesforce, exceto em organizações de desenvolvedores. A Semântica do Tableau está disponível para clientes do Data Cloud, e seus recursos estão disponíveis no Data Cloud e no Tableau Next.

Como fazer

1. Na parte superior de qualquer página do Salesforce, selecione o ícone de engrenagem ![Um ícone de engrenagem](/tableau/current/pt-br/tableau-next/pt-br/Img/sf_setup_gear.png) e selecione Configurar.
2. Insira Data Cloud na caixa Busca rápida e encontre Configuração do Data Cloud.
3. Se essa opção aparecer, você terá o Data Cloud e a Semântica do Tableau.

**Observação:** as organizações de desenvolvedores precisam habilitar manualmente o Data Cloud selecionando Introdução na configuração do Data Cloud. Para obter mais informações, consulte [Ativar o Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

## Adicionar usuários à sua organização do Salesforce

**Por quê:** se você precisar adicionar mais usuários além de você ao Tableau Next, será necessário adicioná-los à sua organização do Salesforce. Os usuários já devem existir no Salesforce para que você possa conceder a eles acesso ao Data Cloud e ao Tableau Next. Esta etapa adiciona apenas usuários à sua organização; conjuntos de permissões para Tableau Next e Data Cloud são abordados na Etapa 3.

Como fazer

Adicionar usuários à sua organização do Salesforce:

1. Na caixa Busca rápida em Configuração, digite e selecione Usuários.
2. Selecione Novo usuário para adicionar um único usuário ou selecione Adicionar vários usuários.
3. Selecione uma licença de usuário e um perfil para associar aos usuários que você está criando. Os usuários do Tableau Next precisam pelo menos da licença de usuário de identidade, mas outra licença pode ser usada, se aplicável.
    
    ![A página Configuração para criar um novo usuário no Salesforce. Tem vários campos e o campo “Licença de usuário” é destacado.](/tableau/current/pt-br/tableau-next/pt-br/Img/tabnext_setup_lic.png)
4. Selecione Gerar senhas e notifique os usuários por e-mail para enviar um nome de logon e uma senha temporária para cada usuário.
5. Salve seu trabalho.

Para obter mais informações sobre como adicionar usuários do Salesforce, consulte [Diretrizes para adicionar usuários](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Adicionar um único usuário](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) e [Adicionar vários usuários](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5).

## Atribuir permissões de arquiteto do Data Cloud e de administrador do Tableau Next a um usuário

**Por quê:** o arquiteto do Data Cloud pode habilitar e configurar o Data Cloud. O arquiteto pode ser o mesmo usuário que o administrador do Salesforce ou um usuário diferente. Se você for o administrador do Salesforce (com um perfil de administrador do sistema), não precisará de um conjunto de permissões padrão do Data Cloud para acessar a configuração do Data Cloud. O administrador do Tableau Next pode habilitar e configurar o Tableau Next. O administrador do Tableau Next pode ser o mesmo usuário que o arquiteto do Data Cloud (recomendado), o administrador do Salesforce ou um usuário diferente.

Como fazer

1. Atribua permissões de arquiteto do Data Cloud e de administrador do Tableau Next ao usuário ou aos usuários que vão configurar o Data Cloud e o Tableau Next e atribuir permissões aos usuários.
2. Em Configuração, na caixa Busca rápida, digite e selecione Usuários.

![O painel Configuração com a opção “Usuários” destacada.](/tableau/current/pt-br/tableau-next/pt-br/Img/tabnext_setup_users.png)

4. Adicione novos usuários ou edite um usuário existente.
5. Selecione um usuário e clique em Atribuições do conjunto de permissões.
6. Clique em Editar atribuições.  
    ![A guia Atribuições do conjunto de permissões com o botão Editar atribuições destacado.](/tableau/current/pt-br/tableau-next/pt-br/Img/tabnext_setup_editassign.png)
7. Selecione o conjunto de permissões do Arquiteto do Data Cloud e clique em Adicionar.
8. Selecione o conjunto de permissões do Administrador do Tableau Next e clique em Adicionar.  
    ![Uma janela com duas listas: o lado esquerdo tem conjuntos de permissões disponíveis e o lado direito tem conjuntos de permissões habilitados. O lado direito é destacado e contém os conjuntos de permissões para o arquiteto do Data Cloud e o administrador do Tableau Next.](/tableau/current/pt-br/tableau-next/pt-br/Img/tabnext_setup_permset.png)
9. Salve as alterações.

Para obter mais informações sobre os conjuntos de permissões disponíveis para o Tableau Next, consulte [Conjuntos de permissões e licenças do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) e [Atribuir a um usuário um conjunto de permissões do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Para obter mais informações sobre permissões do arquiteto do Data Cloud, consulte [Conjuntos de permissões padrão do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

## Concluído!

Parabéns! Agora você tem uma organização do Salesforce funcionando com o Data Cloud e a Semântica do Tableau e um administrador para o Tableau Next! Continue para a próxima etapa para configurar o Data Cloud e ativar o Tableau Next.

_Continue com a_ [Etapa 2: configurar o Data Cloud e habilitar o Tableau Next](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_configure_data_cloud.htm)

## Recursos

- [O que acontece quando você compra o Salesforce?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Visão geral de licenças](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Exibir e gerenciar usuários](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Conjuntos de permissões padrão do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Diretrizes para adicionar usuários](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Adicionar um único usuário](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) e [Adicionar vários usuários](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Ative a nuvem de dados](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Ativar sua organização do Salesforce](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)