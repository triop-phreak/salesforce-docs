---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fa9fc7888fa2ff48ad6bc2e550a037e2347649a848b9771d3d4d532d39fa48c
title: Integrar o Tableau com o Slack
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/slack_admin.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b93d4029f1f3fd9a6ad87ee1255caf7fca9a2aad1d8d7ebc5a353e5ef538609d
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

**Observação:** algumas preferências de notificação podem não estar disponíveis se os recursos estiverem desativados para seu site. Por exemplo, se a configuração Visibilidade do usuário estiver definida como Limitada, as notificações serão desativadas. Para obter mais informações, consulte [Referência de configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm) e [Gerenciar Visibilidade do usuário do site](https://help.tableau.com/current/server-linux/pt-br/user_visibility.htm#user).

Para integrar o Slack ao site do Tableau, existem poucas etapas de configuração necessárias, incluindo algumas no site do Tableau, e algumas na área de trabalho do Slack ao qual você deseja se conectar. Esta visão geral descreve essas etapas para administradores de site do Tableau no Tableau Cloud ou um Administrador do Tableau Server no Tableau Server e administradores da área de trabalho do Slack.

**Requisitos**

Habilitar o Tableau no Slack requer um administrador de espaço de trabalho do Slack e um administrador de site do Tableau no Tableau Cloud ou um administrador do Tableau Server no Tableau Server.

## Conectar um site do Tableau Server à área de trabalho do Slack

Um administrador do Tableau Server pode conectar uma área de trabalho do Slack a um site do Tableau Server. Conectar seu site do Tableau a uma área de trabalho do Slack consiste em três tarefas:

- **Administrador da área de trabalho do Slack**: crie um aplicativo privado do Slack na plataforma de API do Slack
- **Administrador do servidor do Tableau**: use as informações do aplicativo para adicionar um cliente OAuth
- **Administrador do servidor do Tableau**: conecte seu site do Tableau ao Slack.

Cada site do Tableau pode se conectar a uma área de trabalho do Slack por site do Tableau. Para obter informações sobre como criar aplicativos Slack, consulte as [Práticas recomendadas e as diretrizes do Slack para a plataforma Slack](https://api.slack.com/start) .

**Observação**: se estiver usando um servidor proxy, certifique-se de seguir as orientações de configurações de proxy em [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/proxy.htm) antes de começar.

Além disso, para **Windows**:

- Certifique-se de que as variáveis de ambiente do Windows já tenham `http_proxy` e`https_proxy` especificados. Para obter mais informações e instruções sobre como especificar variáveis​de ambiente, consulte [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/proxy.htm).
- Adicione os domínios do Slack [nesta lista](https://slack.com/help/urls) à lista de permissões. Para obter mais informações, consulte [Como se comunicar com a Internet](https://help.tableau.com/current/server-linux/pt-br/plan_network.htm).

### Etapa 1: criar um Aplicativo Tableau para Slack

**Administrador da área de trabalho do Slack:**

1. Acesse a [documentação da API](https://api.slack.com/apps) do Slack e selecione Criar novo aplicativo
2. Selecione **Do zero**, em seguida, adicione um nome de aplicativo e a área de trabalho para o aplicativo existir. Selecione Criar novo aplicativo.
3. Dê um nome ao seu aplicativo e selecione uma área de trabalho do Slack.
4. Você será levado às configurações de informações básicas do aplicativo. A partir daqui, você pode modificar os privilégios do aplicativo, a descrição e muito mais.
5. Selecione **Bots** na seção Adicionar recursos e funcionalidade e, em seguida, selecione **Revisar escopos para adicionar**.
6. Em Escopos de token de bot, adicione estes escopos:
    - `chat:write`
    - `files:read`
    - `files:write`
    - `users:read`
    - `users:read.email`
7. Selecione OAuth e permissões no menu de navegação.
    
    > [!IMPORTANT]
    > 
    > Importante: Ativar a rotação de token para seu aplicativo Tableau para Slack fará com que as notificações parem de funcionar no Slack. A rotação de token não pode ser removida após ser adicionada.
8. Selecione Adicionar nova URL de redirecionamento.
9. Adicione uma URL totalmente qualificada`https://<Tableau Server URL>/auth/add_oauth_token`
10. Selecione **Informações básicas** no menu de navegação.
11. Forneça a ID do cliente, o segredo do cliente e a URL de redirecionamento ao administrador do servidor do Tableau.
12. Adicione o aplicativo Tableau para Slack ao espaço de trabalho do Slack selecionando Informações básicas no menu Configurações e, em seguida, **Instalar**.

**Observação**: os administradores podem compartilhar seus aplicativos com outros espaços de trabalho do Slack ativando uma opção de distribuição. Para obter mais informações, consulte [Gerenciar distribuição](https://app.slack.com/app-settings/T7KUQ9FLZ/A028CVA4MK9/distribute) na documentação do Slack.

### Etapa 2: adicionar um cliente OAuth ao site do Tableau

**Administrador do Tableau Server:**

O administrador do servidor do Tableau adicionará o cliente OAuth do administrador do espaço de trabalho do Slack e, em seguida, conectará o site do Tableau ao Slack.

1. Faça login no site que deseja conectar ao Slack. Na página Configurações do seu site, selecione a guia **Integrações.**
    
    ![Guia Integrações nas configurações do site do Tableau](/tableau/current/pt-br/server-linux/pt-br/Img/slack_settings.png)
2. Em Conectividade do Slack, selecione Adicionar cliente OAuth.
3. Adicione a ID do cliente, o segredo do cliente e a URL de redirecionamento do administrador da área de trabalho do Slack e selecione Adicionar cliente OAuth na caixa de diálogo.
4. O tipo de conexão e a ID do cliente serão exibidos na tabela.

### Etapa 3: finalizar a conexão

**Administrador do Tableau Server:**

Quando o cliente OAuth é adicionado à Conectividade Slack:

1. Selecione **Conectar ao Slack**.
2. Siga o prompt para entrar na sua área de trabalho do Slack.
3. Selecione **Permitir** para dar ao seu site do Tableau acesso à área de trabalho do Slack.

O site do Tableau e a área de trabalho do Slack agora estão conectados. Na área de trabalho do Slack, os usuários licenciados do Tableau podem receber notificações do Slack quando alguém compartilha o conteúdo do Tableau, quando um alerta baseado em dados é disparado ou quando alguém é @mencionado em um comentário em uma exibição ou pasta de trabalho.

## Desconectar um site do Tableau do Slack

Como administrador do site, você pode desconectar um site do Tableau de uma área de trabalho do Slack selecionando **Desconectar do Slack** na guia **Integrações** das configurações do site. Os usuários continuarão a receber notificações por algum tempo. As informações do cliente OAuth que você adicionou na Etapa 2 são retidas e podem ser usadas para se conectar a um novo espaço de trabalho, se necessário.

Como usuário do Slack, você pode se desconectar dele selecionando **Desconectar do Tableau** na **Página inicial** guia no aplicativo Tableau para Slack.

## Atualizar o aplicativo Tableau para Slack

Quando uma nova versão do aplicativo Tableau para Slack estiver disponível, a Tableau recomenda atualizar o aplicativo para manter o desempenho do aplicativo e usar novos recursos.

Para atualizar o aplicativo Tableau para Slack:

1. Na página **Configurações** do seu site, selecione a guia **Integrações**.  
    ![Guia Integrações nas configurações do site do Tableau](/tableau/current/pt-br/server-linux/pt-br/Img/slack_settings.png)
2. Em **Conectividade do Slack**, selecione **Conectar ao Slack**.
3. Selecione **Atualizar**.

**Observação:** as atualizações de aplicativos aplicadas por qualquer administrador do Tableau afetam todos os sites do Tableau conectados ao mesmo espaço de trabalho.

## Solução de problemas o aplicativo Tableau para Slack

É uma prática recomendada [Gerenciar aprovações de aplicativos para seu espaço de trabalho do Slack](https://slack.com/help/articles/222386767-Manage-app-approval-for-your-workspace). No entanto, se seu espaço de trabalho do Slack permitir que usuários que não são administradores removam aplicativos, é possível que um usuário possa remover o aplicativo Tableau para Slack do site. Nesse cenário, outros usuários verão o aplicativo Tableau para Slack, mas seus recursos não funcionarão como esperado. Para resolver esse problema, peça ao administrador do Slack para desinstalar e reinstalar o aplicativo Tableau para Slack. Em seguida, peça ao seu administrador que siga as etapas para conectar o Slack ao seu site do Tableau.

Se a visualização do link do Tableau não aparecer no Slack, confirme se o token **files:read** permite **Bots** no aplicativo do Tableau em [Escopos de permissões do Slack](https://api.slack.com/scopes).