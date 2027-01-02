---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: addaf93c12f750707c0c8dc621d06f276f00490b4a8a57a333cb27b7bb5c9334
title: Disponibilidade de site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46f367ccbba37a34821d424b11d4d1ee131ecfc1d424ae0d7898a4c1f05bea94
description: Activate or suspend a Tableau Server site.
---
[Pular para o conteúdo principal](#main-content)

# Disponibilidade de site

Um site pode ser suspendido ou bloqueado devido a uma importação de site malsucedida, ou porque um administrador de servidor escolheu suspendê-lo por um período de tempo.

Quando um site é suspenso, somente o administrador de servidor pode ativar o site para disponibilizá-lo novamente.

**Observação**: se um site for bloqueado e você não puder acessar a página Sites pela interface do servidor, use o comando [tsm sites unlock](https://help.tableau.com/current/server-linux/pt-br/cli_sites_tsm.htm#TSMUnlock) para alterar o estado para ativo.

## Para ativar ou suspender um site

1. No menu do site, clique em Gerenciar todos os sites e, em seguida, clique em Sites.
2. Selecione o site e, em seguida, selecione Ações > Ativar ou Suspender.
    
    ![Uma lista de sites do Tableau com um menu suspenso aberto, com a ação “Ativar...” selecionada.](/tableau/current/pt-br/server-linux/pt-br/Img/sites_activate.png)