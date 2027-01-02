---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 432e37f80582127b2831d447f2670cc4fa3e51ce2887189610be45a8ed27734c
title: Gestione servizi di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/it-it/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d67d1b6dcf323160e2f19d144237fc84a4c85a1a24a96ae32bcb6978d7a9fcdf
description: Understand the Tableau Server Service Manager process.
---
[Passa al contenuto principale](#main-content)

# Gestione servizi di Tableau Server

La gestione dei servizi gestisce il ciclo di vita dei processi aziendali di Tableau Server:

- Gateway
- Repository e Controller cluster
- Archivio file
- Servizio applicazioni
- Servizio SAML
- Gestione componenti in background
- Data Server
- VizQL Server
- Motore dati
- Cache Server
- Ricerca e Sfoglia

Questo processo verrà configurato automaticamente in ogni nodo del cluster durante l’installazione.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Service Manager non è visibile nella pagina di stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Service Manager si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede quando un processo di Gestione servizi ha esito negativo? Anche tutti i servizi aziendali del nodo non funzioneranno. A seconda dei servizi in esecuzione sul nodo, Tableau Server può funzionare in uno stato danneggiato.

Gestione servizi si riavvia automaticamente se il computer è integro. Se Gestione servizi non viene avviata sul nodo, puoi provare a avviare manualmente i servizi eseguendo il comando seguente:

`sc start tabsvc_0`