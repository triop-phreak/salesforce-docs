---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9853654448a170709215615bc92d77c04dfd041975d0501dd8d07cfa96078b14
title: Configurar SAML com OneLogin
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6618b1fc3eedf13a20d9239c3a99161f3b43f71df74f4f2284dc6922d9f193e9
description: Configure OneLogin as a SAML identity provider for Tableau Cloud or TCM.
---
[Pular para o conteúdo principal](#main-content)

# Configurar SAML com OneLogin

Se você usa o OneLogin como o seu provedor de identidade (IdP) SAML, poderá usar as informações neste tópico para configurar a autenticação SAML para o seu site do Tableau Cloud ou Tableau Cloud Manager (TCM).

Essas etapas pressupõem que você tenha permissões para modificar o portal OneLogin da sua organização e que consiga ler o XML e colar os valores nos atributos.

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

No OneLogin, faça o seguinte:

1. Abra uma nova guia ou janela do navegador, entre no seu portal de administrador do OneLogin e faça o seguinte.
2. Na página Aplicativos, selecione Adicionar aplicativos. Pesquise pelo Tableau e, nos resultados, selecione Tableau Cloud SSO. Nesta área você pode configurar a conexão do SAML.
    
    **Observação:** a opção Tableau Cloud SSO para OneLogin não funciona com o Tableau Server.
3. Na página **Informações**, configure as preferências do portal. Se você tiver mais de um site do Tableau Cloud, inclua o nome do site no campo Exibir nome, para ajudar os usuários a saber qual site selecionar.
4. Na página SSO, selecione e copie a URL mostrada no campo SLO Endpoint (HTTP).
    
    **Observação:** Embora o rótulo indique o HTTP, a URL fornecida é um endereço **https**, porque o endpoint do SLO (logout único) usa a criptografia SSL/TLS.
5. Na mesma página, selecione Mais ações > Metadados de SAML e salve o arquivo de metadados OneLogin no computador.

## Etapa 2: configurar SAML em Tableau Cloud ou TCM

Conclua as etapas a seguir depois de baixar o arquivo de metadados SAML do OneLogin, conforme descrito na seção acima.

**Para o Tableau Cloud**

1. De volta ao Tableau Cloud, na página Nova configuração, em 2\. Carregar metadados no Tableau, clique no botão Escolher um arquivo e navegue até o arquivo de metadados SAML que você baixou no OneLogin.
    
    **Importante:** se você encontrar problemas ao enviar o arquivo de metadados OneLogin, considere o uso de um certificado não padrão com OneLogin. Para criar um novo certificado, no portal de administração Onelogin, selecione Segurança > Certificados. Se você criar um novo certificado, verifique se o aplicativo Tableau Cloud no OneLogin usa esse novo certificado.
2. Continue para 3\. Atributos de Mapa e defina os valores da seguinte forma:
    
    1. Para Nome de usuário, digite E-mail. Este é o endereço de e-mail que os usuários usam para fazer login no Tableau Cloud.
    2. Para Endereço de e-mail, insira o valor do atributo opcional de acordo com a documentação do IdP. Este atributo é o endereço de e-mail onde o usuário deve receber notificações caso seja diferente do nome de usuário. O atributo de endereço de e-mail é usado apenas para fins de notificação e não para login.
    3. Para Nome de exibição, selecione o botão de opção Nome e sobrenome.
        
        1. Em Primeiro nome, digite FirstName.
        2. Em Sobrenome, digite LastName.
    
    ![Captura de tela da página de configuração do SAML -- etapa 3. Atributos do mapa](/tableau/current/pt-br/online/pt-br/Img/saml_config_site_match_assertions.png)
3. Em 4\. Escolher padrão para exibições inseridas (opcional), selecione a experiência que você deseja habilitar quando os usuários acessam o conteúdo inserido. Para obter mais informações, consulte [Sobre habilitar a inserção do iFrame](#enable-iframe-embedding) na seção abaixo.
4. Clique no botão Salvar e continuar.

**Para TCM**

1. De volta ao TCM, em página Autenticação, em 2\. Carregar metadados no Tableau, clique no botão Escolher um arquivo e navegue até o arquivo de metadados SAML que você baixou no OneLogin.
    
    **Importante:** se você encontrar problemas ao enviar o arquivo de metadados OneLogin, considere o uso de um certificado não padrão com OneLogin. Para criar um novo certificado, no portal de administração Onelogin, selecione Segurança > Certificados. Se você criar um novo certificado, verifique se o aplicativo TCM no OneLogin usa esse novo certificado.
2. Continue para 3\. Atributos de Mapa e defina os valores da seguinte forma:
    
    1. Para Nome de usuário, digite E-mail. Este é o endereço de e-mail que os usuários usam para fazer login no TCM.  
        
        **Observação:** o campo Endereço de e-mail mostrado acima não aparecerá para TCM.
    2. Para Endereço de e-mail, insira o valor do atributo opcional de acordo com a documentação do IdP. Este atributo é o endereço de e-mail onde o usuário deve receber notificações caso seja diferente do nome de usuário. O atributo de endereço de e-mail é usado apenas para fins de notificação e não para login.
    3. Para Nome de exibição, selecione o botão de opção Nome e sobrenome.
        
        1. Em Primeiro nome, digite FirstName.
        2. Em Sobrenome, digite LastName.
    
    ![Captura de tela da página de configuração do SAML -- etapa 3. Atributos do mapa](/tableau/current/pt-br/online/pt-br/Img/saml_config_site_match_assertions.png)
3. Clique no botão Salvar e continuar.

## Etapa 3. Configure o “aplicativo Tableau Cloud” no IdP

Para o Tableau Cloud, o procedimento nesta seção usará as informações de 5\. Obter metadados do Tableau Cloud, em Método 2: Copiar metadados e baixar certificado na página Nova configuração no Tableau Cloud.

Para TCM, o procedimento nesta seção usará as informações de 4\. Obter metadados do Tableau Cloud, em Método 2: Copiar metadados e baixar certificado na página Autenticação no TCM.

1. De volta ao portal OneLogin, no aplicativo Tabelau Cloud ou TCM, na página **Configuração**, faça o seguinte:
    
    1. Para URL do consumidor no portal OneLogin, cole o valor da URL ASC do Tableau Cloud do Tableau Cloud ou TCM.
    2. Para Público no portal OneLogin, cole o valor da ID da entidade do Tableau Cloud do Tableau Cloud ou TCM.
    
    ![Captura de tela da página Nova configuração do Tableau Cloud SAML -- etapa 5. Exportar metadados do Tableau Cloud](/tableau/current/pt-br/online/pt-br/Img/saml_config_onelogin2.png)
2. Navegue até a página SSO, selecione SHA-256 para o Algoritmo de assinatura SAML.
3. Navegue até a página Parâmetros e certifique-se de que os valores sejam exibidos da seguinte maneira:
    
    | Campo Tableau Cloud ou TCM | Valor |
    | --- | --- |
    | Username | E-mail |
    | Sobrenome | Primeiro nome |
    | Nome | Nome |

## Etapa 4: teste as etapas de configuração do SAML

No OneLogin, faça o seguinte:

- Adicione um usuário de amostra ao OneLogin e atribua-o ao “aplicativo Tableau Cloud”.

No Tableau Cloud ou TCM, faça o seguinte:

1. Adicione esse usuário OneLogin ao Tableau para testar a configuração SAML.
    
    - Para adicionar usuários no Tableau Cloud, consulte o tópico [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm).
    - Para adicionar usuários no TCM, consulte o tópico [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).
2. Execute _um_ destes procedimentos:
    
    - No Tableau Cloud, na página Nova configuração, em 7\. Configuração de teste, clique no botão Configuração de teste.
    - No TCM, na página Autenticação, em 6\. Configuração de teste, clique no botão Configuração de teste.

É altamente recomendável testar a configuração SAML para evitar cenários de bloqueio. Testar a configuração ajuda a garantir a configuração correta de SAML antes de alterar o tipo de autenticação de seus usuários para SAML. Para testar a configuração com êxito, certifique-se de que haja pelo menos um usuário com quem você possa fazer login e que já esteja provisionado no IdP e adicionado ao Tableau Cloud ou TCM com o tipo de autenticação SAML configurado.

## Etapa 5: adicionar usuários ao site do Tableau Cloud ou TCM habilitado por SAML

Usar etapas abaixo para adicionar usuários ao seu site. O procedimento descrito nesta seção são executadas na página Usuários do Tableau Cloud ou do TCM.

1. Depois de concluir as etapas acima, no painel esquerdo, navegue até a página Usuários.
2. Siga o procedimento descrito no:
    
    - tópico [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm) para Tableau Cloud
    - [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm)

## Sobre habilitar a inserção do iFrame

**Observação:** se aplica somente ao Tableau Cloud.

Quando você habilita o SAML no site, é necessário especificar como os usuários fazem o logon para acessar as exibições inseridas nas páginas da Web. Essas etapas configuram o Okta para permitir a autenticação usando um quadro em linha (iFrame) para visualização inserida. A inserção por quadro embutido (iFrame) pode oferecer uma experiência de usuário mais simples ao fazer o logon na visualização de exibições inseridas. Por exemplo, se um usuário já está autenticado com seu provedor de identidade e a inserção iFrame está habilitada, o usuário autenticará facilmente com o Tableau Cloud ao navegar por páginas que contêm visualizações inseridas.

**Cuidado:** os quadros embutidos (iFrames) podem ser vulneráveis a ataques de roubo de cliques. _Roubo de clique_ é um tipo de ataque contra as páginas da Web, nos quais o invasor tenta fazer com que os usuários cliquem ou entrem em um conteúdo, ao exibirem a página de ataque em uma camada transparente sobre uma página não relacionada. No contexto do Tableau Cloud, um invasor pode tentar usar um ataque de roubo de clique para capturar as credenciais do usuário ou fazer com que o usuário altere as configurações. Para obter mais informações sobre os ataques de roubo de clique, consulte [Clickjacking](https://www.owasp.org/index.php/Clickjacking) no site Open Web Application Security Project.

1. Abra uma nova guia ou janela do navegador e entre no seu portal de administrador do OneLogin.
2. No menu Configurações, clique em Configurações da conta.
3. Na página Básico, em **Proteção de quadros**, marque a caixa de seleção Desativar proteção de quadros (opções de quadros cruzadas).