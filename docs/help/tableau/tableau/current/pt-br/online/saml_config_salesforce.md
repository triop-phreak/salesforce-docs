---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00499e32959bd42fd0ca463d1e3fc19c057a03306f36d5cab78ac58d0b0704a5
title: Configurar SAML com Salesforce
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d49fd4c737221a3cee5c8c8f2eaf474c21e4606c559b2d17891c757fb52e9152
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Pular para o conteúdo principal](#main-content)

# Configurar SAML com Salesforce

Se você tiver configurado a identidade do Salesforce para ser o seu provedor de identidade (IdP) SAML, use as informações neste tópico juntamente à sua documentação do Salesforce para adicionar o Tableau Cloud ou o Tableau Cloud Manager (TCM) aos seus aplicativos de logon único.

**Observações:** 

- Essas etapas refletem o aplicativo o Salesforce e podem mudar sem o nosso conhecimento. Se as etapas descritas aqui não corresponderem às telas que você visualiza no Salesforce, use as [Etapas de configuração do SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#SAML), em conjunto com a documentação do Salesforce
- A partir de fevereiro de 2022, a autenticação multifator (MFA) com Salesfoce é um requisito do Tableau Cloud e do Salesforce.
- As etapas de configuração no IdP podem estar em uma ordem diferente daquela que você vê no Tableau Cloud ou TCM.

## Etapa 1: configurar SAML em Tableau Cloud ou TCM

Para configurar o aplicativo Salesforce, será necessário usar as informações de configuração de SAML do Tableau Cloud ou TCM.

1. Entre no site Tableau Cloud como um administrador de site e selecione Configurações > Autenticação.
2. Na guia Autenticação, clique no botão Nova configuração, selecione SAML no menu suspenso Autenticação e insira um nome para a configuração.
    
    ![Captura de tela das configurações de autenticação do site do Tableau Cloud – nova página de configuração](/tableau/current/pt-br/online/pt-br/Img/saml_config_site3.png)
    
    **Observação:** As configurações criadas antes de janeiro de 2025 (Tableau 2024.3) não podem ser renomeadas.

Como alternativa, no TCM, faça o seguinte:

1. Entre no TCM como um administrador de nuvem e selecione Configurações > Autenticação.
2. Selecione a caixa de seleção Habilitar um método de autenticação adicional e SAML no menu suspenso Autenticação.
3. Clique na seta suspensa Configuração (obrigatório).

## Etapa 2: configurar o aplicativo “Tableau Cloud” no IdP

Para integrar um provedor de serviços à sua organização Salesforce, use um aplicativo cliente externo que implemente o SAML 2.0. Para obter mais informações, consulte [Definir as configurações e políticas do SAML 2.0 do aplicativo cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) na Ajuda do Salesforce.

Como alternativa, você poderá seguir as etapas descritas em [Configurar SSO do Salesforce para o Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (obsoleto) se os aplicativos conectados ao Salesforce ainda estiverem disponíveis para você.

## Etapa 3: adicionar usuários ao site do site do Tableau Cloud ou TCM habilitado por SAML

1. Após concluir as etapas de configuração do Salesforce, retorne ao site do Tableau Cloud ou TCM.
2. Conclua a configuração do SAML adicionando os usuários atribuídos na página Atribuição de perfil de aplicativo do Salesforce para Tableau Cloud ou TCM selecionando os usuários do Tableau Cloud ou TCM atuais ou adicione novos usuários que você deseja aprovar para SAML.
    
    Quando você adiciona ou importa usuários, também pode especificar o tipo de autenticação deles. Na página Usuários, você pode alterar o tipo de autenticação dos usuários sempre após adicioná-los. Para obter mais informações, consulte uma das alternativas a seguir:
    
    - [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm) ou [Importar usuários](https://help.tableau.com/current/online/pt-br/users_import.htm) tópico para Tableau Cloud
    - [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm)