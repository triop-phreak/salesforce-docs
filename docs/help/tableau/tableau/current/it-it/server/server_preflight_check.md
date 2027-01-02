---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62ca6a6605cc0422e68827d10b907dba355e17780eacab52226b73fb9826eacf
title: Verifica preliminare di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/it-it/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58415001cfcb54a1335339032c8003d37a1f85cdf1a83ceefd9c933f5ca994ca
description: Run the Tableau Server pre-flight check before upgrades.
---
[Passa al contenuto principale](#main-content)

# Verifica preliminare di Tableau Server

Introdotta nella versione 2020.3.0 di Tableau Server su Windows, la verifica preliminare esegue controlli di base delle principali configurazioni di sistema per evitare problemi i comuni di installazione e upgrade.

- Installazione: durante l’installazione di Tableau Server in Windows, viene eseguito un controllo delle autorizzazioni per la directory di installazione e la directory dei dati. Se questo controllo determina che le autorizzazioni non sono adeguate per la corretta esecuzione di Tableau Server, l’installazione non avrà esito negativo, ma gli eventuali errori verranno registrati nel log del controller di amministrazione.
- Upgrade: durante l’upgrade di Tableau Server in Windows, quando si esegue lo script `upgrade-tsm.cmd`, vengono eseguiti i controlli delle autorizzazioni per le directory di installazione e dei dati, oltre a verificare che siano disponibili le porte necessarie per servizi specifici. Eventuali problemi di autorizzazioni vengono registrati in `app-upgrade.log`, ma non bloccano l’upgrade. I conflitti di porta interrompono il processo di upgrade prima dell’avvio dell’inizializzazione, consentendo di correggere il problema. Poiché ciò si verifica _prima_ dell’inizializzazione della nuova versione, puoi continuare a utilizzare la versione esistente durante l’analisi del problema, quindi eseguire nuovamente lo script `upgrade-tsm`.

## Comandi tsm per la verifica preliminare

Due comandi tsm offrono la possibilità di controllare le autorizzazioni e le porte prima di eseguire un upgrade e di risolvere gli eventuali problemi:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`