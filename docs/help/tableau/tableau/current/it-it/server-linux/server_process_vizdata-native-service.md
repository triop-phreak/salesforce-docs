---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d10d4d5e8d4bcd222786a2d3346bb188ef3c1cadd7b1ed5d8b17044a3054af4
title: Servizio nativo VizData di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30527baa6509a86e026df31cca7ab90f4bbeffabe1f56fd4f5ea22433ca67b08
description: Understand the Tableau Server VizData Native Service.
---
[Passa al contenuto principale](#main-content)

# Servizio nativo VizData di Tableau Server

Servizio nativo VizData è il servizio di base che comunica con Servizio VizData e gestisce la connessione e la sessione dell’origine dati pubblicata su Tableau Server. Il servizio viene gestito internamente da Tableau Server e non può essere configurato da un amministratore. Le istanze di Servizio nativo VizData vengono configurate automaticamente su qualsiasi nodo in cui siano presenti istanze di Servizio VizData, con un mapping uno-a-uno.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  VizData Native Service è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  VizData Native Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

Se il Servizio nativo VizData non funziona, il processo viene riavviato automaticamente da Tableau Server entro pochi secondi. Eventuali errori o problemi vengono registrati in `nativeapi_vizdatanativeservice_*.txt`.

Il file `control_vizdatanativeservice_node*.log` contiene informazioni sull’avvio e l’abilitazione dei servizi.

Le istanze di Servizio nativo VizData vengono automaticamente aumentate o ridotte su ciascun nodo in base al numero di istanze di Servizio VizData e gestite internamente da Tableau. Non ci sono operazioni che un amministratore possa configurare in relazione al servizio.

Per garantire una connessione corretta all’origine dati pubblicata, sia il Servizio VizData che il Servizio nativo VizData devono essere eseguiti in stati corretti per soddisfare le richieste. Per impostazione predefinita, entrambi i servizi vengono aggiunti ai nodi su cui è installato il Data Server dopo l’aggiornamento o l’installazione pulita.