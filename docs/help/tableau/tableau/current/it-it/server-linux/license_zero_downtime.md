---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 843c08d259d308294326e7c96b2eff8062700dbb9d68d87e4e9f10a8e793ba19
title: Gestione delle licenze senza tempi di inattività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46206c2058e5bf05aae6ed8dcf734614881493f22c6bf18e9429e876735bd564
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Passa al contenuto principale](#main-content)

# Gestione delle licenze senza tempi di inattività

Con la gestione delle licenze senza tempi di inattività, introdotta in Tableau Server versione 2021.1, puoi applicare la maggior parte delle modifiche delle licenze a Tableau Server senza dover eseguire un riavvio quando vengono modificate le date di fine della licenza, la capacità o le funzionalità installate.

## Quando riavviare Tableau Server?

Quando applichi un aggiornamento della licenza che non richiede un riavvio, Tableau Server visualizza il seguente messaggio: Applicazione in corso nel server dei dettagli aggiornati sulla licenza. Tuttavia, vi sono alcune situazioni in cui l’applicazione di un aggiornamento della licenza richiede il riavvio di Tableau Server. Ad esempio, se attivi o disattivi un codice prodotto che riduce le funzionalità o modifica le connessioni consentite all’origine dati, sarà necessario riavviare Tableau Server dopo aver apportato le modifiche. Quando è necessario un riavvio, Tableau Server verrà visualizzato il seguente messaggio: Riavvia il server per applicare i dettagli aggiornati sulla licenza. Nella tabella seguente sono elencati i momenti in cui le modifiche della licenza richiedono il riavvio di Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Modifica della licenza</th><th>Riavvio necessario?</th></tr><tr><td>Estensione del termine di una licenza</td><td>No</td></tr><tr><td>Aggiunta o riduzione della capacità delle licenze utente</td><td>No</td></tr><tr><td>Aggiunta della capacità della licenza core</td><td>No</td></tr><tr><td>Riduzione della capacità della licenza core</td><td>Sì</td></tr><tr><td>Aggiunta di una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span> o <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>No</td></tr><tr><td>Rimozione di una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span> o <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Sì</td></tr><tr><td>Modifica delle origini dati consentite</td><td>Sì</td></tr><tr><td>Codice prodotto scaduto</td><td>Sì</td></tr></tbody></table>