---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 820cbc9417e45bc5ab66e929da5f32d84106d006559f81955d81f11e270b709a
title: Disponibilidade de site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/pt-br/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2a78b399d9238cb22506fa81b0e93b25414ab19047d7eec59055b1078782059
description: Activate or suspend a Tableau Server site.
---
[Pular para o conteúdo principal](#main-content)

# Disponibilidade de site

Um site pode ser suspendido ou bloqueado devido a uma importação de site malsucedida, ou porque um administrador de servidor escolheu suspendê-lo por um período de tempo.

Quando um site é suspenso, somente o administrador de servidor pode ativar o site para disponibilizá-lo novamente.

**Observação**: se um site for bloqueado e você não puder acessar a página Sites pela interface do servidor, use o comando [tsm sites unlock](https://help.tableau.com/current/server/pt-br/cli_sites_tsm.htm#TSMUnlock) para alterar o estado para ativo.

## Para ativar ou suspender um site

1. No menu do site, clique em Gerenciar todos os sites e, em seguida, clique em Sites.
2. Selecione o site e, em seguida, selecione Ações > Ativar ou Suspender.
    
    ![Uma lista de sites do Tableau com um menu suspenso aberto, com a ação “Ativar...” selecionada.](/tableau/current/pt-br/server/pt-br/Img/sites_activate.png)