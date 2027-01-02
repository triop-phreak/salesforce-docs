---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79afb316bb80754b7927f25e8e9a4569a3bf5751376bcb5f1c3bc99368abc562
title: Risoluzione problemi Esegui come utente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/it-it/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0838f352084a55721573adb0d3eed2dee36e38e01e6ed5a393b68844ac57ff6
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Risoluzione problemi Esegui come utente

Come illustrato nell’argomento [Account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm), Tableau Server richiede l’accesso come amministratore al computer in cui è installato. Pertanto, quando aggiorni l’account servizio Esegui come, un processo in background configurerà le autorizzazioni sul computer Tableau per quell’account. Tuttavia, in alcuni casi di distribuzione complessi potresti aver bisogno di verificare o configurare manualmente le autorizzazioni dell’account servizio Esegui come nel computer locale Tableau Server. Utilizza questa sezione per verificare le modalità di configurazione delle autorizzazioni nei computer che eseguono Tableau Server nella tua distribuzione. In questa sezione sono inoltre incluse le procedure che descrivono come impostare le autorizzazioni e configurare i criteri di sicurezza per l’account servizio Esegui come.

## Altri articoli in questa sezione