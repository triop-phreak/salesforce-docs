---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b1f35a1e62023ea82a69a3301da2451b01a1b7cc5c64ac6cf869e2832ebe9ec
title: Servizio Metriche di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a1c7388c57c3c8bee6456d9d50eee4e02091cdd498091d2fd8ca37f1570dbb7
description: Understand the retired Tableau Server Metrics Service.
---
[Passa al contenuto principale](#main-content)

# Servizio Metriche di Tableau Server

**Ritiro della funzionalità legacy Metriche**

La funzionalità legacy Metriche di Tableau è stata ritirata in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Nell’ottobre 2023, Tableau ha ritirato la possibilità di incorporare le metriche legacy in Tableau Cloud e in Tableau Server versione 2023.3. Con Tableau Pulse abbiamo sviluppato un’esperienza migliorata per tenere traccia delle metriche e porre domande sui dati. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm) per conoscere la nuova esperienza e [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm) per informazioni sulla funzionalità ritirata.

Il servizio Metriche è responsabile della lettura e della scrittura dei dati delle metriche in Tableau Server. Il servizio è necessario per il corretto funzionamento delle metriche. Per rendere il servizio Metriche a disponibilità elevata, configura una o più istanze del servizio in più nodi del cluster. È consigliabile configurare almeno un’istanza su ogni nodo che esegue Server applicazioni (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di Metrics Service è visibile nella pagina Stato di TSM e dalla riga di comando utilizzando il comando <code>tsm status -v</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Metrics Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## Impatto in caso di errore del servizio Metriche

Il servizio Metriche è necessario per il corretto funzionamento delle metriche in Tableau Server. Per ridurre al minimo i problemi, installa più istanze del servizio nell’installazione del server. Se disponi di un’istanza a nodo singolo di Tableau Server, configura almeno due istanze del servizio nel nodo. Se il servizio Metriche smette di funzionare, tutte le richieste di metriche in corso avranno esito negativo. Le richieste successive vengono indirizzate a un’istanza integra del servizio.

## Servizio Metriche in cluster multi-nodo

Il servizio Metriche è necessario per il corretto funzionamento delle metriche in Tableau Server. Per ridurre al minimo i problemi, installa più istanze del servizio nell’installazione del server. Nelle installazioni multi-nodo, è consigliabile configurare almeno un’istanza del servizio Metriche su ogni nodo che esegue Server applicazioni (VizPortal). Ciò garantisce la ridondanza e le massime prestazioni.

## File di log per il servizio Metriche

Il servizio Metriche crea due insiemi di file di log:

- `control-metrics*.log`. Questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `metrics_*.log`. Eventuali errori o problemi vengono registrati qui.

Per maggiori informazioni, consulta [Snapshot dei file di registro (archiviare file di registro)](https://help.tableau.com/current/server-linux/it-it/logs_archive.htm).