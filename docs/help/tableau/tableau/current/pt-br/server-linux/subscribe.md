---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7da235d4fe6dc2d8008b50028045ee8ae141e9edd5d6ac952722a3f119bf3c7
title: Configurar um site para assinaturas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/subscribe.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/subscribe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d1e96fcbb3e14adb7e29954e477b0a6860f1c7de8c080770bc0b7098457f963
description: Set up a Tableau Server site for view and workbook subscriptions.
---
[Pular para o conteúdo principal](#main-content)

# Configurar um site para assinaturas

Quando os usuários inscrevem-se em uma pasta de trabalho ou exibição, um instantâneo da exibição é enviado por e-mail para eles de forma agendada, para que possam ter acesso às atualizações mais recentes sem precisar fazer logon no Tableau Server. Administradores, líderes de projeto com funções de site adequadas e proprietários de conteúdo têm a opção de inscrever outros usuários nas pastas de trabalho e exibições. Para obter mais informações, consulte [Inscrever-se em exibições.](https://help.tableau.com/current/pro/desktop/pt-br/subscribe_user.htm)

**Observação:** para criar e receber assinaturas, os usuários precisam ter acesso a bancos de dados e exibições relacionados. [Consulte esta lista de requisitos](https://help.tableau.com/current/server-linux/pt-br/subscribe_alert_access.htm) para obter detalhes.

Procurando o Tableau Server no Windows? Consulte [Configurar um servidor para inscrições](https://help.tableau.com/current/server/pt-br/subscribe.htm "Abre o tópico em uma nova guia do navegador").

## Pré-requisitos: configurar o servidor para enviar e-mails de assinatura

Antes que possa ativar assinaturas para um site, você precisa concluir as etapas para ativar assinaturas no servidor. Siga as etapas destes tópicos para configurar assinaturas no servidor.

1. [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/config_smtp.htm)
2. [Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm)

## Habilitar assinaturas

Depois de configurar as notificações de eventos SMTP e de servidor, você pode habilitar as assinaturas.

Para habilitar assinaturas:

1. Entre no Tableau Server como administrador do servidor.
2. Acesse a guia Geral da página Configurações para o site que deseja configurar para assinaturas:
    
    - Se você tiver um único site, na navegação lateral, clique em Configurações e Geral.
    - Se você tiver vários sites, selecione o site que deseja configurar e clique em Configurações e Geral.
3. Role até Assinaturas e selecione as opções de assinatura para os usuários.
    
    **Observação:** as opções de assinatura só são visíveis após o administrador do TSM ativar a opção de configuração em todo o servidor, Permitir que os usuários recebam e-mail para exibições nas quais se inscreveram. Para obter detalhes, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm).
    
    1. Selecione Permitir que usuários assinem pastas de trabalho e exibições
    2. (Opcional) Para permitir que os proprietários de conteúdo assinem outros usuários em seu conteúdo, selecione Permitir que os proprietários de conteúdo assinem outros usuários.
    3. (Opcional) Para permitir que os usuários incluam anexos a suas assinaturas, selecione Permitir que os usuários adicionem anexos a pastas de trabalho e exibições assinadas. Esta opção não estará disponível se o administrador do tsm não tiver habilitados anexos no TSM. Para obter detalhes, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm).
4. (Opcional) Desça até Configurações de e-mail.
    
    1. Digite um Endereço de e-mail de que será exibido como o endereço “De” nas mensagens de e-mail.
    2. Digite um Rodapé de e-mail para mensagens de e-mail.
        
        O rodapé da mensagem e o endereço "De" e um rodapé de mensagem também são usados em e-mails para [alertas orientados por dados](https://help.tableau.com/current/server-linux/pt-br/data_alerts_admin.htm).
5. (Opcional) Role até Rótulos de dados de alta visibilidade em assinaturas de exibição e de pasta de trabalho e selecione Incluir avisos de qualidade de alta visibilidade e rótulos de confidencialidade de alta visibilidade em e-mails de exibição e assinatura de pasta de trabalho. (Em versões anteriores: role até Avisos de qualidade de dados em assinaturas e selecione Incluir avisos de qualidade de dados em e-mails de assinatura .)
    
    **Observação:** os avisos de qualidade de dados em e-mails de assinatura só são visíveis quando o Tableau Catalog está habilitado. Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/server-linux/pt-br/dm_catalog_enable.htm).
6. Clique em Salvar.

Para especificar as agendas de inscrição disponíveis para os usuários, consulte [Criar ou modificar uma agenda](https://help.tableau.com/current/server-linux/pt-br/schedule_manage_create.htm).

## Testar inscrições em um site

1. [Inscreva-se em uma exibição](https://help.tableau.com/current/pro/desktop/pt-br/subscribe_user.htm).
2. No site com a assinatura que deseja testar, na navegação lateral, clique em Agendas.
3. Selecione a agenda escolhida para a inscrição e, em seguida, clique em Ações > Executar agora.
    
    Um instantâneo da exibição deve ser enviado por e-mail dentro de 10 minutos. Se tiver um problema, consulte [Solucionar problemas de assinaturas](https://help.tableau.com/current/server-linux/pt-br/subscribe_trouble.htm).
    
    ![Um e-mail com uma visualização do Tableau que o usuário assinou.](/tableau/current/pt-br/server-linux/pt-br/Img/subscribe_content_4.png)

## Gerenciar todas as inscrições do usuário

1. Na navegação lateral, clique em Tarefas e, em seguida, em Assinaturas.
    
    Todas as inscrições do usuário para o site atual são exibidas, incluindo informações como nome do assinante, nome de exibição e agendamento de entrega.
2. Selecione qualquer inscrição que deseja atualizar. No menu Ações, selecione Alterar agenda, Alterar assunto, Alterar o modo de exibição vazio ou Cancelar inscrição.
    
    (A opção de exibição vazia envia e-mails das incrições apenas quando existem dados em uma exibição. É uma boa opção para alertas de alta prioridade).

## Assinaturas suspensas

Por padrão, uma assinatura é suspensa depois de 5 falhas consecutivas e resulta no cancelamento de envio dos e-mails de assinatura. Para alterar o número limite de falhas de assinatura que podem ocorrer antes de serem suspensas, use a opção do tsm configuration set, backgrounder.subscription\_failure\_threshold\_for\_run\_prevention. Isso define o limite do número de falhas de assinatura consecutivas necessárias antes de suspender a assinatura. Esta é uma configuração em todo o servidor.

Somente administradores de servidor podem configurar o número limite de falhas na assinatura antes que uma assinatura seja suspensa.

Os administradores de servidor podem optar por receber notificações por e-mail quando uma assinatura for suspensa. Faça isso ao acessar **Configurações da minha conta -> Notificações de assinatura**. Esta configuração está a nível de site, de forma que deve ser configurada para site separadamente.

### Retomar assinaturas suspensas

Se uma assinatura falhar mais de cinco vezes, você receberá uma notificação por e-mail informando que a assinatura foi suspensa. Há algumas maneiras de retomar uma assinatura suspensa se você for o proprietário ou o administrador:

- Na área **Meu conteúdo** das páginas na Web do Tableau, aparece um ícone na coluna Última atualização para indicar que a assinatura está suspensa. **Selecione ... > Retomar assinatura** para retomar.
- Na guia **Assinaturas** da pasta de trabalho afetada, aparece um ícone na coluna de última atualização para indicar que a assinatura está suspensa. **Selecione ... > Retomar assinatura** para retomar.
- Na guia **Assinaturas**, em **Tarefas**, aparece um ícone na coluna de última atualização para indicar que a assinatura está suspensa. **Selecione ... > Retomar assinatura** para retomar (somente administradores de servidor).

Quando uma assinatura é retomada, a contagem de falha de alerta retorna a zero. A próxima avaliação da assinatura ocorrerá no próximo horário de avaliação agendado.

## Consulte também

[Assinar exibições](https://help.tableau.com/current/pro/desktop/pt-br/subscribe_user.htm) na Ajuda do Tableau Desktop e da Criação na Web.

[Administração no nível do projeto](https://help.tableau.com/current/server-linux/pt-br/projects.htm#project-admin) para saber quais funções de site permitem recursos completos de líder de projeto.