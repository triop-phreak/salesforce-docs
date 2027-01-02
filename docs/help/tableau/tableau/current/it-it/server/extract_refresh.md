---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30afeaa744926e13516a76c1efae701c86b4640a39930b8c5ee8a77a4dd62e3f
title: Automatizzare le attività di aggiornamento
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/it-it/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0272e32ba677229c78cd1fdeef0785165f4a6a0571558a199fe19c139605ad13
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Automatizzare le attività di aggiornamento

Puoi associare le attività di aggiornamento delle estrazioni con pianificazioni di Tableau Server per automatizzare tali attività. Puoi anche automatizzare gli aggiornamenti delle estrazioni usando tabcmd, una riga di comando che puoi scaricare e usare con Tableau Server. In particolare, puoi usare il comando `refreshextracts` insieme ad altri comandi nel tuo script. Ad esempio:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Nota:** quando un aggiornamento di estrazione viene eseguito su estrazioni create in Tableau 10.4 e precedenti (cioè, un’estrazione .tde), queste vengono aggiornate automaticamente al formato .hyper. Anche se ci sono molti vantaggi nell’aggiornare un’estrazione a un formato .hyper, gli utenti non saranno in grado di aprirla con le versioni precedenti di Tableau Desktop. Per maggiori informazioni, consulta [Upgrade delle estrazioni al formato .hyper](https://help.tableau.com/current/server/it-it/extracting_upgrade.htm). 

## Note

- Il sottointervallo viene convertito automaticamente nell’ora UTC. Negli ambienti che utilizzano fusi orari diversi da quello UTC, configura il sottointervallo in base all’ora UTC.

Per informazioni sul download dell’utilità tabcmd, consulta [tabcmd](https://help.tableau.com/current/server/it-it/tabcmd.htm).