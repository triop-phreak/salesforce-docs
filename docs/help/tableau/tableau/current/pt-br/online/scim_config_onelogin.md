---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d15d9872c3806f8652c3dcd716f0672705aae76aeadb3490835a1f8730108a9b
title: Configurar SCIM com OneLogin
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/scim_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/pt-br/scim_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 126c8b02f9c43813ce5af6532733a968663ee61b7a172a650884784f659f394d
description: Configure SCIM user and group provisioning with OneLogin.
---
[Pular para o conteúdo principal](#main-content)

# Configurar SCIM com OneLogin

É possível configurar o gerenciamento de usuários pelo OneLogin, provisionar grupos e atribuir funções de site do Tableau Cloud. Se você ainda não estiver familiarizado com as funções no site do Tableau e os recursos que cada uma delas permite, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).

Enquanto conclui estas etapas, talvez também seja útil ter a documentação do OneLogin à mão. Comece com [Introdução ao provisionamento de usuários](https://onelogin.service-now.com/support?id=kb_article&sys_id=92999903db109700d5505eea4b961934 "Abre a Ajuda sobre provisionamento de usuários do OneLogin em uma guia separada do navegador") na documentação do OneLogin.

**Observações:**

- Essas etapas refletem um aplicativo de terceiros e estão sujeitas a alteração sem o nosso conhecimento. Se as etapas descritas aqui não corresponderem às telas que você vê na sua conta do IdP, você pode usar o tópico geral [SCIM](https://help.tableau.com/current/online/pt-br/scim_config_online.htm), juntamente com a documentação do IdP.
- As etapas de configuração no IdP podem estar em uma ordem diferente daquela que você vê no Tableau.

## Etapa 1: executar os pré-requisitos

O recurso de SCIM requer que você configure seu site para aceitar o logon único (SSO) de SAML, de OIDC ou do Google.

1. Se usar a autenticação SAML, conclua as seguintes seções em [Configurar SAML com OneLogin](https://help.tableau.com/current/online/pt-br/saml_config_onelogin.htm):
    
    - [Etapa 1: Introdução](https://help.tableau.com/current/online/pt-br/saml_config_onelogin.htm#tol-get-metadata)
    - [Configurar SAML com OneLogin](https://help.tableau.com/current/online/pt-br/saml_config_onelogin.htm#add-connector-onelogin)
2. Se usar a autenticação OIDC, conclua [Configurar o Tableau Cloud ou TCM para OpenID Connect](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm).
3. Após concluir as etapas dessas duas seções, permaneça conectado ao portal OneLogin e ao Tableau Cloud, com as seguintes páginas exibidas:
    
    - No Tableau Cloud, a página Configurações > Autenticação.
    - No portal OneLogin, a página Configuração.

## Etapa 2: ativar suporte SCIM

Use as etapas a seguir para habilitar suporte SCIM com OneLogin. Consulte também a seção abaixo [Observações e limitações do suporte SCIM com o OneLogin](#onelogin-support-notes).

**Observação:** lembre-se de clicar em Salvar no canto superior direito do portal OneLogin após fazer as alterações na configuração.

### No Tableau Cloud

1. Entre no seu site do Tableau Cloud como administrador do site e selecione Configurações \> Autenticação.
2. Faça o seguinte:
    
    1. Na página Autenticação, em Sistema de gerenciamento de usuários entre domínios (SCIM), clique no botão **Nova configuração**.
    2. Na caixa de diálogo Configuração de SMTP, faça o seguinte:
        
        1. Insira um nome da configuração do SCIM.
        2. Copie a URL base para usar nas configurações de SCIM do seu IdP.
        3. No menu suspenso Autenticação, selecione a configuração de autenticação para associar ao SCIM.
        4. Clique em **Salvar**.
            
            **Observação:** isso preenche a seção Token SCIM.
            
            ![Uma nova configuração de SCIM](/tableau/current/pt-br/online/pt-br/Img/scim_config_new.png)
    3. Em Token SCIM, faça o seguinte:
        
        1. Clique no botão Novo segredo.
        2. Na caixa de diálogo Novo segredo, clique no botão Novo segredo novamente. Um segredo recém-gerado será exibido.
            
            ![](/tableau/current/pt-br/online/pt-br/Img/scim_config_newsecret_newsecret.png)
        3. Copie o segredo e armazene-o em um local seguro.
            
            **Importante:**
            
            - Se você fechar a configuração de SCIM antes de adicionar o segredo às configurações de SCIM do seu IdP, poderá editar a configuração de SCIM, mas será necessário clicar em Novo segredo novamente para gerar um novo segredo.
            - O segredo está ligado ao usuário administrador de site do Tableau que criou a configuração de SCIM. Se essa função no site do usuário for alterada ou o usuário não for mais um membro do site, o segredo ficará inválido. Nesse caso, outro administrador de site pode gerar um novo segredo para a configuração de SCIM existente e adicioná-lo às configurações de SCIM do IdP ou criar uma nova configuração de SCIM, garantindo que a URL base e o segredo sejam adicionados às configurações de SCIM do IdP.
            
            ![](/tableau/current/pt-br/online/pt-br/Img/scim_config_secret.png)
        4. Clique em **Fechar**.

### No OneLogin

1. No portal OneLogin, na página Configuração, faça o seguinte:
    
    - Em Status de API, clique em Habilitar.
    - Em Token de portador SCIM, cole o token secreto SCIM do Tableau Cloud copiado anteriormente.
    - Em URL base SCIM, copie e cole a URL base mostrada nas configurações SCIM do Tableau Cloud.
        
        ![Imagem da página de configuração do portal OneLogin](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-portal-configure.png)
2. Na página Provisionamento, faça o seguinte:
    
    - Selecione Ativar provisionamento.
    - Selecione Suspender para Quando os usuários forem excluídos no OneLogin ou o acesso ao aplicativo do usuário for removido, execute a ação abaixo.
        
        ![Imagem da página de provisionamento do portal OneLogin definida para Tableau Cloud](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-portal-provisioning.png)
3. Clique em Salvar.
4. (Opcional) Na página Parâmetros, mapeie o nome de usuário SCIM para o atributo E-mail. Se você não mapear o nome de usuário SCIM para um atributo no formato de endereço de e-mail, será necessário preencher manualmente esse campo para cada usuário como parte do processo de provisionamento.
    
    Um erro será exibido ao provisionar usuários se o valor mapeado não contiver o endereço de e-mail do usuário.

Se você quiser concluir as etapas de provisionamento de usuários e grupos, mantenha-se conectado ao portal OneLogin e prossiga para a próxima seção.

## Etapa 3: provisionar usuários e grupos

O OneLogin oferece várias maneiras de atribuir atributos de usuário, como grupos ou funções no site. Você pode aplicá-las no nível de aplicativo do Tableau Cloud, criar regras de mapeamento ou aplicá-las manualmente a usuários individuais.

Antes de começar, é importante observar que o conceito de grupos do OneLogin funciona de maneira diferente do conceito de grupos do Tableau. No OneLogin, os grupos funcionam como limites de segurança para aplicar políticas de segurança específicas aos usuários. Por isso, os usuários só podem pertencer a um grupo por vez.

Além disso, o OneLogin usa funções como um contêiner para aplicativos que diferentes grupos de usuários podem acessar. Depois de atribuir uma função aos usuários, você concede a eles acesso a todos os aplicativos incluídos na função. Isso é semelhante ao conceito de grupos do Tableau. Os usuários podem ter várias funções no OneLogin, que podem ser mapeadas para um grupo de aplicativos de destino, como Tableau Cloud .

**Observação:** as etapas a seguir pressupõem que você esteja conectado ao portal OneLogin e ao aplicativo Tableau Cloud. Essas etapas fornecem algumas informações específicas do Tableau que você pode usar com a documentação do OneLogin para o mapeamento de atributos de grupo e função no site para os usuários.

### Provisionar um usuário

Use as etapas a seguir para fornecer usuários individuais ao Tableau Cloud através do portal OneLogin.

1. Vá para a guia Usuários e selecione o usuário que você deseja provisionar. Isso abre a página de configurações do usuário.
2. No menu de navegação esquerdo, selecione Aplicativos.
3. Na página Aplicativos, clique no ícone de adição (+) para provisionar o usuário para seu aplicativo do Tableau Cloud e clique em Continuar.
4. Insira o apropriadoTableau Cloud função do site para o usuário no campo Função no site. Para obter mais informações sobre as funções de site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).
5. Clique em Salvar.

### Provisionar vários usuários com funções OneLogin

Você pode provisionar vários usuários para o Tableau Cloud atribuindo funções no OneLogin. Os usuários podem ser adicionados a funções manualmente ou automaticamente usando mapeamentos.

Para adicionar usuários locais a uma função:

1. Vá para Usuários > Funções e selecione uma função existente ou crie uma Nova Função. Para obter mais informações, consulte o artigo do OneLogin: [Funções](https://onelogin.service-now.com/support?id=kb_article&sys_id=ea03f767db889c54d5505eea4b961950&kb_category=fdf52dfcdbd45340d5505eea4b96192b).
    
    O exemplo a seguir mostra a função "Vendas" que usaremos posteriormente como grupo no Tableau Cloud.
    
    ![Mapeie condições de logon por usuário.](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-role-example.png)
2. Na página Aplicativos, atribua o acesso de função ao aplicativo do Tableau Cloud. Isso deve provisionar os usuários associados ao aplicativo automaticamente.
3. Na página Usuários, você pode adicionar usuários a uma função manualmente inserindo seu nome e sobrenome ou adicionar um mapeamento para adicionar usuários automaticamente a uma função com base em atributos específicos - como seu grupo do Active Directory, por exemplo.
    
    ![Mapeie as condições de logon por função e departamento.](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-mapping-example.png)
4. Depois de adicionar usuários a funções, recomendamos que você crie regras no aplicativo para atribuir uma função no site do Tableau Cloud com base na função OneLogin. Para obter mais informações, consulte o artigo do OneLogin [Configurar aplicativos](https://onelogin.service-now.com/support?id=kb_article&sys_id=9a6708241b7b38106a0b40c8cc4bcb4f&kb_category=e9866930db185340d5505eea4b9619b7).
    
    Na imagem abaixo, os usuários com a função “Vendas” receberão a função no site Creator no Tableau Cloud. Da mesma forma, os usuários com a função “Marketing” receberão a função de site de Viewer.
    
    ![Configurações de regra do SSO para o Tableau Cloud.](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-rules-example.png)

### Adicionar usuários aos grupos do Tableau Cloud existentes

Importe grupos do Tableau Cloud para o OneLogin e especifique os grupos que você deseja que sejam selecionados por padrão na caixa de diálogo de provisionamento de usuários.

1. Na página Parâmetros, clique em Grupos e marque a caixa de seleção Incluir em provisionamento de usuários.
2. Vá até a página Provisionamento e, na seção Direitos, clique em Atualizar.
    
    Esse procedimento importa os grupos do Tableau Cloud.
3. Volte para a página Parâmetros e selecione os grupos que você deseja mostrar como valores selecionados na caixa de diálogo de provisionamento de usuários.
    
    ![Um formulário para editar grupos de campos.](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-group-provision.png)
4. Para alterar os membros do grupo, vá até a página Usuários, selecione um usuário e, na seção Grupos, modifique os valores disponíveis e selecionados.

Você também pode criar mapeamentos que colocam os usuários em grupos automaticamente, com base nas condições definidas por você. Para obter mais informações, consulte o artigo do OneLogin: [Mapeamentos](https://onelogin.service-now.com/support?id=kb_article&sys_id=95f649acdb285890d5505eea4b961904 "O link abre o artigo na central de ajuda do OneLogin em uma nova guia do navegador.").

### Criar grupos no Tableau Cloud do OneLogin

Use as etapas a seguir para criar grupos do Tableau Cloud com base em atributos nos mapeamentos do OneLogin. Por exemplo, criar um grupo no Tableau Cloud com base nas funções do usuário.

1. Vá para Aplicativos, selecione o aplicativo Tableau Cloud e, em seguida, Regras.
2. Na página Regras, clique em Adicionar regra para abrir a janela de edição de mapeamento.
3. Em Ações, selecione Definir grupos no menu suspenso e selecione Mapear de OneLogin.
    
    O campo de condições com valor que corresponde usa expressões regulares. Se você quiser criar um grupo no Tableau Cloud que corresponda ao nome da função no OneLogin, digite `.*` no campo de texto.
    
    ![Um formulário para editar o mapeamento de um aplicativo.](/tableau/current/pt-br/online/pt-br/Img/scim-onelogin-editmapping.png)

### Atribuir funções no site do Tableau

Por padrão, os usuários recebem a função de site Viewer (Visualizador), que assume uma licença **Viewer** (Visualizador).

Seja qual for o método usado no OneLogin para atribuir funções no site, em algum momento você precisará inserir o nome da função no site em uma caixa de texto. Para obter os valores permitidos que você pode digitar, consulte [Valores válidos de funções no site do Tableau](#site-role-values-onelogin-provision) abaixo.

Veja algumas formas possíveis de atribuir funções no site

Para usuários individuais:

1. Na página Usuários, selecione o usuário e navegue até a guia Aplicativos. Selecione o aplicativo correspondente do Tableau Cloud.
2. Nas configurações do usuário, digite o nome da função do site na caixa de texto Função no site.

Para um conjunto de usuários:

1. Na página Parâmetros, clique em Função no site e, para Valor, selecione uma das opções para atribuir o atributo de função no site.
    
    Por exemplo:
    
    - Se todos os usuários tiverem a mesma função no site, selecione Macro e insira o nome da função no site.
    - Se o diretório do usuário do OneLogin incluir a função no site, selecione o atributo correspondente.
2. Na página Regras, crie uma regra que mapeie uma função para uma função específica no Tableau Cloud.

Quando terminar de atribuir a função no site, clique em Salvar.

### Valores válidos de funções no site do Tableau

Na página Provisionamento do portal OneLogin, os valores de funções no site que você pode inserir são baseados nas funções de licenças atuais ou herdadas.

- **Funções de licenças atuais** incluem os seguintes valores de função no site:
    
    Creator, Explorer, ExplorerCanPublish, ReadOnly, ServerAdministrator, SiteAdministratorExplorer, SiteAdministratorCreator, Unlicensed ou Viewer.
- **Tipos de licenças herdadas (pré-v2018.1)** vêm com as seguintes funções no site:
    
    Interactor, Publisher, ServerAdministrator, SiteAdministrator, Unlicensed, UnlicensedWithPublish, Viewer ou ViewerWithPublish

Para saber os efeitos da alteração de atributos de usuário ou aprender a redefinir atributos de usuário individuais alterados manualmente, consulte o artigo do OneLogin [Atributos de provisionamento: o efeito de padrões, regras e entrada manual](https://onelogin.service-now.com/support?id=kb_article&sys_id=6ea91d03db109700d5505eea4b96199a "Abre o artigo da Ajuda do OneLogin em uma nova guia do navegador").

## Observações e limitações do suporte SCIM com o OneLogin

- É necessário adicionar um aplicativo Tableau Cloud separado para cada site que deseja gerenciar usando o SCIM.
- Ao desprovisionar ou remover usuários existentes do aplicativo Tableau Cloud no OneLogin, o usuário é convertido em uma função de site Sem licença no Tableau Cloud caso tenha algum ativo de conteúdo. Se o usuário for proprietário de conteúdo, primeiro você deverá reatribuir a propriedade desses ativos de conteúdo antes de poder excluir manualmente o usuário no Tableau Cloud.
- O uso de SCIM com [Atribuição de licença no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm) não é compatível e pode resultar em funções de site provisionadas incorretamente para usuários ou grupos.