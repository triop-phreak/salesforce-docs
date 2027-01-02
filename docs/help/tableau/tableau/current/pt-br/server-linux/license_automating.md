---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 277bca6bb22b5234757849c8b79b02ebb165913a77ff29bac923df9dbe611991
title: Automatizar tarefas de licenciamento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79bac0b81ecae560d49fd8243bb83386fb54e6963fed7283cfbc1db9d2d2add3
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Pular para o conteúdo principal](#main-content)

# Automatizar tarefas de licenciamento

É possível usar `[tsm licenses](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm)` para executar tarefas de licenciamento, como ativar ou desativar uma chave do produto do Tableau Server on-line ou off-line e obter arquivos relacionados para ativação ou desativação off-line.No entanto, Tableau Server já deve estar implantado e configurado.Automatize essas tarefas de licenciamento usando a [API do Gerenciador de serviços do Tableau](http://onlinehelp.tableau.com/v0.0/api/tsm_api/pt-br/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`