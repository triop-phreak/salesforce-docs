---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3ad6579ba013b7013d01edb115f351fe2b0496b8c7d763e9d7864751e143a93
title: Automatizar tarefas de atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4a023c2abafc0ab55c31383a7a8984561c7f5043663efadce80e24825bdbc5e
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Automatizar tarefas de atualização

Você pode associar tarefas de atualização de extração a agendas no Tableau Server para automatizar a atualização de extrações. Você também pode automatizar as atualizações da extração usando o tabcmd, um utilitário de linha de comando que você pode baixar para uso com o Tableau Server. Em particular, você pode usar o comando `refreshextracts` em combinação com outros comandos em seu próprio script. Por exemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Observação:** quando uma atualização é executada em extrações criadas no Tableau 10.4 e versões anteriores (ou seja, em extrações .tde), elas são atualizadas automaticamente para o formato .hyper. Embora existam diversos benefícios em atualizar para uma extração .hyper, não será possível abrir a extração usando as versões anteriores do Tableau Desktop. Para obter mais informações, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/current/server-linux/pt-br/extracting_upgrade.htm). 

## Observações

- O subintervalo é convertido automaticamente em UTC. Em ambientes que usam fusos horários diferentes de UTC, configure o subintervalo com base no UTC.

Para obter informações sobre o download do utilitário tabcmd, consulte [tabcmd](https://help.tableau.com/current/server-linux/pt-br/tabcmd.htm).