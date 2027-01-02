---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e7eb5eeb3451195695e00b92f7e2298834c5ffc65f159b09d6bbbd8cb2f6fe0
title: Servizio Raccolte di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b9e754f08d42b7e4fe88cfe2676884173103594309e4132376188f0207b4bd0
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Passa al contenuto principale](#main-content)

# Servizio Raccolte di Tableau Server

Il servizio Raccolte di Tableau Server è stato aggiunto in Tableau Server versione 2021.2. Il servizio Raccolte potenzia la funzionalità Raccolte. Fornisce informazioni sulle raccolte e si connette al servizio di esplorazione del contenuto per ottenere metadati sulle raccolte e sugli elementi al loro interno. Il servizio Raccolte supporta anche la funzionalità Preferiti.

## Configurazione del server

Il servizio Raccolte viene installato automaticamente nel primo nodo in cui è installato Server applicazioni (vizportal).

### Configurazione multi-nodo

Per la disponibilità elevata e prestazioni superiori, è consigliabile installare un’istanza del servizio Raccolte in ogni nodo che esegue Server applicazioni (vizportal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di  Collections Service è visibile nella pagina di stato e dalla riga di comando utilizzando il comando <code> tsm status -v</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Collections Service si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

## Impatto in caso di malfunzionamento del servizio Raccolte

Se il servizio Raccolte si arresta, verrà riavviato automaticamente, a condizione che il computer stesso sia integro.

### Una sola istanza del servizio Raccolte

Se hai configurato una singola istanza del servizio Raccolte e si verifica un problema in tale istanza, le raccolte e i preferiti non saranno disponibili.

### Più istanze del servizio Raccolte

Se disponi di un’installazione multi-nodo di Tableau Server e hai configurato istanze del servizio Raccolte su più nodi, quando si verifica un problema in un’istanza, le raccolte e i preferiti potrebbero non essere disponibili per alcuni utenti.

## File di log

Il servizio Raccolte crea due insiemi di file di log:

- `control_collections*.log`: questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `collections_*.log`: eventuali errori o problemi vengono registrati qui.

Per maggiori informazioni, consulta [Log di Tableau Server e percorsi dei file di log](https://help.tableau.com/current/server-linux/it-it/logs_loc.htm).