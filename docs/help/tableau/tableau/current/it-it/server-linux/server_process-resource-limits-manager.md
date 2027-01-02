---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ba78aa3ce39543e5931ec464c8d2f7b615d1ad09981e245809bd342005c75cc
title: Tableau Server Resource Limits Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5a0f4fc631141fa9311bbaf7a94b36dc31659a8d65c8611df2d85462cb6f582
description: Understand the Tableau Server Resource Limits Manager process.
---
[Passa al contenuto principale](#main-content)

# Tableau Server Resource Limits Manager

Questo processo è stato introdotto in Tableau Server 2022.1.

Tableau Server Resource Limits Manager tiene traccia dell’utilizzo delle risorse in background in relazione ai limiti delle risorse impostati per assicurarsi che i limiti delle risorse vengano applicati correttamente.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di  Resource Limits Manager è visibile solo nella CLI di TSM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>I log generati da  Content Exploration Service si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>I log di configurazione sono inclusi nei log di Gestione componenti in background.</li><li>I log dell’utilizzo delle risorse sono inclusi nei log di vizportal.</li></ul><p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</p></td></tr></tbody></table>

Resource Limits Manager viene installato automaticamente e per impostazione predefinita sul nodo iniziale di Tableau Server. Non è consigliabile aggiungere altri processi o di configurarlo su nodi aggiuntivi di Tableau Server.

L’utilizzo massimo della memoria è impostato su 512 MB.

**Cosa succede caso di problemi di Resource Limits Manager?**

I limiti delle risorse non verranno più applicati, ma i processi continueranno a essere eseguiti utilizzando le risorse di Gestione componenti in background disponibili. Il comportamento sarà simile allo scenario in cui non sono impostati limiti di risorse.

Puoi visualizzare lo stato usando il comando tsm - tsm status -v