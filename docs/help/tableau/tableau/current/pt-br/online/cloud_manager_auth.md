---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0ed25db36c3c970b7da52f365cffe09d01e69efe3f3abe5dc19d3edeb68c128
title: Autenticação do Tableau Cloud Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ab947377a9d6dbe497f991a5a4fdf209102687e5873f03c73c19b98895ecf74
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Pular para o conteúdo principal](#main-content)

# Autenticação do Tableau Cloud Manager

A autenticação refere-se às opções de como os administradores de nuvem do TCM podem fazer login no Tableau Cloud Manager (TCM) e como eles o acessam após fazer login pela primeira vez. A autenticação verifica a identidade de um usuário.

O TCM é compatível com vários tipos de Configurações, que você pode configurar na página **Configurações**. As etapas de configuração discutidas neste tópico são limitadas ao TCM, com os admins do site configurando a autenticação do site separadamente.

## Tipos de autenticação compatíveis

O Tableau Cloud Manager (TCM) oferece suporte aos seguintes tipos de autenticação:

- **SSO:** se você habilitar a autenticação externa no TCM selecionar quais usuários deseja conectar usando credenciais externas e quais usar credenciais do Tableau. É possível permitir o Tableau com ID e um provedor externo em um TCM, mas cada usuário deve ser configurado para usar um ou outro tipo. Você pode configurar opções de autenticação de usuário na página Usuários. Para obter mais informações, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).
    
    - **Google:** se a sua empresa usa os aplicativos do Google, você pode habilitar o TCM para usar as contas do Google para logon único (SSO) com MFA usando OpenID Connect (OIDC). Quando você habilita a autenticação do Google, os usuários são direcionados à página de logon do Google para inserir as suas credenciais, que são armazenadas pelo Google.
    - **Conexão OpenID (OIDC):**você pode habilitar o SSO por meio do OIDC genérico. Para fazer isso, use um provedor de identidade (IdP) de terceiros com MFA e configure o site para estabelecer uma relação de confiança com o IdP. Quando você ativa o OIDC, os usuários são direcionados para a página de logon do IdP, onde inserem suas credenciais de SSO, já armazenadas no IdP. **Observação:** a habilitação da autenticação OIDC para TCM requer uma configuração separada e integração de aplicativo do Tableau Cloud.
    - **Salesforce:** se a sua empresa usa o Salesforce, você pode habilitar o TCM para usar contas do Salesforce para logon único (SSO) com MFA usando OpenID Connect (OIDC). Quando você habilita a autenticação do Salesforce, os usuários são direcionados à página de logon do Salesforce para inserir as suas credenciais, que são armazenadas e gerenciadas em Salesforce.
    - **Linguagem de marcação de asserção de segurança (SAML):** Por fim, outra maneira de usar o SSO é por meio do SAML. Para fazer isso, use um provedor de identidade (IdP) de terceiros com MFA e configure o site para estabelecer uma relação de confiança com o IdP. Quando você ativa o SAML, os usuários são direcionados para a página de logon do IdP, onde inserem suas credenciais de SSO, já armazenadas no IdP. **Observação:** a habilitação da autenticação SAML para TCM requer uma configuração separada e integração de aplicativo do Tableau Cloud.
- **Tableau com MFA:** este é o tipo de autenticação integrado e padrão. Ela exige que os usuários forneçam seu ID do Tableau (nome de usuário e senha armazenados no TCM) e um método de verificação de MFA, como um aplicativo autenticador ou chave de segurança, para confirmar a identidade de um usuário. Para obter mais informações sobre o métodos MFA compatíveis, consulte [Autenticação multifatorial e Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Importante:** além dos requisitos de autenticação descritas acima, recomendamos que você dedique uma conta de administrador de nuvem que esteja configurada para a autenticação do **Tableau com MFA**. Se você encontrar um problema, uma conta do **Tableau com MFA** dedicada ajuda a garantir que você terá acesso ao TCM.

## Requisitos de autenticação

Independentemente do tipo de autenticação configurado, a autenticação multifator (MFA) é o método de autenticação padrão e obrigatório ao acessar o TCM. A MFA garante que os usuários forneçam um método de verificação adicional além de suas credenciais primárias, melhorando significativamente a segurança de login e protegendo os dados da sua organização.

### Implementação da MFA

A autenticação multifator (MFA) é um processo de logon em várias etapas que exige que os usuários forneçam mais do que apenas uma senha para acessar suas contas. Ela pode ser implementada de uma das duas formas:

- **Logon único (SSO) e MFA (método recomendado):** para atender ao requisito de MFA, habilite-a com seu provedor de identidade (IdP) Google, OIDC, Salesforce ou SAML.
- **Tableau com MFA (método alternativo):** se você não trabalhar diretamente com um IdP de SSO, poderá habilitar uma combinação de 1) Tableau com credenciais de MFA, que são armazenadas com o Tableau Cloud, e 2) um método de verificação adicional antes que os administradores de nuvem acessem o TCM. Também recomendamos que os usuários configurem códigos de recuperação como método de verificação de backup apenas para casos de emergência. Para obter mais informações, consulte [Autenticação multifatorial e Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_security_mfa.htm).

### Etapa 1: configurar a autenticação do Tableau Cloud Manager

Para configurar a autenticação no Tableau Cloud Manager (TCM), siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Navegue até a página Configurações.
3. Em Tipos de autenticação, selecione Habilite um método de autenticação adicional.
4. No menu suspenso, selecione seu tipo de autenticação preferido.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tcm_auth_type.png)
5. Clique em Salvar alterações.

### Etapa 2: atribuir autenticação aos administradores de nuvem

Depois de configurar a autenticação TCM, você pode atribuir o método de autenticação aos administradores de nuvem na página Usuários. Para obter mais informações sobre como alterar outros detalhes do usuário, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).

Para atribuir autenticação, siga essas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Navegue até a página Usuários e selecione os usuários a serem modificados.
    
    **Observação:** você pode selecionar até 50 usuários por vez. Para modificar mais de 50 usuários, importe um arquivo CSV contendo as alterações desejadas. Para obter mais informações sobre como modificar usuários em massa, consulte [Importar usuários em massa](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm#bulk-import-users).
3. Selecione Ações > Associação ao site.
4. Selecione um método de autenticação no menu suspenso Autenticação para Tableau Cloud Manager.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tcm_auth_admin.png)
    
    **Observação:** se um tipo de autenticação diferente de Tableau com MFA tiver sido configurado para autenticação TCM, TCM usará como padrão o tipo de autenticação não padrão ao adicionar um novo administrador Tableau Cloud. Isso pode ser alterado a qualquer momento no menu suspenso Autenticação para Tableau Cloud Manager na caixa de diálogo Associação ao site mostrada acima.
5. Clique em Salvar.

## Gerenciar o Tableau com MFA

Como administrador de nuvem do TCM, você pode gerenciar seu Tableau com métodos de verificação de MFA no TCM e redefinir o Tableau com métodos de verificação de MFA para outros administradores de nuvem e usuários de sites espalhados pelo locatário.

### Gerenciar seus métodos de verificação

Você pode gerenciar seu Tableau com métodos de verificação MFA na página Minhas configurações da conta. Depois de clicar no link Gerenciar métodos de verificação de MFA, você pode adicionar ou remover métodos de verificação adicionais, incluindo a adição de códigos de recuperação.

**Importante:** recomendamos fortemente que você registre a opção Códigos de recuperação para ajudar a evitar o bloqueio do locatário. Os códigos de recuperação devem ser usados apenas em casos de emergência.

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. No canto superior direito da página, clique no seu perfil e selecione Minhas configurações de conta.
3. Em Conta, clique em Gerenciar métodos de verificação de MFA.

![Uma seta curva aponta para uma lista de métodos de verificação.](/tableau/current/pt-br/online/pt-br/Img/mfa_manage_methods_tcm.png)

### Redefinir métodos de verificação

Como administrador de nuvem, você é responsável pelos usuários em todos os sites do locatário. Como parte de seus recursos de gerenciamento, você pode redefinir os métodos de verificação de MFA para outros administradores de nuvem, administradores de site e usuários do site no locatário.

Se um usuário estiver bloqueado no locatário ou site, redefina seu Tableau com MFA métodos de verificação para habilitar o acesso de volta ao site ou locatário. Revise a tabela abaixo para determinar as próximas etapas.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sua função</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Usuário-alvo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Associação-alvo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pode redefinir MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo ou próximos passos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Administrador de nuvem do TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrador de nuvem do TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mesmo locatário</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sim</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Redefina os métodos de verificação da página <span class="uicontrol">Usuários</span> do TCM. Para obter mais informações, consulte <a href="#reset-mfa-users" class="xref">Redefinir métodos de verificação para usuários em seu locatário</a> abaixo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Locatários diferentes</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de segurança, os administradores de nuvem não podem redefinir os métodos de verificação para usuários multilocatário. Para obter mais informações, consulte <a href="#reset-mfa-multi-tenant-users" class="xref">Sobre a redefinição de métodos de verificação para usuários em múltiplos locatários</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrador de site ou usuário do site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sites únicos ou múltiplos, mesmo locatário</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sim</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Redefina os métodos de verificação da página <span class="uicontrol">Usuários</span> do TCM. Para obter mais informações, consulte <a href="#reset-mfa-users" class="xref">Redefinir métodos de verificação para usuários em seu locatário</a> abaixo.</p><p><b>Observação</b>: se redefinir o método de verificação para um usuário no nível do site que também é um administrador de nuvem, esse processo Tableau redefine com MFA métodos de verificação para os sites aos quais pertence e TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vários sites, locatários diferentes</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de segurança, os administradores de nuvem não podem redefinir os métodos de verificação para usuários multilocatário. Para obter mais informações, consulte <a href="#reset-mfa-multi-tenant-users" class="xref">Sobre a redefinição de métodos de verificação para usuários em múltiplos locatários</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Apenas administrador de nuvem do TCM no locatário</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Você mesmo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Locatário único</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Entre em contato com o seu Suporte do Tableau. Para entrar em contato com o suporte do Tableau, siga as etapas descritas no artigo de conhecimento <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Como criar um caso na Ajuda do Salesforce</a>.</td></tr></tbody></table>

#### Redefinir métodos de verificação para usuários em seu locatário

Você pode redefinir o Tableau com métodos de verificação MFA no Tableau na página Usuários no TCM para permitir que administradores de nuvem, administradores de sites ou usuários de sites recuperem o acesso ao TCM e aos sites.

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Acesse a página Usuários e navegue até o usuário que precisa recuperar o acesso ao TCM ou aos sites.
3. No menu Ações, selecione Redefinir verificadores de MFA.
4. Na caixa de diálogo Redefinir verificadores MFA, clique no botão Redefinir verificadores MFA.
    
    **Observações:**
    
    - Lembre-se de que a opção para redefinir os métodos de verificação só estará disponível quando _qualquer uma_ das seguintes condições for verdadeira:
        
        - O usuário pertence a um ou mais sites sob o mesmo locatário TCM.
        - O administrador da nuvem pertence a apenas um locatário TCM.
    - Se redefinir o método de verificação para um usuário no nível do site que também é um administrador de nuvem, esse processo Tableau redefine com MFA métodos de verificação para os sites aos quais pertence e TCM.

#### Sobre a redefinição de métodos de verificação para usuários em múltiplos locatários

Como prática recomendada de segurança, você deve entrar em contato com o Suporte do Tableau para redefinir o MFA com métodos de verificação Tableau para administradores de nuvem que pertencem a múltiplos locatários ou para usuários que pertencem a sites em múltiplos locatários.

Para entrar em contato com o suporte do Tableau, siga as etapas descritas no artigo de conhecimento [Como criar um caso na Ajuda do Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Configurar a autenticação para sites do Tableau Cloud

A autenticação do site só pode ser configurada pelos admins do site diretamente no nível do site. Se você for um administrador de nuvem, também deverá ter privilégios de admin do site para alterar as configurações de autenticação.

Para modificar a autenticação do site, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Navegue até a página Sites.
3. Clique no ícone de reticências (**...**) perto do site que deseja modificar.
4. No menu Ações, selecione Tipo de autenticação para redirecionar para as configurações de autenticação do site. Para obter mais informações sobre como configurar a autenticação de site como admin de site, consulte [Autenticação](https://help.tableau.com/current/online/pt-br/security_auth.htm).

Se você não for admin do site, será exibida uma caixa de diálogo com instruções sobre como atribuir a função necessária. Você deve ser um admin de site com a função de Administrador de site Explorer ou Creator para continuar com a configuração da autenticação do site.

![](/tableau/current/pt-br/online/pt-br/Img/tcm_auth_site_permission.png)

### Atribuir autenticação de usuário para usuários do site

Como administrador de nuvem, você não pode definir diretamente as configurações de autenticação do site. No entanto, se vários métodos de autenticação estiverem configurados no site, você poderá modificar a autenticação de um usuário em um site na página Usuários do Tableau Cloud Manager. Para obter mais informações, consulte [Gerenciar a associação de usuários ao site](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm#manage-site-membership).