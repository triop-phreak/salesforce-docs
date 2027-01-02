---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f628446c759d07dc25189b9ca127e5a71fdd335bd79ffd4279d565f75e2d0c5
title: Gerenciar suas configurações de conta
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/useracct.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11561894ca49322f5c652843ba30433d697ac7b0b3df59fe8ebba94787283b7d
description: Manage your Tableau Cloud or Tableau Server account settings, credentials, and personal access tokens.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar suas configurações de conta

No Tableau Server e no Tableau Cloud, a página Configurações de contas permite gerenciar as credenciais, configurações de e-mail e opções de interface de usuário em um local central.

## Acessar a página Configurações da conta

Na parte superior da página, clique na imagem do perfil ou nas iniciais e selecione **Minhas configurações de conta**.

![Um menu suspenso com a opção Configurações da minha conta.](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_menus_acct.png)

### Imagem de perfil

Para alterar a imagem do seu perfil, clique na imagem atual ou nas iniciais da sua página de configurações de conta.

![Um menu suspenso com a opção Configurações da minha conta](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_profile_image.png)

### Conta

Em Conta, você pode revisar o nome de usuário usado para fazer login no Tableau Server ou no Tableau Cloud.

No Tableau Server, ao lado de E-mail, você pode inserir um endereço de e-mail que deseja receber notificações.

No Tableau Cloud, ao lado de Endereço de e-mail, você pode inserir um endereço de e-mail diferente do seu nome de usuário.Você só poderá executar essa ação se for um administrador de site alterando seu próprio endereço de e-mail.O endereço de e-mail é usado apenas para fins de notificação e não para login.

## Gerenciar métodos de verificação de autenticação multifatorial

Depois que o [Tableau com MFA](https://help.tableau.com/current/online/pt-br/to_signin.htm#mfa_register_user) for habilitado e você registrar seu método de verificação, use suas credenciais do Tableau o método de verificação sempre que entrar no Tableau Cloud.

Para adicionar ou remover métodos de verificação, você pode clicar no link Gerenciar meus métodos de verificação para fazer o seguinte:

- Adicionar métodos de verificação adicionais para fins de backup
- Exclua os métodos de verificação existentes se não precisar mais deles

Para obter mais informações, consulte [Gerenciar métodos de verificação](https://help.tableau.com/current/online/pt-br/to_signin.htm#mfa_manage_methods) na ajuda do Tableau Cloud.

## Gerenciar as credenciais e senhas

Quando você acessa uma pasta de trabalho ou fonte de dados que tem uma conexão de banco de dados dinâmico e exige que você faça logon, o Tableau oferece salvar a senha para você.Se você aceitar, ele armazenará suas credenciais em um cookie ou em um token de acesso, dependendo do tipo de dados.Você pode remover essas credenciais caso não use mais os dados ou se tiver excedido o número máximo de credenciais salvas e deseja abrir espaço para uma nova.

Em Credenciais salvas, faça um dos seguintes procedimentos:

- Selecione o link Excluir ao lado de um token de acesso individual.
- Selecione **Limpar todas as credenciais salvas**.

Quando você limpa todas as credenciais, os itens a seguir são removidos de sua conta de usuário:

- As senhas usadas para acessar fontes de dados ou pastas de trabalho publicadas que se conectam a elas.
- Tokens de acesso para conexões de dados OAuth, como dados do Google ou Salesforce.com.
    
    **Cuidado:** remover um token de acesso é como “trocar a fechadura”.Se o token for armazenado como pastas de trabalho ou fontes de dados publicadas, a exclusão do token também remove o acesso aos dados por essas pastas de trabalho e fontes de dados. Se o token estiver inserido em uma conexão de extração e a extração for atualizada de acordo com uma agenda, as atualizações não poderão ser concluídas até que você insira as novas credenciais ou o novo token de acesso na conexão.

## Criar e gerenciar tokens de acesso pessoal

Crie tokens de acesso pessoal (PATs) para autenticar tarefas automatizadas com a API REST do Tableau.É recomendável criar um PAT para cada tarefa de automação que exija autenticação.Ao criar vários PATs para essa finalidade, o gerenciamento de várias tarefas automatizadas é simplificado caso você precise remover uma tarefa.Para remover uma tarefa imediatamente, basta revogar o PAT associado à tarefa.

**Observação:** se a autenticação multifatorial (MFA) estiver habilitada com a autenticação do Tableau, os PATs serão necessários.Você deve usar um PAT, em vez de nome de usuário e senha, para fazer uma solicitação de logon da API REST do Tableau para o Tableau Cloud.Para obter mais informações, consulte [Tableau com MFA](https://help.tableau.com/current/online/pt-br/to_signin.htm#mfa_register_user) na Ajuda do Tableau Cloud.

### Criar um token de acesso pessoal

Este procedimento exige que você copie um secreto em um arquivo.O secreto é a cadeia de caracteres que você incluirá nos scripts de automação e será usado para autenticar no Tableau Cloud ou Tableau Server.Trate o segredo como uma senha: proteja o segredo e não o compartilhe com outros.

1. Em Tokens de acesso pessoal, digite um nome descritivo para o token no campo Nome do token e clique em Criar token.
2. Na caixa de diálogo Token de acesso pessoal, clique no botão Copiar segredo.
    
    ![Uma caixa de diálogo mostra seu token de acesso pessoal secreto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/pats_secret.png)
3. Cole o segredo em um arquivo e armazene o arquivo em um local seguro.
4. Quando terminar, clique no botão Fechar.

**Observação:** se estiver usando o Tableau Server, você poderá ter até 10 PATs por padrão.Se você estiver usando o Tableau Cloud, poderá ter até 104 PATs.

### Verificar quando um token de acesso pessoal expira

A expiração dos PATs no Tableau Cloud depende da configuração do site do PAT.A expiração padrão dos PATs criados no Tableau Server é de um ano.

1. Em Tokens de acesso pessoal, identifique o nome do PAT.
2. Ao lado do nome do PAT, verifique a data de validade.

**Observação:** quando os PATs expiram, eles são removidos da página Minhas configurações de conta.

### Revogar um token de acesso pessoal

1. Em Tokens de acesso pessoal, identifique o nome do token que deseja revogar.
2. Clique no botão Revogar token (no Tableau Cloud) ou Revogar (no Tableau Server) ao lado do nome do token.
3. Na caixa de diálogo Excluir, clique no botão Excluir para revogar o PAT.

## Remover os clientes conectados

Na primeira vez que você fizer logon no Tableau Server ou no Tableau Cloud de um _cliente conectado_ do Tableau, como Tableau Desktop, Tableau Prep Builder ou Tableau Mobile, um token de atualização seguro é criado e armazenado na conta.Esse token de atualização permite acessar o site a partir do cliente conectado, sem precisar fazer logon todas as vezes.

Você pode excluir um cliente conectado (token de atualização) caso não o use mais ou se desejar adicionar um novo cliente e receber uma mensagem de erro informando que você já está usando o número máximo de clientes conectados.Após remover um cliente conectado da sua conta, será preciso fornecer as credenciais na próxima vez que acessar o Tableau Server ou o Tableau Cloud por meio deste cliente.

- Na seção Clientes conectados, perto do cliente que deseja remover, clique em Excluir.

## Alterar as configurações de notificação

As notificações são mensagens que permitem que você saiba quando algo acontece ao conteúdo que você tem e é compartilhado com você ou em que você é @mencionado.

Na seção Notificações, você pode selecionar os tipos de notificação que deseja receber.Você pode receber notificações por e-mail no site do Tableau ou em sua área de trabalho do Slack, se o administrador conectou seu site ao Slack.Os tipos de notificações que você recebe, como alertas de dados, menções de comentários e compartilhamento, dependem do seu site e das configurações do servidor.

Ao habilitar No Tableau, você pode ver notificações clicando no ícone de sino no canto superior direito de seu navegador e pode atualizar suas configurações clicando no ícone de engrenagem.

![Notificações da Minha conta do usuário](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_menu_notifications_23_1.png)

**Observação:** recrie suas configurações de notificação ao atualizar de 2020.4 ou anterior para 2021.1 e posterior.Configurações de notificações mais antigas não são movidas automaticamente para a configuração de Notificações.

## Alterar as configurações da assinatura

1. Em **Fuso horário da assinatura**, selecione o fuso horário das agendas que criar.
2. Para fazer alterações a sua assinatura, clique em **Assinaturas** no topo da página e selecione uma pasta de trabalho ou exibição.
3. No menu suspenso Ações, selecione **Alterar agenda**, **Alterar assunto**, **Alterar o modo de exibição vazio** ou **Cancelar inscrição**.
    
    (A opção de exibição vazia envia e-mails das incrições apenas quando existem dados em uma exibição.É uma boa opção para alertas de alta prioridade).

## Ativar ou desativar alertas de dados

Escolha ativar ou desativar e-mails para alertas em seu site devido a falhas repetidas.

## Ativar ou desativar a mensagem de recursos de gerenciamento de dados

(Tableau Cloud apenas) Escolha ocultar ou mostrar a mensagem de recursos do Data Management.Se você não comprou a licença do Data Management, as informações sobre os recursos disponíveis serão exibidas quando você estiver conectado no Tableau Cloud.

![Mensagem de Data Management](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_DM.png)

## Alterar a página inicial

Para alterar a página inicial que aparece ao fazer o logon, navegue até a página que deseja, clique no seu nome na área superior direita da página e, em seguida, clique em **Tornar a página principal**.As atualizações feitas na página inicial entram em vigor na próxima vez que a página for carregada totalmente, ou após sair e entrar novamente.

![Menu da conta do usuário](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_menus_startpage.png)

Para voltar para a página inicial padrão, clique no seu nome de usuário e, em seguida, clique em Configurações da conta.Na seção da página inicial, clique em **Redefinir para padrão.**(A URL da página atual é exibida aqui também, clique no link para ir para a página.)

![Instruções sobre como alterar a página inicial.Um botão que diz: "Redefinir para o padrão...".](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_startpage.png)

## Alterar idioma e localidade

A configuração do Idioma determina o idioma que é exibido para opções de interface de usuário.A Localidade afeta as exibições, como a forma que os números são formados ou qual moeda é usada.

Altere o Idioma e a Localidade e clique em Salvar alterações.O idioma e a localidade atualizam imediatamente.

![Um formulário com campos para idioma e localidade, e um botão para salvar as alterações.](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_langlocale.png)

**Observação:** se você utiliza o Tableau Server e deseja selecionar um idioma que não é compatível no momento, entre em contato com o administrador.

## Alterar o fuso horário das tarefas agendadas

Essa configuração determina o fuso horário usado para tarefas agendadas que você criar.Aplica-se a agendas personalizadas para assinaturas, atualizações de extração e tarefas de fluxo.

Para alterar o fuso horário, selecione seu fuso horário preferido no menu suspenso e clique em Salvar alterações.Se você não vir seu fuso horário listado, selecione Mostrar todos os fusos horários.

![](/tableau/current/pt-br/pro/desktop/pt-br/Img/time_zone_scheduled_tasks.png)

## Alterar nome de exibição, senha ou endereço de e-mail no Tableau Server

### Alterar nome de exibição

Se o Tableau Server estiver configurado para usar o sistema interno de gerenciamento de usuários (autenticação local) em vez de Active Directory, é possível alterar seu nome de exibição.Selecione o texto do nome de exibição, digite o novo nome de exibição e clique em Salvar alterações.

![Um formulário com campos para nome de usuário, nome de exibição, e-mail e um botão para salvar alterações.](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_displayname1.png)

### Alterar a senha

Se o Tableau Server estiver configurado para usar o sistema interno de gerenciamento de usuários (autenticação local) em vez de Active Directory, é possível alterar a senha clicando em Alterar senha.Clique em Salvar senha para salvar as alterações.

![Um formulário com campos para nome de usuário, nome de exibição, e-mail e um botão para alterar sua senha.](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_password1.png)

### Alterar o endereço de e-mail

Se tiver assinaturas de exibições ou receber alerta no Tableau Server, a conta de e-mail relacionada aparecerá na página de Configurações da minha conta.Insira o novo endereço de e-mail na caixa de texto **E-mail** e clique em **Salvar alterações**.

![Um formulário com campos para nome de usuário, nome de exibição, endereço de e-mail e um botão para salvar alterações.Também inclui um link para alterar sua senha.](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_email.png)

**Observação**: a partir do Tableau Server 2022.3.7, você poderá atualizar seu endereço de e-mail se o SAML específico do site estiver configurado para seu site.No Tableau Server 2022.3.6 e versões anteriores, apenas os administradores podem alterar o endereço de email de um usuário.Se você não conseguir alterar seu endereço de e-mail, entre em contato com seu administrador para solicitar uma alteração.

## Alterar nome de exibição ou senha do Tableau Cloud

Se o seu site não estiver configurado para logon único (SSO), o nome de exibição e a senha do Tableau Cloud serão baseados nas suas credenciais do Tableau.Suas credenciais do Tableau são gerenciadas por meio da sua conta do Tableau e permitem acesso ao Tableau Cloud, ao site do Tableau, ao Portal do Cliente e a outros recursos.

#### Se você não estiver conectado ao Tableau Cloud e esqueceu sua senha

Para redefinir sua senha, acesse **https://online.tableau.com**, insira o URI do seu site (se solicitado), insira o endereço de e-mail que você usa para fazer logon no Tableau Cloud e, em seguida, clique no link Esqueceu a senha.Em seguida, siga as instruções recebidas por e-mail.

#### Se você estiver conectado ao Tableau Cloud e quiser atualizar sua senha ou nome de exibição

1. Abra a página Configurações da conta e clique em Alterar senha.
    
    Isso irá redirecioná-lo ao site do Tableau.
2. Se solicitado, faça o logon usando as credenciais do Tableau Cloud e selecione o link Alterar senha na parte superior da página.
    
    - Nos campos fornecidos, digite as senhas atual e nova, confirme a nova senha e clique em Alterar senha.
        
        ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_online_change_password.png)
    - Para alterar seu nome de exibição, clique em Gerenciar conta.
        
        ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_online_dislpayname.png)
        
        Na página Perfil do usuário, altere seu nome e sobrenome, atualize qualquer informação que possa estar desatualizada e clique em Atualizar.

**Observação:** ao alterar o nome de exibição ou senha, você é direcionado para fora do Tableau Cloud, para o perfil da conta do Tableau ID.Também é possível acessar seu perfil do Tableau ID navegando até o website do [Tableau](http://www.tableau.com/pt-br/) e clicando em Entrar.