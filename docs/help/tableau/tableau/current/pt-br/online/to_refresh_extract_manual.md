---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01c0dfd2d9fe24350b757f57f64f39ede15f8fe5f503ccd1c0867177869ba66c
title: Iniciar uma tarefa de atualização manualmente
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ccc63c3e2ef92fbacc68449fd5001658d56fda2401c7e2df8474c724a6e7768
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Pular para o conteúdo principal](#main-content)

# Iniciar uma tarefa de atualização manualmente

É possível criar tarefas de atualização de dados hospedados na maioria dos provedores de dados em nuvem diretamente no Tableau Cloud. É possível executar uma atualização por meio do Tableau Bridge para fontes de dados lá definidas.

Se uma fonte de dados tiver agendas de atualização, a execução da atualização manual não afetará a agenda.

## Executar uma atualização no Tableau Cloud

1. Entrar no site do Tableau Cloud no qual a fonte de dados está publicada.
2. Na página de Fontes de dados, selecione o ícone Mais ações (…) próximo à fonte de dados que você deseja atualizar e selecione Atualizar extrações agora no menu.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/data_source_refresh_manual_221x707.png)
3. Em Atualizar extrações agora, clique em Atualização incremental ou Atualização completa.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/data_source_refresh_now_617x132.png)

Atualização incremental

Essa opção busca e anexa apenas os novos dados à extração, o que reduz o tempo de download.

Atualização completa

Essa opção recria toda a extração de dados do zero, o que pode demorar mais e ser caro no banco de dados.

**Observação:** pra fontes de dados com atualizações agendadas, os administradores de site podem iniciar uma atualização no menu Ações na página Tarefas > Extrair atualizações.

## Executar uma atualização no cliente do Tableau Bridge

Abra o Tableau Bridge usando a bandeja de sistema do Windows e selecione o ícone Executar agora (![](/tableau/current/pt-br/online/pt-br/Img/to_sync_runnow_icon.png)) para a fonte de dados.