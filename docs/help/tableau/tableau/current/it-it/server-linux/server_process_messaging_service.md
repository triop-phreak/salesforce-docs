---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c51af202c345512e7741da08b55e1fb1531e38c663e18f654a44de6d34f4e3ba
title: Servizio di messaggistica di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df1827391daf94ea80dc26d529011db60c486cf3f986c8a6a09648d05a93844d
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Passa al contenuto principale](#main-content)

# Servizio di messaggistica di Tableau Server

Il servizio di messaggistica di Tableau Server utilizza Apache ActiveMQ a partire dalla versione 2019.4. Si tratta di una piattaforma di pubblicazione/sottoscrizione che consente una comunicazione orientata ai messaggi sicura, scalabile, con prestazioni elevate e altamente disponibile per i microservizi. Il servizio di messaggistica è utilizzato per supportare la comunicazione tra i microservizi in Tableau Server.

Per impostazione predefinita, il server esegue una singola istanza del servizio di messaggistica. Nella versione 2020.1 e successive, se disponi di un’istanza multi-nodo di Tableau Server, puoi configurare una seconda istanza del servizio di messaggistica.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servizio di messaggistica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del servizio di messaggistica è visibile nella pagina Stato e dalla riga di comando utilizzando il comando<code> tsm status -v</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal repository si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## Impatto in caso di malfunzionamento del servizio di messaggistica

In caso di arresto o mancato avvio del servizio di messaggistica, le conseguenze dipendono dalla presenza di una o due istanze del servizio di messaggistica configurate.

### Più istanze del servizio di messaggistica (multi-nodo, versione 2020.1 e successive)

Puoi configurare due istanze del servizio di messaggistica se disponi della versione 2020.1 o successiva _e_ di un’installazione multi-nodo di Tableau Server. In questo caso, se si verifica un errore in un’istanza, l’altra istanza gestisce tutto il traffico e puoi rimuovere e reinstallare l’istanza in errore.

### Una sola istanza del servizio di messaggistica

Con un’installazione a nodo singolo di Tableau Server è possibile utilizzare una sola istanza del servizio di messaggistica. In questo caso, se si verifica un errore nell’istanza configurata, Tableau Server continuerà a funzionare, ma lo stato verrà visualizzato come “Danneggiato” e qualsiasi messaggio di evento inviato al servizio di messaggistica mentre era inattivo potrebbe andare perso, anche in caso di riavvio del servizio. I messaggi di evento includono modifiche alle autorizzazioni nei progetti.

Se il servizio di messaggistica si arresta, viene riavviato automaticamente a condizione che il computer stesso sia integro.

## Servizio di messaggistica in cluster multi-nodo

Il modo in cui configurare il servizio di messaggistica in un cluster multi-nodo dipende dalla versione di Tableau Server che si sta eseguendo. In tutti i casi, devi eseguire una sola istanza del servizio di messaggistica.

A partire dalla versione 2020.1, è possibile eseguire due istanze del servizio in un ambiente multi-nodo. È consigliabile eseguire due istanze in quanto ciò garantisce la ridondanza. È possibile aggiungere una seconda istanza a qualsiasi nodo in cui non sia già configurato il servizio di messaggistica. Non puoi aggiungere più di un totale di due istanze nel cluster multi-nodo.