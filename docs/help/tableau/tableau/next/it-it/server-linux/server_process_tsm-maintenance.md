---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2289def90e18daa4a10c8eec15f6e77f98778f1cfbe04d763e315daf5f7e83fd
title: Servizi di manutenzione di Tableau Server TSM
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cb1d2ff7dc02ab0d702fbde727752c010fb557e7ab86e17bebf8e7dc30cd6e9
description: Understand the Tableau Server TSM Maintenance Services.
---
[Passa al contenuto principale](#main-content)

# Servizi di manutenzione di Tableau Server TSM

Sono disponibili tre servizi di manutenzione TSM che vengono installati in ogni nodo del cluster: manutenzione database, backup/ripristino e importazione/esportazione siti.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processi</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Site Import/Export e Backup/Restore.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato dei servizi di manutenzione TSM non è visibile nella pagina Stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo Service Manager si trovano in<code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, in <code>databasemaintenance</code>, <code>siteimportexport </code> e nelle directory <code>backuprestore</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Questi servizi rimangono interrotti a meno che un’attività di manutenzione specifica che ne richiede l’esecuzione sia avviata dall’amministratore. Per questi servizi non è necessaria una configurazione a disponibilità elevata. Questi servizi vengono utilizzati solo per attività di manutenzione quali il backup e il ripristino e non devono influire sul funzionamento di Tableau Server per gli utenti finali.