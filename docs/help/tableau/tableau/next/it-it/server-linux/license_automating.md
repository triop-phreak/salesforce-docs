---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b34208c369f8ef9bfb1371d98677be8fdef6b0858fa858f0c85b991064cc5381
title: Automatizzare le attività di gestione licenze
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65d2ec975d9702bd517733f1aaa4d44b42b860ed1c25812b788d38b4b3b13e4c
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passa al contenuto principale](#main-content)

# Automatizzare le attività di gestione licenze

Puoi utilizzare `[tsm licenses](https://help.tableau.com/v0.0/server-linux/it-it/cli_licenses_tsm.htm)` per eseguire attività di gestione delle licenze come l’attivazione o la disattivazione di un codice prodotto di Tableau Server online oppure offline e l’ottenimento dei file associati per l’attivazione o la disattivazione offline.Tuttavia, Tableau Server deve essere già distribuito e configurato.Puoi automatizzare queste attività di gestione delle licenze utilizzando l’[API di Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/it-it/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`