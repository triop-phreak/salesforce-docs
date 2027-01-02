---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75fa25c555efe6c950740234a92df4f14462daa0fa29ad6db4a5f18a17fe18fe
title: Atualização de dados ou pausa de atualizações automáticas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fe9306b425d7d2894382091a53324526e472ece82005a7069863c4947ed6817
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Atualização de dados ou pausa de atualizações automáticas

O Tableau Server e o Tableau Cloud permitem controlar como as exibições interagem com as fontes de dados para manter os dados atualizados e melhorar o desempenho.

## Atualizar dados

Se a fonte de dados tiver sido alterada (por exemplo, com novos campos, nomes de campo ou valores de dados), a exibição refletirá as alterações da próxima vez que você carregar a página. Para atualizar dados manualmente enquanto você interage com uma exibição, como executar várias ações ao mesmo tempo sem atualizar entre cada uma, clique no ícone de atualização na barra de ferramentas.

![Ícone Atualizar extração.](/tableau/current/pt-br/pro/desktop/pt-br/Img/refreshdata1_92.png)

Quando você atualiza os dados, o Tableau Server e o Tableau Cloud limpam qualquer cache que possa existir e recuperam os dados mais recentes da fonte de dados. Se você estiver trabalhando com uma exibição complexa ou uma fonte de dados grande, a atualização dos dados pode demorar um longo tempo.

## Pausar atualizações automáticas

Conforme você interage com a exibição, às vezes, o servidor precisa consultar a fonte de dados para atualizar a exibição. Para interromper temporariamente as atualizações, com o objetivo de interagir mais rapidamente com uma exibição, clique no ícone de pausa na barra de ferramentas.

![Ícone Atualização de fonte de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/pause1_92.png)

Clique no ícone de retomar para consultar automaticamente a fonte de dados, conforme necessário.

![Ícone Reprodução de fonte de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/pause2_92.png)

## Parar ações de longa duração

Quando uma interação demora muito para carregar, aparece uma caixa de diálogo que permite interromper a ação. Se você parar, a visualização entrará em um estado suspenso semelhante à pausa das atualizações automáticas.

Depois de interromper uma ação, você pode optar por:

- Cancelar a ação e retorne ao estado anterior. Para fazer isso, use o botão **Desfazer** na barra de ferramentas.
- Permita que a ação termine. Para fazer isso, use o botão **Retomar atualizações automáticas** na barra de ferramentas.
- Continue trabalhando, mas sem atualizar a visualização. O comportamento é o mesmo que pausar as atualizações automáticas. Quando estiver pronto para atualizar a visualização, use o botão **Retomar atualizações automáticas** na barra de ferramentas.

Ao retomar as atualizações automáticas, saiba que pode demorar um pouco para concluir a ação.