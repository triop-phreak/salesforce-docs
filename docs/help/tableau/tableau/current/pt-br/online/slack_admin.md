---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3a904a2078888ffcdb83bab3a330a9289ea5f3ed3deb20cb6af57f0d3e05f90
title: Integrar o Tableau com o Slack
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/slack_admin.md
canonical_url: https://help.tableau.com/current/online/pt-br/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac65d2ffc8f1d79b4d039d29a78c50d524cbf6234a154b06b2d13f67a2d0510b
description: Integrate a Tableau site with a Slack workspace.
---
[Pular para o conteúdo principal](#main-content)

# Integrar o Tableau com a área de trabalho do Slack

A partir da versão 2021.3, o Tableau Server e o Tableau Cloud oferecem suporte à integração com o aplicativo Tableau para Slack, para que sua equipe possa colaborar - compartilhar instantâneos do Tableau, pesquisar conteúdo do Tableau e receber notificações sobre os dados do Tableau exatamente onde estão trabalhando em uma área de trabalho do Slack.

O aplicativo Tableau para Slack permite que você conecte seu site Tableau a um espaço de trabalho Slack. Depois de habilitado, os usuários do Tableau podem:

- Ver notificações no Slack quando colegas de equipe compartilham conteúdo com eles, quando são mencionados em um comentário ou quando os dados atingem um limite especificado em um alerta baseado em dados. Se um administrador de site no Tableau Cloud ou um administrador de servidor no Tableau Server habilitar notificações em um site, os usuários podem controlar quais notificações eles recebem no Slack definindo as [Configurações de conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm) .
- Veja uma visualização de uma visualização quando um URL do Tableau é colado no Slack, permitindo que os usuários compartilhem conteúdo relacionado a dados com contexto diretamente no Slack.
- Pesquise exibições ou pastas de trabalho do Tableau em DMs e canais do Slack.
- Acesse Recentes e Favoritos no aplicativo Tableau para Slack.

Para obter mais informações, consulte [Receber notificações, pesquisar e compartilhar usando o aplicativo Tableau para Slack](https://help.tableau.com/current/pro/desktop/pt-br/slack_tableau.htm).

**Observação:** algumas preferências de notificação podem não estar disponíveis se os recursos estiverem desativados para seu site. Por exemplo, se a configuração Visibilidade do usuário estiver definida como Limitada, as notificações serão desativadas. Para obter mais informações, consulte [Referência de configurações do site](https://help.tableau.com/current/online/pt-br/sites_add.htm) e [Gerenciar Visibilidade do usuário do site](https://help.tableau.com/current/online/pt-br/user_visibility.htm#user).

Para integrar o Slack ao site do Tableau, existem poucas etapas de configuração necessárias, incluindo algumas no site do Tableau, e algumas na área de trabalho do Slack ao qual você deseja se conectar. Esta visão geral descreve essas etapas para administradores de site do Tableau no Tableau Cloud ou um Administrador do Tableau Server no Tableau Server e administradores da área de trabalho do Slack.

**Requisitos**

Habilitar o Tableau no Slack requer um administrador de espaço de trabalho do Slack e um administrador de site do Tableau no Tableau Cloud ou um administrador do Tableau Server no Tableau Server.

## Conectar um site do Tableau Cloud à área de trabalho do Slack

Os administradores de site do Tableau Cloud podem conectar um ou mais sites do Tableau Cloud a um único espaço de trabalho do Slack. No entanto, você não pode conectar um site do Tableau a mais de um espaço de trabalho do Slack. A conexão consiste nestas tarefas:

- **Administrador de site do Tableau**: solicita permissão para a área de trabalho do Slack por meio das configurações do site do Tableau.
- **Administrador da área de trabalho do Slack**: adicione o aplicativo Tableau para Slack a uma área de trabalho do Slack aprovando uma solicitação do administrador do Tableau para Slack para permissão de acesso à área de trabalho do Slack.
- **Administrador do site do Tableau**: conecte seu site do Tableau ao Slack.

### Etapa 1: solicitar permissão para a área de trabalho do Slack

**Administrador do site do Tableau**

1. Faça login no site que deseja conectar ao Slack. Na página **Configurações** do seu site, selecione a guia **Integrações**.  
    ![Guia Integrações nas configurações do site do Tableau](/tableau/current/pt-br/online/pt-br/Img/slack_settings.png)
2. Em **Conectividade do Slack**, selecione **Conectar ao Slack**.  
    Siga o prompt para entrar na sua área de trabalho do Slack.
3. Solicite a instalação do aplicativo Tableau para Slack. Essa solicitação vai para o administrador do espaço de trabalho do Slack. Você pode adicionar uma mensagem ao administrador da área de trabalho, se necessário.
4. Selecione **Enviar**.
    
    O administrador do Slack recebe uma notificação sobre a solicitação. Para obter mais informações sobre esse processo, consulte o [Guia de um administrador para gerenciamento do Slack](https://slack.com/resources/slack-for-admins/app-management) na documentação do Slack.
    
    O Slackbot (centro de notificações do Slack) irá notificar você quando sua solicitação for aprovada.

### Etapa 2: adicionar o aplicativo Tableau para Slack ao espaço de trabalho do Slack

**Administrador da área de trabalho do Slack**

Aprove a solicitação do administrador do site do Tableau em Gerenciar aplicativos para Slack para adicionar o aplicativo Tableau ao espaço de trabalho do Slack.

Para obter mais informações, consulte o [Guia de um administrador para gerenciamento do Slack](https://slack.com/resources/slack-for-admins/app-management) na documentação do Slack.

### Etapa 3: conectar seu site do Tableau ao Slack.

**Administrador do site do Tableau**

Depois que o administrador da área de trabalho do Slack aprova o aplicativo Tableau, um administrador do Tableau pode finalizar a conexão do aplicativo a um site do Tableau.

1. Na página **Configurações** do seu site, selecione a guia **Integrações**.  
    ![Guia Integrações nas configurações do site do Tableau](/tableau/current/pt-br/online/pt-br/Img/slack_settings.png)
2. Em **Conectividade do Slack**, selecione **Conectar ao Slack**.
3. Siga o prompt para entrar na sua área de trabalho do Slack.
4. Selecione **Permitir** para dar ao seu site do Tableau acesso à área de trabalho do Slack.

O site do Tableau e a área de trabalho do Slack agora estão conectados.

## Desconectar um site do Tableau do Slack

Como administrador do site, você pode desconectar um site do Tableau de uma área de trabalho do Slack selecionando **Desconectar do Slack** na guia **Integrações** das configurações do site. Os usuários continuarão a receber notificações por algum tempo. As informações do cliente OAuth que você adicionou na Etapa 2 são retidas e podem ser usadas para se conectar a um novo espaço de trabalho, se necessário.

Como usuário do Slack, você pode se desconectar dele selecionando **Desconectar do Tableau** na **Página inicial** guia no aplicativo Tableau para Slack.

## Atualizar o aplicativo Tableau para Slack

Quando uma nova versão do aplicativo Tableau para Slack estiver disponível, a Tableau recomenda atualizar o aplicativo para manter o desempenho do aplicativo e usar novos recursos.

Para atualizar o aplicativo Tableau para Slack:

1. Na página **Configurações** do seu site, selecione a guia **Integrações**.  
    ![Guia Integrações nas configurações do site do Tableau](/tableau/current/pt-br/online/pt-br/Img/slack_settings.png)
2. Em **Conectividade do Slack**, selecione **Conectar ao Slack**.
3. Selecione **Atualizar**.

**Observação:** as atualizações de aplicativos aplicadas por qualquer administrador do Tableau afetam todos os sites do Tableau conectados ao mesmo espaço de trabalho.

## Solução de problemas o aplicativo Tableau para Slack

É uma prática recomendada [Gerenciar aprovações de aplicativos para seu espaço de trabalho do Slack](https://slack.com/help/articles/222386767-Manage-app-approval-for-your-workspace). No entanto, se seu espaço de trabalho do Slack permitir que usuários que não são administradores removam aplicativos, é possível que um usuário possa remover o aplicativo Tableau para Slack do site. Nesse cenário, outros usuários verão o aplicativo Tableau para Slack, mas seus recursos não funcionarão como esperado. Para resolver esse problema, peça ao administrador do Slack para desinstalar e reinstalar o aplicativo Tableau para Slack. Em seguida, peça ao seu administrador que siga as etapas para conectar o Slack ao seu site do Tableau.

Se a visualização do link do Tableau não aparecer no Slack, confirme se o token **files:read** permite **Bots** no aplicativo do Tableau em [Escopos de permissões do Slack](https://api.slack.com/scopes).