---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55d8cc5363d29c9ecdcfadf8d273e482f984a7d4b1d45b3506bc915a6e73ee8d
title: Agente di amministrazione di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fcd707c9fb77ed7add2b2761e022bf16fa566907647aa841032afdebefa04ee
description: Understand the Tableau Server Administration Agent process.
---
[Passa al contenuto principale](#main-content)

# Agente di amministrazione di Tableau Server

L’agente di amministrazione monitora il Servizio di coordinamento per le modifiche alla configurazione o alla topologia e fornisce nuove configurazioni a ogni servizio (configurazione) o distribuisce nuovi servizi e rimuove quelli vecchi (topologia). L’agente di amministrazione controlla anche lo stato di ciascuno dei servizi e lo segnala al Servizio di coordinamento. Questo processo verrà automaticamente configurato per ogni nodo del cluster durante l’installazione. Non è richiesta o possibile alcuna configurazione esplicita.

L’agente di amministrazione può anche essere definito _Agente di amministrazione TSM._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Administration Agent non è visibile nella pagina di stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Administration Agent si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede quando un processo dell’agente di amministrazione ha esito negativo? Tutti gli altri processi di Tableau Server in esecuzione sullo stesso nodo verranno visualizzati come "non disponibile" nella pagina di stato TSM. Tableau Server continuerà a funzionare come previsto, ma non ti sarà possibile apportare modifiche alla configurazione/topologia al cluster. I processi dell’agente di amministrazione non riusciti verranno riavviati automaticamente fino a quando il computer stesso non è funzionante. Se l’agente di amministrazione non viene avviato nel nodo, puoi provare ad avviare manualmente il servizio eseguendo il comando seguente:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`