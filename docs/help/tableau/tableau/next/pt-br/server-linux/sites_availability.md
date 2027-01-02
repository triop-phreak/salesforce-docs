---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7281bd9b3dbfa107a743c088fdf1552b0bae5b62a6c249358ee6946ed1d4efc
title: Disponibilidade de site
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cc60274ccbd015947f85af113c8f278f831f3c82e579d48b21749dfec661b26
description: Activate or suspend a Tableau Server site.
---
[Pular para o conteúdo principal](#main-content)

# Disponibilidade de site

Um site pode ser suspendido ou bloqueado devido a uma importação de site malsucedida, ou porque um administrador de servidor escolheu suspendê-lo por um período de tempo.

Quando um site é suspenso, somente o administrador de servidor pode ativar o site para disponibilizá-lo novamente.

**Observação**: se um site for bloqueado e você não puder acessar a página Sites pela interface do servidor, use o comando [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/pt-br/cli_sites_tsm.htm#TSMUnlock) para alterar o estado para ativo.

## Para ativar ou suspender um site

1. No menu do site, clique em Gerenciar todos os sites e, em seguida, clique em Sites.
2. Selecione o site e, em seguida, selecione Ações > Ativar ou Suspender.
    
    ![Uma lista de sites do Tableau com um menu suspenso aberto, com a ação “Ativar...” selecionada.](/tableau/next/pt-br/server-linux/pt-br/Img/sites_activate.png)