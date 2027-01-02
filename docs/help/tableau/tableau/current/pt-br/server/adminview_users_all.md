---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a421407cad50f29e8a31ac2e84d876d495035d20139e77c04eaf7b4aafda2514
title: Ações por todos os usuários
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server/pt-br/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 280b55a5d4f91cdf5669c9cb0ba4d506d148794a41f578891403516e037b66e4
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Ações por todos os usuários

As Ações por todos os usuários fornece o insight sobre como a instalação do Tableau Server é usada. É possível filtrar a exibição por ações e intervalo de tempo. Os administradores de servidor podem filtrar por site. A contagem de Usuários totais mostra o número de usuários que realizaram uma ação. Este valor não é afetado por filtros. A contagem de Usuários ativos mostra o número de usuários ativos que realizaram uma das ações selecionadas.

![Um gráfico de linhas exibe as ações realizadas pelos usuários em um servidor ao longo de um período de sete dias.](/tableau/current/pt-br/server/pt-br/Img/adminview_user_access.png)

Até três grupos separadores de linhas de tempo mostram como os usuários estão usando o Tableau Serverem um intervalo de tempo que você especifica (o padrão é os últimos 7 dias). Se nenhuma ação for selecionada para um determinado grupo, esse grupo não é exibido. Estes são os possíveis grupos:

- Acesso e interações − Mostra sua atividade de entrada (logon), o acesso à exibição e o uso da fonte de dados.
- Publicar e baixar − Mostra as publicações e downloads de fluxos, pastas de trabalho e fontes de dados.
- Assinaturas − Mostra contagens de e-mails de assinatura enviados para pastas de trabalho e exibições. Também mostra as contagens das execuções de fluxo.

Use a legenda na parte inferior para visualizar um subconjunto das ações exibidas. Clique em uma única ação para destacar a linha de ação ou **Ctrl + Clique** em várias ações para destacar mais de uma. Para desmarcar a seleção e exibir todas as ações selecionadas, clique em qualquer ação na legenda.