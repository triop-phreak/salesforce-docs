---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37d2fa90b7c005e4e05ce221d95447a8f4b729f68ea460ff42d0c0244f899b3f
title: Data Server di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 807cd8f7cceed8d820f9c78add891574ef5cfc46409dcfe86a5213d4a7e3f05e
description: Understand the Tableau Server Data Server process for published data sources.
---
[Passa al contenuto principale](#main-content)

# Data Server di Tableau Server

Data Server gestisce le connessioni alle origini dati pubblicate in Tableau Server. Per far sì che Data Server sia disponibile a disponibilità elevata, configura uno o più processi Data Server in più nodi del cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Data Server è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Data Server si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>dataserver</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede se un processo Data Server ha esito negativo? Le query eseguite tramite il processo di Data Server hanno esito negativo, in seguito a un rendering di una vista non riuscito, all’aggiornamento estrazione o all’avviso. Le successive richieste, incluse un nuovo tentativo di eseguire l’operazione non riuscita, dovrebbero avere esito positivo a condizione che un Data Server funzionante sia disponibile per accettare le richieste reindirizzate.

Tableau Server non dipende da Data Server per funzionare. Tuttavia, senza un Data Server in esecuzione, le cartelle di lavoro nel server perdono la possibilità di eseguire query o connettersi a origini dati pubblicate. Tutte le viste che non utilizzano Data Server per le relative origini dati continueranno a funzionare correttamente.