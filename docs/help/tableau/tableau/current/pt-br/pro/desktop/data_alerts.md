---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f09ba7e980f7a7d0eb2617c0cc7c6b3c2b2487a5b35f702e50dd67332da442d
title: Enviar alertas acionados por dados no Tableau Cloud ou no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/data_alerts.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/data_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e835b76c8abac3fcc7651d78c7beceef1581dd06cf205fb97a65192ca59856b
description: Create and manage data-driven alerts that notify people when data crosses thresholds.
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Enviar alertas acionados por dados no Tableau Cloud ou no Tableau Server

Quando os dados alcançam limites importantes para a empresa, os alertas orientados por dados enviam automaticamente notificações às pessoas especificadas. Os alertas de dados podem ser enviados como um e-mail ou como uma notificação em seu site do Tableau ou em um espaço de trabalho Slack conectado por meio do aplicativo Tableau para Slack. É possível definir alertas nos painéis e nas exibições, mas não nos pontos da história.

Para gráficos com base em tempo, use [filtros de datas relativas](https://help.tableau.com/current/pro/desktop/pt-br/filtering.htm#Filter) para que as pessoas recebam alertas automáticos quando novos dados aparecerem. Se não for o dono do conteúdo, peça ao autor para fazer essa alteração.

## Criar um alerta orientado por dados

1. Selecione um eixo numérico contínuo de qualquer gráfico que não seja um gráfico de Gantt ou mapa. (Compartimentos numéricos e eixos numéricos discretos não são compatíveis.)
2. Selecione Criar no painel lateral Alertas.
3. Na exibição, uma linha vermelha marca o limite em relação aos dados atuais.
    
    ![A caixa de diálogo Criar alerta, com campos para configurar alertas e uma caixa de seleção para tornar os alertas visíveis para outras pessoas. Os campos incluem Condição, Limite, Assunto, Quando a condição for verdadeira, enviar alerta e Destinatários.](/tableau/current/pt-br/pro/desktop/pt-br/Img/alert_dialog_small.png)
4. Especifique o assunto, o agendamento e os destinatários do e-mail. Selecione Tornar visível para outros usuários se quiser que outros usuários vejam seu alerta e se adicionem a ele. Para obter mais informações, consulte [Adicionar você mesmo a um alerta existente](#Add).
5. Clique em Criar alerta.

## Adicionar você mesmo a um alerta existente

Qualquer pessoa com acesso a uma exibição pode ver alertas criados por outros usuários. Selecione o alerta para ver seus detalhes, incluindo seu limite, agenda e frequência de notificação. Adicione você mesmo ao alerta, selecionando Adicionar.

![Botão Adicionar destacado ao lado do alerta de dados do painel um.](/tableau/current/pt-br/pro/desktop/pt-br/Img/alert-addme.png)

## Gerenciar alertas orientados por dados

É possível gerenciar os alertas na área [Meu conteúdo](https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm#YourContent) das páginas da Web do Tableau, porém é mais rápido fazer isso diretamente dos e-mails de alerta. Clique nos links abaixo da imagem para gerenciar todos os alertas ou adicione ou remova seu nome do alerta enviado por e-mail. Se você for o proprietário do alerta, clique em Editar este alerta para alterar configurações de alerta, como limite, agendamento e destinatários.

**Dica:** para adicionar destinatários a um alerta no qual você não é proprietário, encaminhe um e-mail de alerta e peça que as pessoas cliquem em Adicionar-me a este alerta ou selecionem Adicionar-me no painel lateral Alerta.

![Um e-mail de alerta com opções destacadas para gerenciar alertas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/alert_email.png)

Se você for um proprietário de um alerta, também poderá gerenciá-lo pelo menu Ações no painel lateral Alertas do painel ou da exibição.

## Gerenciar suas notificações de alerta

Você pode receber notificações baseadas em dados como e-mails, em seu site do Tableau e em um espaço de trabalho Slack conectado por meio do aplicativo Tableau for Slack. Para obter mais informações, consulte [Alterar configurações de notificação](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm#change-notification-settings) e [Ver notificações do Tableau no Slack](https://help.tableau.com/current/pro/desktop/pt-br/slack_tableau.htm) .

## Corrigir falhas de alertas

Os alertas podem falhar, às vezes, geralmente por essas razões:

- Problemas temporários de conectividade. Neste caso, o alerta se reparará sozinho.
- Uma fonte de dados foi removida
- As credenciais para os dados expiraram
- A pasta de trabalho ou planilha na qual o alerta foi criado foi removida.

Se um alerta falhar, você receberá um e-mail de notificação que lhe dirá qual alerta falhou e quando, com um link para o seu site de modo a resolver o problema.

Para consertar um alerta em falha, se você for o proprietário do alerta, clique em Editar este alerta para alterar configurações de alerta, como limite, agendamento e destinatários. Um aviso aparecerá para lhe informar se a pasta de trabalho ou a planilha na qual o alerta foi criado foi removida.

Você receberá um e-mail de notificação quando o alerta estiver funcionando novamente.

## Retomar ou excluir alertas suspensos

Se um alerta falhar muitas vezes, você receberá uma notificação por e-mail informando que ele foi suspenso. Há algumas maneiras de retomar um alerta suspenso se você for o proprietário ou o administrador:

- Na área Meu conteúdo das páginas na Web do Tableau, um ícone é exibido na coluna Última verificação para indicar que o alerta foi suspenso. Selecione ... > Retomar alerta para retomar o alerta.
- Clique em **Retomar alerta** no e-mail de notificação para retomar o alerta. Uma notificação permitirá que você retome o alerta ou indicará que a exibição foi alterada e o alerta deve ser excluído.

Você receberá um e-mail de notificação quando o alerta estiver funcionando novamente.