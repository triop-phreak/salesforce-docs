---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb8a3c445f977808bf28ef0a36cadde8d6ad7b3be0bfd956a0e433bc370c232c
title: Configurar SAML com Okta
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml_config_okta.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b361a7ffc53080426697725df33e1ede2058f988e7945ed0ac580a70e7b92b58
description: Configure Okta as a SAML identity provider for Tableau Cloud or TCM.
---
[Pular para o conteúdo principal](#main-content)

# Configurar SAML com Okta

Se você usa o Okta como o seu provedor de identidade (IdP) SAML, poderá usar as informações neste tópico para configurar a autenticação SAML para o seu site do Tableau Cloud ou Tableau Cloud Manager (TCM). Você também pode usar o tópico [Como configurar o SAML 2.0 para Tableau Cloud](https://saml-doc.okta.com/SAML_Docs/How-to-Configure-SAML-2.0-for-Tableau-Online.html) na documentação do Okta.

A integração SAML do Tableau Cloud com o Okta oferece suporte a SSO iniciado pelo provedor de serviços (SP), SSO iniciado pelo provedor de identidade (IdP) e logout único (SLO).

**Observações:** 

- Essas etapas refletem um aplicativo de terceiros e estão sujeitas a alteração sem o nosso conhecimento. Se as etapas descritas aqui não corresponderem às telas que você visualiza na sua conta do IdP, use as [Etapas de configuração do SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#SAML), em conjunto com a documentação do IdP.
- A partir de fevereiro de 2022, a autenticação multifator (MFA) por meio do seu provedor de identidade SSO (IdP) SAML é um requisito do Tableau.
- As etapas de configuração no IdP podem estar em uma ordem diferente daquela que você vê no Tableau.

## Etapa 1: Introdução

No Tableau Cloud, faça o seguinte:

1. Entre no site Tableau Cloud como um administrador de site e selecione Configurações > Autenticação.
2. Na guia Autenticação, clique no botão Nova configuração, selecione SAML no menu suspenso Autenticação e insira um nome para a configuração.
    
    ![Captura de tela das configurações de autenticação do site do Tableau Cloud – nova página de configuração](/tableau/current/pt-br/online/pt-br/Img/saml_config_site3.png)
    
    **Observação:** As configurações criadas antes de janeiro de 2025 (Tableau 2024.3) não podem ser renomeadas.

Como alternativa, no TCM, faça o seguinte:

1. Entre no TCM como um administrador de nuvem e selecione Configurações > Autenticação.
2. Selecione a caixa de seleção Habilitar um método de autenticação adicional e SAML no menu suspenso Autenticação.
3. Clique na seta suspensa Configuração (obrigatório).

No console do admnistrador do Okta, faça o seguinte: 

**Observação:** para o TCM, use o "aplicativo Tableau Cloud" no IdP para configurar a autenticação do TCM.

1. Abra uma nova guia ou janela do navegador e entre no console do administrador do Okta.
2. No painel esquerdo, selecione Aplicativos > Aplicativos e clique no botão Navegar no catálogo de aplicativos.
3. Procure e clique em "Tableau Cloud" e depois clique no botão Adicionar integração. Isso abre a guia Configurações gerais .
4. (Opcional) Se você tiver mais de um site do Tableau Cloud, edite o nome do site no campo Rótulo do aplicativo para ajudar a diferenciar as instâncias do aplicativo do Tableau Cloud.
5. Navegue até a guia Entrar, clique em Editar e faça o seguinte:
    
    1. Sob Detalhes de metadados, copie a URL de metadados.
    2. Cole a URL em um novo navegador e salve os resultados como um arquivo usando o padrão "metadata.xml".

## Etapa 2: configurar SAML em Tableau Cloud ou TCM

Conclua o procedimento a seguir depois de salvar o arquivo de metadados SAML do Okta, conforme descrito na seção acima.

**Para o Tableau Cloud**

1. De volta ao Tableau Cloud, na página Nova configuração, em 2\. Carregar metadados no Tableau, clique no botão Escolher um arquivo e navegue até o arquivo de metadados que você salvou no Okta. Isso preenche automaticamente os valores de ID da entidade IdP e URL do serviço SSO.
2. Mapeie os nomes dos atributos (asserções) em 3\. Atributos do mapa aos nomes de atributos correspondentes (asserções) na página Mapeamentos de perfil de usuário do Tableau Cloud do console do administrador do Okta.
3. Em 4\. Escolher padrão para exibições inseridas (opcional), selecione a experiência que você deseja habilitar quando os usuários acessam o conteúdo inserido. Para obter mais informações, consulte [Sobre habilitar a inserção do iFrame](#enable-iframe-embedding) na seção abaixo.
4. Clique no botão Salvar e continuar.

**Para TCM**

1. De volta ao TCM, em página Autenticação, em 2\. Carregar metadados no Tableau, clique no botão Escolher um arquivo e navegue até o arquivo de metadados que você salvou no Okta. Isso preenche automaticamente os valores de ID da entidade IdP e URL do serviço SSO.
2. Mapeie os nomes dos atributos (asserções) em 3\. Atributos do mapa aos nomes de atributos correspondentes (asserções) na página Mapeamentos de perfil de usuário do Tableau Cloud do console do administrador do Okta.
3. Clique no botão Salvar e continuar.

## Etapa 3. Configure o “aplicativo Tableau Cloud” no IdP

Para o Tableau Cloud, o procedimento nesta seção usará as informações de 5\. Obter metadados do Tableau Cloud, em Método 2: Copiar metadados e baixar certificado na página Nova configuração no Tableau Cloud. Para TCM, o procedimento nesta seção usará as informações de 4\. Obter metadados do Tableau Cloud, em Método 2: Copiar metadados e baixar certificado na página Autenticação no TCM.

**Observação:** para o TCM, use o "aplicativo Tableau Cloud" no IdP para configurar a autenticação do TCM.

1. No console do administrador do Okta, clique na guia Atribuições para adicionar seus usuários ou grupos.
2. Quando concluir, clique em Concluído.
3. Clique na guia Fazer logon e na seção Configurações, clique em Editar.
4. (Opcional) Se quiser ativar o logout único (SLO), faça o seguinte:
    
    1. Marque a caixa de seleção Habilitar logout único.
    2. Copie o valor "URL de logout único" do arquivo de metadados do Tableau Cloud. Por exemplo, <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://xxxx/public/sp/SLO/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"/>. Para obter mais informações, consulte [Configurar logout único usando SAML com Okta](https://kb.tableau.com/articles/howto/configure-single-logout-using-saml-with-okta?lang=pt-br) na base de dados de conhecimento do Tableau.
    3. Na caixa de texto Configurações avançadas de login, insira o valor que você copiou na etapa b.
    4. Ao lado de Certificado de Assinatura, clique no botão Navegar e navegue até o arquivo de certificado que você baixou na seção acima.
    5. Selecione o arquivo e clique no botão Carregar.
    6. Quando concluir, clique em Salvar.
5. Selecione Aplicativos > Aplicativos, clique no aplicativo Tableau Cloud, selecione a guia Fazer logon e faça o seguinte:
    
    1. Clique em Editar.
    2. Em Configurações avançadas de login, para a caixa de texto ID da entidade do Tableau Cloud no console do administrador do Okta, cole o valor da ID da entidade do Tableau Cloudno Tableau Cloud ou TCM.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/saml_okta_entityID.png)
    3. Para a caixa de texto URL do Tableau Cloud ACS no console do administrador do Okta, cole o valor da URL do Tableau Cloud ACS do Tableau Cloud ou TCM.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/saml_okta_ACS.png)
    
    **Observação:** as configurações do Tableau Cloud TCM e TCM e SAML aparecem em uma ordem diferente da página de configurações Okta. Para evitar problemas de autenticação SAML, certifique-se de que o ID da entidade do Tableau Cloud e a URL do ACS do Tableau Cloud sejam inseridos nos campos corretos no Okta.
6. Quando concluir, clique em Salvar.

## Etapa 4: teste as etapas de configuração do SAML

No Okta, faça o seguinte:

- Adicione um usuário de amostra ao Okta e atribua-o ao “aplicativo Tableau Cloud”.

No Tableau Cloud ou TCM, faça o seguinte:

1. Adicione esse usuário Okta ao Tableau Cloud para testar a configuração SAML.
    
    - Para adicionar usuários no Tableau Cloud, consulte o tópico [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm).
    - Para adicionar usuários no TCM, consulte o tópico [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).
2. Execute um destes procedimentos:
    
    - No Tableau Cloud, na página Nova configuração, em 7\. Configuração de teste, clique no botão Configuração de teste.
    - No TCM, na página Autenticação, em 6\. Configuração de teste, clique no botão Configuração de teste.

É altamente recomendável testar a configuração SAML para evitar cenários de bloqueio. Testar a configuração ajuda a garantir a configuração correta de SAML antes de alterar o tipo de autenticação de seus usuários para SAML. Para testar a configuração com êxito, certifique-se de que haja pelo menos um usuário com quem você possa fazer login e que já esteja provisionado no IdP e adicionado ao Tableau Cloud ou TCM com o tipo de autenticação SAML configurado.

**Observação:** se a conexão falhar, considere manter como está o atributo `NameID` no Tableau.

## Etapa 5: adicionar usuários ao site do Tableau Cloud ou TCM habilitado por SAML

Se você planeja usar o SCIM para provisionar usuários do Okta, não adicione-os manualmente ao Tableau Cloud. Para obter mais informações, consulte [Configurar o SCIM com Okta](https://help.tableau.com/current/online/pt-br/scim_config_okta.htm). Se você não estiver usando o SCIM, siga as etapas abaixo para adicionar usuários ao seu site. **Observação:** o provisionamento SCIM não está disponível para TCM.

O procedimento descrito nesta seção é executado na página Usuários do Tableau Cloud.

1. Depois de concluir as etapas acima, no painel esquerdo, navegue até a página Usuários.
2. Siga o procedimento descrito no:
    
    - tópico [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm) para Tableau Cloud
    - [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm)

## Sobre habilitar a inserção do iFrame

**Observação:** se aplica somente ao Tableau Cloud.

Quando você habilita o SAML no site, é necessário especificar como os usuários fazem o logon para acessar as exibições inseridas nas páginas da Web. Essas etapas configuram o Okta para permitir a autenticação usando um quadro em linha (iFrame) para visualização inserida. A inserção por quadro embutido (iFrame) pode oferecer uma experiência de usuário mais simples ao fazer o logon na visualização de exibições inseridas. Por exemplo, se usuário já está autenticado com seu provedor de identidade e a inserção iFrame está habilitada, o usuário autenticará facilmente com o Tableau Cloud ao navegar por páginas que contêm visualizações inseridas.

**Cuidado:** os iFrames podem ser vulneráveis a ataques de roubo de cliques. _Roubo de clique_ é um tipo de ataque contra as páginas da Web, nos quais o invasor tenta fazer com que os usuários cliquem ou entrem em um conteúdo, ao exibirem a página de ataque em uma camada transparente sobre uma página não relacionada. No contexto do Tableau Cloud, um invasor pode tentar usar um ataque de roubo de clique para capturar as credenciais do usuário ou fazer com que o usuário altere as configurações. Para obter mais informações sobre os ataques de roubo de clique, consulte [Clickjacking](https://www.owasp.org/index.php/Clickjacking) no site Open Web Application Security Project.

1. Entre no console do administrador do Okta.
2. No painel esquerdo, selecione Personalizações > Outro e navegue até a seção Inserção do IFrame.
3. Clique em Editar, marque a caixa de seleção Permitir inserção de iFrame e clique em Salvar.