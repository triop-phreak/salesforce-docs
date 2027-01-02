---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbd46962dd4c923a2b4ee7beacc48961e17dcaca593809dddf5ba9fd5070e292
title: Gestione servizi di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75bebf503a10f06de402a19e0bd1173ec4b259ea79a3cfc31eb97911a6e936a7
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

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Service Manager non è visibile nella pagina di stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Service Manager si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede quando un processo di Gestione servizi ha esito negativo? Anche tutti i servizi aziendali del nodo non funzioneranno. A seconda dei servizi in esecuzione sul nodo, Tableau Server può funzionare in uno stato danneggiato.

Gestione servizi si riavvia automaticamente se il computer è integro. Se Gestione servizi non viene avviata sul nodo, puoi provare a avviare manualmente i servizi eseguendo il comando seguente:

`sc start tabsvc_0`