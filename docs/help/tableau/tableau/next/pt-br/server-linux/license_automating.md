---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fb903b496b62fe1635424f17d878dab71ed3a3cc311732fbd9546958e0bb6e6
title: Automatizar tarefas de licenciamento
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4915fd326eb715cb92408a059547fd23104139ca4125cb4fda7de23506f0fd3e
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Pular para o conteúdo principal](#main-content)

# Automatizar tarefas de licenciamento

É possível usar `[tsm licenses](https://help.tableau.com/v0.0/server-linux/pt-br/cli_licenses_tsm.htm)` para executar tarefas de licenciamento, como ativar ou desativar uma chave do produto do Tableau Server on-line ou off-line e obter arquivos relacionados para ativação ou desativação off-line.No entanto, Tableau Server já deve estar implantado e configurado.Automatize essas tarefas de licenciamento usando a [API do Gerenciador de serviços do Tableau](http://onlinehelp.tableau.com/v0.0/api/tsm_api/pt-br/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`