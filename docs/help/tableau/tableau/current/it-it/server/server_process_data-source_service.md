---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b93090dc55ec252b41ee74749f2e4faecc26f10acf1ee2cf7e6db614b9c35785
title: Servizio Proprietà origine dati di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server/it-it/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 817dc867de6dff391a56ed9067efaa362a537e132efbcb897f054991d9927086
description: Understand the Tableau Server Data Source Properties service.
---
[Passa al contenuto principale](#main-content)

# Servizio Proprietà origine dati di Tableau Server

Introdotto nella versione 2020.1.0, il servizio Proprietà origine dati di Tableau Server fornisce i metadati per l’origine dati pubblicata da Server applicazioni (VizPortal) per servizi client come Chiedilo ai dati.

> [!WARNING]
> 
> **Nota**: la funzionalità Chiedilo ai dati di Tableau è stata ritirata in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2.

Un’istanza del servizio Proprietà origine dati è configurata nel nodo iniziale di Tableau Server. Puoi aggiungere altre istanze nel nodo iniziale o in altri nodi in un’installazione multi-nodo. Devi configurare almeno un’istanza del servizio Proprietà origine dati in qualsiasi nodo che dispone di un’istanza del Server applicazioni.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servizio Proprietà origine dati</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del servizio Proprietà origine dati è visibile nella pagina Stato e dalla riga di comando utilizzando il comando<code> tsm status -v</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal servizio Proprietà origine dati si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tdsservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## File di log per il servizio Proprietà origine dati

Il servizio Proprietà origine dati crea due insiemi di file di log:

- `control-tdsservice*.log`. Questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `tdsservice_*.log`. Eventuali errori o problemi vengono registrati qui.

Per maggiori informazioni, consulta [Snapshot dei file di registro (archiviare file di registro)](https://help.tableau.com/current/server/it-it/logs_archive.htm).

## Servizio Proprietà origine dati in un cluster multi-nodo

La modalità di configurazione del servizio Proprietà origine dati in un cluster multi-nodo dipende dalla configurazione dei nodi. In qualsiasi installazione di Tableau Server è necessario disporre di almeno un’istanza del servizio. Inoltre, devi configurare almeno un’istanza di Proprietà origine dati in qualsiasi nodo configurato con il Server applicazioni (VizPortal).