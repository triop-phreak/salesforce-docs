---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ee69a0e0f4cb87ed55914a78b58d125423deb8c6098127b549f4ea00e684749
title: Servizio VizData di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11e003ff4040c7b7a62912e2198318f20b102bbeb845fe6c2737eed8fa5a9496
description: Understand the Tableau Server VizData Service for published data sources.
---
[Passa al contenuto principale](#main-content)

# Servizio VizData di Tableau Server

Il Servizio VizData (vizdataservice) è il nuovo servizio che gestisce le connessioni alle origini dati pubblicate su Tableau Server. Le query della cartella di lavoro alle origini dati pubblicate su Tableau Server vengono elaborate dal Servizio VizData. Le query del flusso di Prep e del catalogo dati vengono gestite da Data Server.

Per garantire una disponibilità elevata del Servizio VizData, configurare uno o più processi del Servizio VizData su più nodi nel cluster di Tableau Server.

**Nota:** a partire dalla versione 2024.2.3, per un’installazione di Tableau Server è richiesta almeno un’istanza di Servizio VizData.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  VizData Service è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  VizData Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

Cosa succede in caso di errore del Servizio VizData? Le richieste alle origini dati pubblicate gestite da tale istanza non riusciranno (impossibilità di accedere alla vista della cartella di lavoro), ma le richieste successive verranno indirizzate ad altre istanze del Servizio VizData in esecuzione. Presupponendo che il nodo contenente il Servizio VizData in errore sia in esecuzione, i processi non riusciti dovrebbero essere riavviati automaticamente da Tableau Server.

Il file `control_vizdataservice_node*.log` contiene informazioni sull’avvio e l’abilitazione dei servizi.

Il file `vizdataservice_node*.log` contiene gli errori o i problemi riscontrati.

Il Servizio VizData sostituirà una parte del traffico client tra Data Server e il Servizio VizData quando i client eseguono query e si collegano alle origini dati pubblicate su Tableau Server. Se il processo del Servizio VizData non riesce, le query eseguite tramite tale servizio non riusciranno. Le cartelle di lavoro perderanno la possibilità di eseguire una query o connettersi alle origini dati pubblicate.

### Suggerimenti

Ti consigliamo di configurare un’istanza di Servizio VizData su un nodo con le stesse istanze di Data Server e di abilitare entrambi i servizi su un nodo per fornire e gestire le connessioni per pubblicare origini dati su Tableau Server per vari client.

È consigliabile configurare un’istanza di Servizio VizData in ognuno dei nodi in cui distribuisci Data Server. Entrambi i servizi forniranno e gestiranno le connessioni alle origini dati pubblicate in Tableau Server. L’aggiunta di altre istanze di Servizio VizData ad altri nodi consente di duplicare i processi, riducendo così la possibilità di inattività della cartella di lavoro con i nodi di Servizio VizData.

Alla fine, il Servizio VizData sostituirà Data Server in termini di connessione all’origine dati pubblicata su Tableau Server. Nel frattempo continuerà a coesistere con il servizio Data Server per garantire la compatibilità con le versioni precedenti.