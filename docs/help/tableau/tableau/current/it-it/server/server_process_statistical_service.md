---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d05a06ef6eb5a7c19be3e046932f8bdde37e507c60e7d5ead14832ecfc392c0
title: Servizio statistico di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server/it-it/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78bf47aa73b88f91d2ca8fd3631f88ee5ec241f4a34ae197f4c3faff2e64e1b5
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passa al contenuto principale](#main-content)

# Servizio statistico di Tableau

Il servizio statistico di Tableau gestisce il motore statistico alla base di Interpreta i dati e delle funzioni di modellazione predittiva in Tableau Server. Questo servizio è disponibile in Tableau Server dalla versione 2022.1 alla versione 2023.1.x.

**Nota:** il servizio statistico è stato ritirato nella versione 2023.3.0 e non viene più visualizzato nella pagina di stato o nell’output del comando tsm status.

## Configurazione del server

Il servizio statistico di Tableau viene installato automaticamente su qualsiasi nodo in cui è installato VizQL.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Tableau Statistical Service è visibile nella pagina di stato ed è possibile accedervi utilizzando la CLI di TSM per la visualizzazione. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Tableau Statistical Service si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>statsservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## Impatto in caso di errore del servizio statistico di Tableau

Se il servizio statistico di Tableau smette di funzionare, Interpreta i dati non sarà disponibile e le viste che contengono calcoli con funzioni predittive MODEL\_PERCENTILE e MODEL\_QUANTILE non verranno visualizzate.

## Prestazioni

Se si verifica un maggiore utilizzo di Interpreta i dati o delle funzioni di modellazione predittiva in Tableau Server, potresti trarre vantaggio dall’installazione di istanze aggiuntive del servizio statistico di Tableau sui nodi che eseguono VizQL. Per ulteriori informazioni sulla configurazione della topologia di un nodo Tableau Server, consulta [Configurazione dei nodi](https://help.tableau.com/current/server/it-it/config_nodes.htm).

## File di log

Il servizio statistico crea due insiemi di file di log:

- `control_statsservice*.log`: questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `stdout_statsservice_*.log`: questi log conterranno informazioni sullo stato e sugli errori.

Per maggiori informazioni, consulta [Log di Tableau Server e percorsi dei file di log](https://help.tableau.com/current/server/it-it/logs_loc.htm).