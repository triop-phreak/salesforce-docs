---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb5a86d5d01072deda583630e60dfc9efdeef3a1ab0c0a9b5022d64c9b2456a6
title: Servizi di manutenzione di Tableau Server TSM
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3b75662607355fc338777fb13b6cf3ed7b8e309c08c3894ea6d429ff2a1b758
description: Understand the Tableau Server TSM Maintenance Services.
---
[Passa al contenuto principale](#main-content)

# Servizi di manutenzione di Tableau Server TSM

Sono disponibili tre servizi di manutenzione TSM che vengono installati in ogni nodo del cluster: manutenzione database, backup/ripristino e importazione/esportazione siti.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processi</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Site Import/Export e Backup/Restore.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato dei servizi di manutenzione TSM non è visibile nella pagina Stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati da questi processi si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code>, in <code>databasemaintenance</code>, <code>siteimportexport </code> e nelle directory <code>backuprestore</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Questi servizi rimangono interrotti a meno che un’attività di manutenzione specifica che ne richiede l’esecuzione sia avviata dall’amministratore. Per questi servizi non è necessaria una configurazione a disponibilità elevata. Questi servizi vengono utilizzati solo per attività di manutenzione quali il backup e il ripristino e non devono influire sul funzionamento di Tableau Server per gli utenti finali.