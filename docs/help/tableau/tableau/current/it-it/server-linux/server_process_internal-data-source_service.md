---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2166336c19c8738d372fe316c86ec5192e5bb3c9d6d8003b8c9aaabb6d440a9a
title: Servizio Proprietà origine dati interna di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 999493aa74a7bddfb1189c30aff6a5f2df6a49c55d71831ef10d8345c56e0dac
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Passa al contenuto principale](#main-content)

# Servizio Proprietà origine dati interna di Tableau Server

Il servizio Proprietà origine dati interna di Tableau Server è stato introdotto nella versione 2020.1.0 e comunica con il servizio Proprietà origine dati. Viene gestito internamente da Tableau Server e non può essere configurato da un amministratore.

Un’istanza del servizio Proprietà origine dati interna viene configurata automaticamente in qualsiasi nodo in cui è presente un’istanza del servizio Proprietà origine dati.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servizio Proprietà origine dati interna</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del servizio Proprietà origine dati interna è visibile nella pagina Stato e dalla riga di comando utilizzando il comando<code> tsm status -v</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal servizio Proprietà origine dati interna si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## File di log per il servizio Proprietà origine dati interna

Il servizio Proprietà origine dati interna crea due insiemi di file di log:

- `control-tdsnativeservice_*.log`. Questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `nativeapi_tdsnativeservice_*.log`. Eventuali errori o problemi vengono registrati qui.

Per maggiori informazioni, consulta [Snapshot dei file di registro (archiviare file di registro)](https://help.tableau.com/current/server-linux/it-it/logs_archive.htm).

## Servizio Proprietà origine dati interna in un cluster multi-nodo

Un’istanza del servizio Proprietà origine dati interna viene aggiunta a qualsiasi nodo per cui è configurata un’istanza di Proprietà origine dati. Poiché il servizio Proprietà origine dati interna viene gestito internamente da Tableau, un amministratore non può configurare alcun elemento correlato al servizio.