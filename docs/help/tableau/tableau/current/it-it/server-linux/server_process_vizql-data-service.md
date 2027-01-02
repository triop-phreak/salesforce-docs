---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5817517381a429987af4c4607a67549cd47bfc0640497f067bee6c6b409f1435
title: VizQL Data Service di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dee76ad4ad80f8fe592cad90b526e549e238769c39a9b17afd1d4306df97fdcb
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Passa al contenuto principale](#main-content)

# VizQL Data Service di Tableau Server

VizQL Data Service (VDS) è un'API che consente di accedere alle origine dati pubblicate in Tableau tramite query programmatiche anziché visualizzazioni.

Per far sì che VizQL Data Service abbia una disponibilità elevata, configura uno o più processi VizQL Data Service in più nodi del cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo VizQL Data Service è visibile nella pagina di stato come Controller TMS, a meno che il servizio sia stato disabilitato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo VizQL Data Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

Cosa succede se un processo VizQL Data Service ha esito negativo? Le query eseguite tramite il processo VizQL Data Service non avranno esito positivo, con conseguente perdita dell'accesso diretto di tutte le query programmatiche alle origini dati pubblicate nelle applicazioni dei clienti, ai flussi di lavoro automatizzati e così via. Il funzionamento dell'interfaccia utente di Tableau Server e la creazione di visualizzazioni non dipendono da VizQL Data Service.

Il processo VizQL Data Service predefinito in esecuzione su un nodo è uno. Per ottenere un'elevata disponibilità è necessario configurare istanze ridondanti di VizQL Data Service e VizData Service. Se sono in esecuzione più processi VizQL Data Service, l’errore di un singolo processo causerà l’errore di eventuali richieste e la perdita del risultato delle query al momento dell’errore. Tutte le richieste future verranno indirizzate all’altro processo VizQL Data Service nel cluster di Tableau Server.