---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0012d53228bdf52f23e664a4dee56fde965bf8c8f310706ee28d84d9be5ea2c
title: Automatizar tarefas de atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/pt-br/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb014f1643dde0f0b3014d506c190cb0099f78decd86c1dce98b634d372baad7
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Automatizar tarefas de atualização

Você pode associar tarefas de atualização de extração a agendas no Tableau Server para automatizar a atualização de extrações. Você também pode automatizar as atualizações da extração usando o tabcmd, um utilitário de linha de comando que você pode baixar para uso com o Tableau Server. Em particular, você pode usar o comando `refreshextracts` em combinação com outros comandos em seu próprio script. Por exemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Observação:** quando uma atualização é executada em extrações criadas no Tableau 10.4 e versões anteriores (ou seja, em extrações .tde), elas são atualizadas automaticamente para o formato .hyper. Embora existam diversos benefícios em atualizar para uma extração .hyper, não será possível abrir a extração usando as versões anteriores do Tableau Desktop. Para obter mais informações, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/current/server/pt-br/extracting_upgrade.htm). 

## Observações

- O subintervalo é convertido automaticamente em UTC. Em ambientes que usam fusos horários diferentes de UTC, configure o subintervalo com base no UTC.

Para obter informações sobre o download do utilitário tabcmd, consulte [tabcmd](https://help.tableau.com/current/server/pt-br/tabcmd.htm).