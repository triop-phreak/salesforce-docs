---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3315a2a363507ae207eb9e190930d5d216a066f2f8a67a84e662e1c5618e2b49
title: Server di indicizzazione e ricerca
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecd916667758924f9f03ce1925721f6519d4912649699937abb64af9f634d109
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passa al contenuto principale](#main-content)

# Server di indicizzazione e ricerca

Il processo Server di indicizzazione e ricerca di Tableau Server, basato su OpenSearch, gestisce in modo rapido la ricerca, il filtraggio, il recupero e la visualizzazione dei metadati dei contenuti sul tuo sito Tableau Server. A partire dalla versione 2023.3 di Tableau Server, Server di indicizzazione e ricerca sostituisce completamente il processo Ricerca e sfoglia.

## Configurazione del server

Server di indicizzazione e ricerca viene installato automaticamente sul nodo iniziale.

### Configurazione multi-nodo

Per configurare Server di indicizzazione e ricerca per la disponibilità elevata, configura il processo su più nodi. È consigliabile configurare un numero dispari di istanze di Server di indicizzazione e ricerca. Nei cluster di Tableau Server con 3 o più nodi è consigliabile configurare Server di indicizzazione e ricerca su almeno tre nodi diversi.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di   Index and Search Server è visibile nella pagina di stato ed è possibile accedervi utilizzando la CLI di TSM per la visualizzazione. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati da  Index and Search Server si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

**Cosa succede in caso di errore di Server di indicizzazione e ricerca?**

In caso di errore di Server di indicizzazione e ricerca, gli utenti possono comunque accedere a Tableau Server, tuttavia i diversi tipi di contenuto (ad esempio cartelle di lavoro, progetti, origini dati e viste) non verranno visualizzati nella pagina Home, nella barra di ricerca o nella pagina Esplora. Le cartelle di lavoro e le viste esistenti dovrebbero essere ancora accessibili e perfettamente funzionanti se si accede da un URL aggiunto ai segnalibri. Il contenuto non è effettivamente assente. Il problema è dovuto al fatto che il contenuto non viene restituito nei risultati di ricerca. Sarà visualizzato nuovamente dopo il riavvio del processo Server di indicizzazione e ricerca. In caso di errore, Server di indicizzazione e ricerca viene riavviato automaticamente. Purché il computer stesso sia integro, il servizio verrà avviato nuovamente.

Se più di un Server di indicizzazione e ricerca è configurato ed eseguito su più nodi quando si verifica l’errore, le richieste effettuate a un processo Server di indicizzazione e ricerca non riuscito non andranno a buon fine, ma le richieste successive saranno indirizzate alle istanze funzionanti di Server di indicizzazione e ricerca. Ogni istanza di Server di indicizzazione e ricerca esegue l’indicizzazione su tutti i nodi del cluster, pertanto finché un’istanza di Server di indicizzazione e ricerca è in esecuzione, i risultati verranno comunque restituiti su tutti i nodi.

## Ottimizzazione delle prestazioni

Puoi configurare la dimensione heap di Server di indicizzazione e ricerca utilizzando il comando `tsm set configuration` con l’opzione `indexandsearchserver.vmopts`. Per maggiori informazioni, consulta [indexandsearchserver.vmopts](https://help.tableau.com/v0.0/server-linux/it-it/cli_configuration-set_tsm.htm#indexandsearchserver).

## Reindicizzazione

Durante il ripristino, il processo di ripristino avvierà una reindicizzazione completa del contenuto e delle risorse esterne gestite da Tableau Server. Il processo di reindicizzazione utilizza risorse CPU, con un impatto significativo sulle prestazioni durante il backup e il ripristino.