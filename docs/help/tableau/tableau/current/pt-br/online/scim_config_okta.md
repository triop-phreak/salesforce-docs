---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23ad5654780520da57047823c868549fd1331e3393768560537da47c3377a024
title: Configurar o SCIM com Okta
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/scim_config_okta.md
canonical_url: https://help.tableau.com/current/online/pt-br/scim_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ace6e4448ddf6216aca03967502d58335038925fff4ff7a7f6b6ec23efaf7e80
description: Configure SCIM user and group provisioning with Okta.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o SCIM com Okta

É possível configurar o gerenciamento de usuários pelo Okta, provisionar grupos e atribuir funções de site do Tableau Cloud. Se você ainda não estiver familiarizado com as funções no site do Tableau e os recursos que cada uma delas permite, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).

Observações:

- Essas etapas refletem um aplicativo de terceiros e estão sujeitas a alteração sem o nosso conhecimento. Se as etapas descritas aqui não corresponderem às telas que você vê na sua conta do IdP, você pode usar o tópico geral [SCIM](https://help.tableau.com/current/online/pt-br/scim_config_online.htm), juntamente com a documentação do IdP.
- As etapas de configuração no IdP podem estar em uma ordem diferente daquela que você vê no Tableau.

## Etapa 1: executar os pré-requisitos

O recurso de SCIM requer que você configure seu site para aceitar o logon único (SSO) de SAML, de OIDC ou do Google.

1. Se usar a autenticação SAML, conclua as seguintes seções em [Configurar SAML com Okta](https://help.tableau.com/current/online/pt-br/saml_config_okta.htm):
    
    - [Etapa 1: Introdução](https://help.tableau.com/current/online/pt-br/saml_config_okta.htm#enable-saml-online-site)
    - [Etapa 3. Configure o “aplicativo Tableau Cloud” no IdP](https://help.tableau.com/current/online/pt-br/saml_config_okta.htm#add_cloud_to_okta)
2. Se usar a autenticação OIDC, conclua [Configurar o Tableau Cloud ou TCM para OpenID Connect](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm).
3. Após concluir as etapas dessas duas seções, permaneça conectado ao console do administrador do Okta e ao Tableau Cloud, com as páginas a seguir exibidas:
    
    - No Tableau Cloud, a página Configurações > Autenticação.
    - No console de administrador do Okta, Aplicativos > Aplicativos > Tableau Cloud > Provisionamento.

## Etapa 2: ativar suporte SCIM

Use as etapas a seguir para habilitar suporte SCIM com Okta. Consulte também a seção abaixo [Observações para suporte SCIM com o Okta](#okta-support-notes).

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

### No Okta

1. No console do admnistrador do Okta, faça o seguinte:
    
    1. No painel esquerdo, selecione Aplicativo > Aplicativo, clique aplicativo Tableau Cloud e clique na guia Provisionamento.
    2. Clique no botão Habilitar integração de API.
    3. Marque a caixa de seleção Habilitar integração da API e clique em Salvar.
    4. Faça o seguinte:
        
        1. Para API Token, cole o token secreto SCIM do Tableau Cloud copiado na etapa anterior.
        2. Em URL base, copie e cole a URL base mostrada nas configurações SCIM do Tableau Cloud.
2. Clique no botão Testar credenciais de API para garantir que a configuração tenha sido feita corretamente. Se a configuração foi feita corretamente, você verá a mensagem "O Tableau Cloud foi verificado com sucesso!".
3. Quando concluir, clique em Salvar.

## Etapa 3: atribuir grupos ao aplicativo Tableau Cloud

Para provisionamento de usuários no Tableau, recomendamos que você gerencie usuários em grupos para facilitar o gerenciamento no Tableau.

No Okta, atribua grupos ao aplicativo Tableau Cloud para que os usuários possam ser provisionados no Tableau Cloud. Mais especificamente, você precisa de dois grupos distintos, um grupo atribuído à guia Atribuição e um grupo atribuído à guia Grupo de envio. O grupo na guia Atribuições é usado para criar usuários no Tableau Cloud. O grupo na guia Enviar grupo é usado para criar o grupo e gerenciar a associação ao grupo no Tableau Cloud.

**Observações:**

- O Okta exige que você tenha um grupo na guia Atribuições e um grupo na guia Grupo de envio para evitar uma condição de corrida. Para obter mais informações, veja [Atribuições de aplicativos e Grupo de envio](https://help.okta.com/pt-br/content/topics/users-groups-profiles/app-assignments-group-push.htm) e [Sobre Grupo de envio](https://help.okta.com/pt-br/content/topics/users-groups-profiles/usgp-about-group-push.htm) na documentação do Okta.

- As etapas deste procedimento pressupõem que você já criou pelo menos dois grupos. Para obter mais informações sobre a criação de grupos no Okta, consulte: [Criar um grupo](https://help.okta.com/pt-br/content/topics/users-groups-profiles/usgp-groups-create.htm) na documentação do Okta.

Você pode usar o procedimento abaixo para adicionar um grupo e atribuí-lo ao aplicativo Tableau Cloud.

1. No painel esquerdo, selecione Aplicativo > Aplicativo, clique aplicativo Tableau Cloud e clique na guia Atribuições.
2. Clique no menu suspenso Atribuir e selecione Atribuir a grupos.
3. Faça o seguinte:
    
    1. Selecione o grupo relevante.
    2. Selecione a função de site que você deseja que os usuários sejam provisionados no Tableau. As opções são:
        
        - Não licenciado
        - Viewer
        - Explorer
        - Explorer (pode publicar)
        - Creator
        - Explorer (Administrador de site)
        - Creator (Administrador de site)
4. Ao concluir, clique no botão Salvar e voltar.
5. Repita as etapas 1 a 4 da guia Grupo de envio e, em seguida, clique no botão Concluído.

## Etapa 4: ativar provisionamento de grupo

Okta permite que você envie grupos existentes e suas associações para Tableau Cloud. Depois que um grupo é enviado, você pode gerenciar a associação ao grupo no Okta para atualizar automaticamente o grupo correspondente no Tableau Cloud. Antes de seguir estas etapas, recomendamos que você revise [Pré-requisitos de push de grupo](https://help.okta.com/pt-br/content/topics/users-groups-profiles/usgp-group-push-prerequisites.htm) e [Sobre push de grupo](https://help.okta.com/pt-br/content/topics/users-groups-profiles/usgp-about-group-push.htm) na documentação do Okta.

**Importante:** após habilitar o SCIM, os usuários e seus atributos devem ser gerenciados por meio do Okta. Mudanças feitas diretamente dentro do Tableau Cloud pode resultar em comportamento inesperado e valores sobrescritos.

O procedimento a seguir continua de onde você saiu da seção anterior e presume que esteja conectado ao console do administrador do Okta.

1. No painel esquerdo, selecione **Aplicativo** > Aplicativo, clique no aplicativo Tableau Cloud e na guia Grupos de envio.
2. Clique no botão Grupos de envio e escolha uma das seguintes opções no menu suspenso.

- Encontrar grupos por nome: selecione esta opção para pesquisar grupos por nome.
- Encontrar grupos por regra: selecione esta opção para criar uma regra de pesquisa que envia qualquer grupo que corresponda à regra.

Você pode desativar o envio de grupo, desvincular grupos enviados ou enviar a associação de grupo imediatamente clicando em Ativo ou Inativo na coluna Status de envio. Para excluir, desativar ou ativar vários grupos, clique em Editar em massa. Para obter mais informações, consulte [Habilitar envio de grupo](https://help.okta.com/en/prod/Content/Topics/users-groups-profiles/usgp-enable-group-push.htm) na documentação do Okta.

5. (Opcional) Se estiver enviando vários grupos, clique no botão Salvar e adicionar outro e repita a etapa anterior.
6. Quando concluir, clique em Salvar.

## SCIM e concessão de licença ao entrar

A partir de fevereiro de 2024 (Tableau 2023.3), você poderá usar o SCIM com [Atribuição de licença no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm) (GLSI) com Okta.

Usar SCIM com GLSI para Okta requer o seguinte:

1. No Okta, adicionar usuários aos grupos nas guias Atribuição e Grupo de envio do aplicativo Tableau Cloud.
2. No Tableau Cloud, habilite a opção GLSI para os grupos e selecione a função mínima no site para os usuários que são membros dos grupos.
    
    **Observação:** não é possível definir um grupo com o atributo GLSI no Okta.
3. Usuários a serem provisionados como "Não licenciados" no Okta.

### Habilitar GLSI

Para configurar e ativar o GLSI, consulte [Atribuição de licença no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm).

### Remover usuários do SCIM com GLSI

Você deve primeiro remover os usuários do SCIM de seus grupos habilitados para GLSI no Okta antes de tentar desativá-los no Okta. A desativação de usuários definirá os usuários para a função “Não licenciado” no Tableau Cloud. No entanto, os usuários não poderão obter a função “Não licenciado” no Tableau Cloud até que não sejam mais membros de nenhum grupo habilitado para GLSI.

1. No Okta, primeiro remova o usuário do grupo habilitado para GLSI atribuído à guia Grupo de envio.
2. Enquanto ainda estiver no Okta, desprovisione o usuário removendo-o do grupo habilitado para GLSI atribuído à guia Atribuições ou excluindo o usuário no Okta. Depois de fazer isso, o usuário será convertido para “Não licenciado” no Tableau Cloud. Desprovisionar um usuário no Okta apenas faz com que o usuário seja convertido em “Não licenciado” no Tableau Cloud e não o exclui.
    
    **Observações:** 
    
    - Se você deseja excluir um usuário no Okta, consulte [Desativar e excluir contas de usuário](https://help.okta.com/pt-br/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) na documentação do Okta.
    - Se você quiser excluir o usuário SCIM no Tableau Cloud (consulte [Excluir usuários do SCIM](#delete_scim_users), abaixo), você exclui manualmente o usuário do Tableau Cloud.

Se você encontrar problemas, consulte o artigo de conhecimento [Erro “A função do usuário não foi atualizada para: não licenciado (errorCode=10079)” ao tentar desprovisionar usuários via SCIM](https://help.salesforce.com/s/articleView?id=002186630&type=1).

#### Sobre o grupo “Todos os usuários” do Tableau Cloud

Se você tiver habilitado o grupo padrão “Todos os usuários” com GLSI, não será possível desprovisionar os usuários no Okta e, portanto, não será possível obter a função “Não licenciado” para nenhum dos usuários que pertencem ao grupo habilitado para GLSI no Tableau Cloud. Para remover usuários do SCIM no grupo “Todos os usuários” habilitado para GLSI, você deve excluir manualmente os usuários do Tableau Cloud.

**Observação:** se os usuários tiverem conteúdo associado a eles, você precisará reatribuir a propriedade do conteúdo a outros usuários antes de poder excluí-los.

### Excluir usuários do SCIM

A exclusão de usuários SCIM no Okta apenas os converterá na função “Não licenciado” e não os excluirá no Tableau Cloud. Se quiser excluir usuários, você deverá excluí-los manualmente no Tableau Cloud.

Para obter mais informações sobre a exclusão de usuários, consulte Remover usuários de um site no tópico [Exibir, gerenciar ou remover usuários](https://help.tableau.com/current/online/pt-br/users_view.htm).

## Observações para suporte SCIM com o Okta

- Nas configurações de atribuição de usuário do Okta, os valores para Nome de usuário e E-mail principal devem ser idênticos.
- É necessário adicionar um aplicativo Okta do Tableau Cloud para cada site que deseja gerenciar usando o SCIM.
- Caso deseje migrar um site, será necessário reconfigurar o provisionamento do SCIM para o novo site.
- Ao provisionar novos usuários, os atributos de primeiro e último nome no Okta não são sincronizados com o Tableau Cloud. Os novos usuários devem definir esses campos ao entrar no Tableau Cloud pela primeira vez.
- Quando a atribuição de um usuário ao aplicativo Tableau Cloud no Okta ou o usuário é desativado ou excluído totalmente do Okta, o usuário é convertido a uma função “Sem licença” do site no Tableau Cloud. Se o usuário for proprietário de algum conteúdo, primeiro você deverá reatribuir a propriedade desses ativos de conteúdo antes de poder excluir manualmente o usuário no Tableau Cloud.
- Você pode definir a função de site de um usuário (como Creator, Explorer ou Viewer) no nível do usuário ou no nível do grupo. Recomendamos atribuir a função de site no nível do grupo. Se o usuário estiver atribuído a uma função de site diretamente, ele substituirá as configurações do grupo.
- Um usuário pode ser membro de muitos grupos. Os grupos podem ter diferentes funções de site. Se um usuário tiver grupos atribuídos com diferentes funções de site, o usuário receberá a função de site mais permissiva no Tableau Cloud. Por exemplo, se você escolher Viewer e Creator, o Tableau atribuirá a função do site de Creator.
    
    As funções de site são listadas abaixo da mais permissiva para a menos permissiva:
    
    - Creator (Administrador de site)
    - Explorer (Administrador de site)
    - Creator
    - Explorer (pode publicar)
    - Explorer
    - Viewer
- Você pode atualizar o atributo de função de site para um usuário em Okta e essa alteração será propagada para o Tableau Cloud. Outros atributos, como Nome de usuário e E-mail principal, não podem ser atualizados. Para alterar esses atributos, remova o usuário, altere o atributo e adicione o usuário novamente.
- A partir de fevereiro de 2024 (Tableau 2023.3), é aceito o uso do SCIM com [Atribuição de licença no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm) (GLSI). Para obter mais informações, consulte [SCIM e concessão de licença ao entrar](#glsi) acima.