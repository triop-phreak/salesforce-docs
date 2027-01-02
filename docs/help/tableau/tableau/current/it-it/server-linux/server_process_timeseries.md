---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5e40090b63be9cda20ba2056094d794b42dcd5bd4bb4fa1cd83670c72f71476
title: Servizio Serie temporale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35b0b214281d59ae15cf03e45fc10c25f54cf5cbec33f523786e452c50c758fa
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passa al contenuto principale](#main-content)

# Servizio Serie temporale

**Versione:** aggiunto nella versione 2026.3.0.

Il servizio Serie temporale supporta le informazioni dettagliate di Tableau in Tableau Server.Genera informazioni dettagliate eseguendo query sui dati tramite il servizio VizQL Data (BI headless).In Tableau Server, viene utilizzato dalla funzionalità Informazioni dettagliate di Tableau Agent nelle dashboard.Opera in combinazione al servizio Informazioni dettagliate, che deve essere eseguito sullo stesso nodo.

Il servizio Serie temporale è disponibile se hai una licenza Server+.È inoltre necessario distribuire il servizio VizQL Data.

## Configurazione del server

Il servizio Serie temporale viene installato automaticamente sul nodo iniziale.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di  Time Series Service è visibile nella pagina di stato ed è possibile accedervi utilizzando la CLI di TSM per la visualizzazione.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati da  Time Series Service si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.Il file di log è denominato timeseriesservice_&lt;nodeid&gt;.log e ruota a 100 MB, mantenendo 5 backup.</td></tr></tbody></table>

## Cosa succede in caso di problemi del servizio Serie temporale?

Se si verifica un arresto imprevisto del servizio, Tableau Server lo riavvia automaticamente.Se l’errore si ripete per più di tre volte in 60 secondi, il servizio viene disabilitato e non viene più riavviato automaticamente.Un processo ancora in esecuzione ma che ha smesso di rispondere non viene riavviato automaticamente.Quando il servizio è inattivo, solo Informazioni dettagliate risulta non disponibile; tutti gli altri servizi di Tableau Server continuano a funzionare, anche se `tsm status` mostrerà che il servizio Serie temporale non è in esecuzione.Le richieste in corso al momento dell’arresto restituiscono un errore e non vengono effettuati nuovi tentativi.

## Topologia e configurazione

Di seguito sono riportati i requisiti relativi alla topologia per il servizio Serie temporale:

- Obbligatorio sullo stesso nodo: ogni nodo che esegue il servizio Informazioni dettagliate deve eseguire anche il servizio Informazioni dettagliate (insightsservice) e il servizio VizQL Data (vizqldataservice).Il servizio VizQL Data richiede a sua volta il servizio VizData (vizdataservice) su quel nodo.TSM applica questa regola quando modifichi la topologia e aggiunge automaticamente un servizio obbligatorio mancante.

- Colocation consigliata: nessun servizio aggiuntivo oltre a quelli richiesti in precedenza.
- Non deve condividere un nodo con: nessuna restrizione.
- Numero di istanze: per impostazione predefinita, un’istanza viene eseguita sul nodo iniziale (in caso di upgrade, viene aggiunta al primo nodo che esegue il servizio VizQL Data).Il servizio è facoltativo e supporta più istanze; si applica il limite standard di 8 istanze di un processo per nodo.

## Disponibilità elevata

L’istanza predefinita del servizio Serie temporale è singola e viene eseguita sul nodo iniziale.Per attivare la disponibilità elevata per il servizio Serie temporale, configura un’istanza in ognuno di almeno due nodi.Ciascun nodo deve inoltre eseguire il servizio Informazioni dettagliate, il servizio VizQL Data e il servizio VizData.

Ti consigliamo di aggiungere istanze su nodi aggiuntivi anziché eseguire diverse istanze su un unico nodo.

Se sono in esecuzione più processi del servizio Serie temporale, l’errore di un singolo processo non influisce sulle altre istanze e le nuove richieste possono essere instradate alle rimanenti istanze integre.Le richieste in corso sull’istanza arrestata restituiscono un errore e non vengono effettuati nuovi tentativi.

## Suggerimenti sulle prestazioni e sulla scalabilità

Il servizio Serie temporale è leggero e non dispone di impostazioni di ottimizzazione per l’amministratore. Il fattore limitante è la CPU di VizQL Server, non il servizio Serie temporale.Se il servizio Informazioni dettagliate è lento, monitora e adatta la capacità di VizQL Server e del servizio VizQL Data prima di aggiungere istanze del servizio Serie temporale.