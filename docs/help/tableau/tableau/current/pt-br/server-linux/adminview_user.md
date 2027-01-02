---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8df9900fa2a981b6454d22cf4320b64cfad4ec3942616dff71a87968cb7fe1d
title: Ações por usuário específico
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b46b90f2cfd28cccb1df1b612daf9c06ce298b4337bd6f34c8515f63e5ecbd6
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Ações por usuário específico

A exibição Ações por usuário específico oferece o insight sobre como cada usuário trabalha na instalação do Tableau Server. É possível filtrar a exibição por nome de usuário, ações e intervalo de tempo. Os administradores do servidor em instalações de vários sites podem filtrar por site.

![A visualização exibe as ações do servidor de um usuário na semana passada, com linhas distintas para cada tipo de ação, incluindo acesso e interações, publicação e downloads e assinaturas.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_user_specific.png)

Até três grupos separadores de linhas de tempo mostram como um usuário selecionado está usando o Tableau Server em um intervalo de tempo que você especifica (o padrão é os últimos 7 dias). Se nenhuma ação for selecionada para um determinado grupo, ou se não houver ação, esse grupo não é exibido. Estes são os possíveis grupos:

- Acesso e interações − Mostra sua atividade de entrada (logon), o acesso à exibição e o uso da fonte de dados. Isso significa qualquer interação com uma Fonte de dados pelo usuário selecionado, incluindo atualizações de extração agendadas por esse usuário ou o acesso a uma pasta de trabalho associada a essa fonte de dados.
- Publicar e baixar − Mostra as publicações e downloads de fluxos, pastas de trabalho e fontes de dados.
- Assinaturas − Mostra contagens de e-mails de assinatura enviados para pastas de trabalho e exibições. Também mostra as contagens das execuções de fluxo.

Um gráfico de barras na parte inferior da exibição mostra quais itens o usuário selecionado está usando.

Use a legenda na parte inferior para visualizar um subconjunto das ações exibidas. Clique em uma única ação para destacar a linha de ação ou **Ctrl + Clique** em várias ações para destacar mais de uma. Para desmarcar a seleção e exibir todas as ações selecionadas, clique em qualquer ação na legenda.