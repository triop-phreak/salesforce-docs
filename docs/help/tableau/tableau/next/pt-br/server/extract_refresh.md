---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 441d9e33acc80e65bbc6a5e25dffe43131019aeab4a557579b5879a11eccb119
title: Automatizar tarefas de atualização
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 269a98c0b6c71db74e94e8ec95d1f850c02808ece3a1bbd4b642dca36c1c7494
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Automatizar tarefas de atualização

Você pode associar tarefas de atualização de extração a agendas no Tableau Server para automatizar a atualização de extrações. Você também pode automatizar as atualizações da extração usando o tabcmd, um utilitário de linha de comando que você pode baixar para uso com o Tableau Server. Em particular, você pode usar o comando `refreshextracts` em combinação com outros comandos em seu próprio script. Por exemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Observação:** quando uma atualização é executada em extrações criadas no Tableau 10.4 e versões anteriores (ou seja, em extrações .tde), elas são atualizadas automaticamente para o formato .hyper. Embora existam diversos benefícios em atualizar para uma extração .hyper, não será possível abrir a extração usando as versões anteriores do Tableau Desktop. Para obter mais informações, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/v0.0/server/pt-br/extracting_upgrade.htm). 

## Observações

- O subintervalo é convertido automaticamente em UTC. Em ambientes que usam fusos horários diferentes de UTC, configure o subintervalo com base no UTC.

Para obter informações sobre o download do utilitário tabcmd, consulte [tabcmd](https://help.tableau.com/v0.0/server/pt-br/tabcmd.htm).