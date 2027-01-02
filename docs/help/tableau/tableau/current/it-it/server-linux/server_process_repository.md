---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35126495640343b9adf051c1752e594f724cd4c8f0e0f8a4a551c581b4ca037b
title: Repository di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a07a8023737762f32b920e82bc258618a0276ccd4e8d3b9ef1b87afa2289435
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Passa al contenuto principale](#main-content)

# Repository di Tableau Server

Il repository di Tableau Server è un database che archivia i dati del server. Questi dati includono informazioni sugli utenti di Tableau Server, i gruppi e le assegnazioni di gruppo, le autorizzazioni, i progetti, le origini dati, le cartelle di lavoro, l’estrazione di metadati e le informazioni di aggiornamento.

Il repository viene anche chiamato repository o database _PostgreSQL_.

**Importante:** non modificare direttamente il repository. Ciò potrebbe interrompere il funzionamento di Tableau Server. Eventuali modifiche del repository da parte dei clienti renderanno l’installazione non supportabile da parte di Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repository</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del repository è visibile nella pagina Stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal repository si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

## Repository attivo preferito

Quando configuri Tableau Server, hai la possibilità di specificare un nodo come repository attivo preferito. Quando Tableau Server è configurato per il failover del repository, il nodo repository attivo preferito è quello utilizzato per il repository attivo. Questo è un passaggio facoltativo. Se non specifichi un nodo repository attivo preferito, Tableau Server selezionerà il nodo repository attivo all’avvio.

Per configurare il repository attivo preferito, usa il comando `tsm configuration set` per configurare l’opzione `pgsql.preferred_host`:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Nota**: `host_name` applica una distinzione tra maiuscole e minuscole e deve corrispondere al nome del nodo mostrato nell’output di `tsm status -v`.

Configura un nodo repository attivo preferito se desideri che Tableau Server selezioni un nodo specifico all’avvio. Potresti aver bisogno di farlo se disponi di un server particolare da utilizzare per il repository attivo (un computer con più spazio o memoria su disco, ad esempio), o se utilizzi viste amministrative personalizzate. Le viste amministrative personalizzate hanno informazioni di connessione incorporate che fanno riferimento al repository per il quale sono state create le viste. Per ulteriori informazioni sulla connessione al repository di Tableau Server, consulta [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm)

## Comando del repository failover

Se il failover viene eseguito e il repository passivo diventa il repository attivo, rimarrà attivo finché non Tableau Server riavvia o utilizza il comando `tsm topology failover-repository` per tornare indietro. Specifica il repository che desideri impostare come attivo o specifica che il repository attivo preferito (se configurato) deve essere reso attivo. Per maggiori informazioni, consulta [tsm topology failover-repository](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMFailoverRepository).

## Altri articoli in questa sezione