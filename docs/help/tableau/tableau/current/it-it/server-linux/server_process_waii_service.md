---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc7e784b1341a62351e3077d27d515f32b14f8aeb7a77609d4f25b728c10bd91
title: Servizio Waii di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2ea39fbf414a4bedc8aadea4e3d384c437a155deff6a19725b9e1da6d69d38a
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passa al contenuto principale](#main-content)

# Servizio Waii di Tableau Server

Il servizio Waii viene installato a partire da Tableau Server 2026.3.0 e supporta la funzionalità di analisi conversazionale per utenti aziendali.

Il servizio Waii è disponibile se disponi di una licenza Server+.

**Importante:** questo servizio richiede una configurazione specifica di PostgreSQL (il repository) e non può essere installato o abilitato se tale elemento non è presente.Per maggiori informazioni, consulta [Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Tableau Server WAII Service è visibile nella pagina Stato e dalla riga di comando di TSM utilizzando il comando <code>tsm status -v</code>.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Tableau Statistical Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## Impatto in caso di errore del servizio Waii

Se il servizio Waii smette di funzionare, Tableau Agent nelle dashboard visualizzerà errori e non sarà disponibile.

## Topologia e configurazione

Per impostazione predefinita, il servizio Waii viene installato sul nodo iniziale, insieme al servizio [Servizio Hyper HBI](https://help.tableau.com/current/server-linux/it-it/server_process_hyper-hbi.htm).Ti consigliamo di spostare questi servizi in un nodo diverso (uno che non ospita il servizio di amministrazione di Tableau) e di posizionarli entrambi nello stesso nodo.

Non puoi utilizzare più di un’istanza del servizio Waii.Per maggiori informazioni sulla configurazione della topologia di un nodo Tableau Server, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm).

## Suggerimenti sulle prestazioni e sulla scalabilità

Il servizio Waii può comportare un utilizzo intensivo della CPU e della RAM.Ti consigliamo di monitorare Tableau Server e adattare la distribuzione in base alle esigenze, isolando i servizi Waii e HBI Hyper in un nodo separato o aggiungendo risorse server.Per un cluster di grandi dimensioni è consigliato un nodo con 64 GB di RAM.