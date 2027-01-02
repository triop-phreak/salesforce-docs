---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a1cb4b6d4e7182f240d5ab8ec9adf5d9b34e2a3393e919f5490565a02ab8eef
title: Solução de problemas do backup do Tableau Services Manager (TSM)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 734f6a404546564150c0d64b8ffd2a07bfcfed17861faf7c4b5c37d8773e6169
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Solução de problemas do backup do Tableau Services Manager (TSM)

## O backup não é iniciado porque os serviços não começam

Ao fazer um backup do Tableau Server, uma das primeiras etapas tomadas é confirmar que os principais serviços estão em execução e, se não estiverem, iniciá-los. Se esses serviços não puderem ser iniciados:

- Repositório ativo
- Armazenamento de arquivo
- Controlador do cluster

ocorrerá falha em qualquer tentativa de fazer backup do Tableau Server com um dos seguintes erros:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Para fazer o backup do Tableau Server com sucesso, verifique se esses processos podem ser iniciados.