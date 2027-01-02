---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59d52787a7e061619af76328290db3e85da58213ebb7072adeaf75d239f8ad8f
title: Archivio file di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e30b590b8ea80f085287185f9cf2e3a1b3d19eb34ed76febf101c9e51b098dd
description: Understand the Tableau Server File Store process for storing extracts.
---
[Passa al contenuto principale](#main-content)

# Archivio file di Tableau Server

Questo argomento descrive il processo dell’archivio file quando è configurato per l’esecuzione in locale su Tableau Server. Tuttavia, l’archivio file può essere eseguito sia in locale che esternamente a Tableau Server. Per maggiori informazioni sull’archivio file esterno di Tableau Server, consulta [Archivio file esterno di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage.htm).

Il processo di Tableau Server File Store controlla l’archiviazione delle estrazioni. Quando l’archivio file è installato, viene installata anche un’istanza di Data Engine, a meno che il nodo non abbia già un’istanza del motore dati. In ambienti a disponibilità elevata (HA), File Store si assicura che le estrazioni siano sincronizzate ad altri nodi dell’archivio file così da essere disponibili se un archivio file dei nodi si interrompe.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo File Store è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo File Store si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

## Comando di disattivazione

Se desideri o devi rimuovere un’istanza dell’archivio file, devi prima disattivare l’archivio file utilizzando il comando `tsm topology filestore decommission` . Se non disattivi l’archivio file prima di tentarne la rimozione, ti verrà richiesto di eseguire questa operazione. Questa disattivazione imposta l’istanza dell’archivio file in modalità di sola lettura e copia i dati univoci contenuti nell’istanza negli altri archivi file del cluster. Mentre un’istanza dell’archivio file viene disattivata, tale operazione viene mostrata nella pagina Stato. Una volta che tutto il contenuto univoco è stato copiato negli altri nodi dell’archivio file, il nodo disattivato viene visualizzato come pronto per essere rimosso.

### Disattivazione dell’archivio file quando si trova nella stessa posizione del Controller di amministrazione

Il backup di Tableau è più veloce quando un’istanza dell’archivio file si trova nello stesso nodo del Controller di amministrazione TSM. Se stai rimuovendo un’istanza dell’archivio file che si trova nella stessa posizione del controller, verrà visualizzato un avviso sull’impatto sulle prestazioni per i backup.