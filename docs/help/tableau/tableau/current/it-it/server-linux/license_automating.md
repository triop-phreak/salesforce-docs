---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a7b20c1b29412cc74591ee7bbe407d73455fec6c5808c32e33c15d5313338de
title: Automatizzare le attività di gestione licenze
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bf020e725c9042d9ed71c799cb2e24e1d51977f0befbacd05953eb96955b2af
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passa al contenuto principale](#main-content)

# Automatizzare le attività di gestione licenze

Puoi utilizzare `[tsm licenses](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm)` per eseguire attività di gestione delle licenze come l’attivazione o la disattivazione di un codice prodotto di Tableau Server online oppure offline e l’ottenimento dei file associati per l’attivazione o la disattivazione offline.Tuttavia, Tableau Server deve essere già distribuito e configurato.Puoi automatizzare queste attività di gestione delle licenze utilizzando l’[API di Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/it-it/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`