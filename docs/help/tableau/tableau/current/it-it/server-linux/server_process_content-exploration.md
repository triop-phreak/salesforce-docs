---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da5f35b24b56377d863def385f77fb1e4ef682a19bac0517b0fa1f6b9582256d
title: Servizio di esplorazione dei contenuti di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03128b45ae77756c58665516d8b2b1249ad2deda6409e2a9d490fd49c6b85270
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Passa al contenuto principale](#main-content)

# Servizio di esplorazione dei contenuti di Tableau Server

Il servizio di esplorazione dei contenuti di Tableau Server estende le funzionalità del processo Ricerca e sfoglia ed è responsabile dell’indicizzazione di tutti i contenuti in Tableau Server. Questo servizio è disponibile in Tableau Server 2021.1 e versioni successive ed è necessario per cercare ed esplorare risorse esterne quali database e tabelle. Database e tabelle sono disponibili solo se è abilitato [Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm).

Il servizio di esplorazione dei contenuti è applicabile sia alla ricerca rapida che a una ricerca filtrata. Questo servizio non si basa su SOLR ma dipende da Elastic Search per svolgere le sue funzioni.

## Configurazione del server

Il servizio di esplorazione dei contenuti è installato automaticamente sul nodo iniziale.

### Configurazione multi-nodo

Per la disponibilità elevata e prestazioni superiori, è consigliabile installare almeno un’istanza del servizio di esplorazione dei contenuti in ogni nodo che esegue Server applicazioni.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato di  Content Exploration Service è visibile nella pagina di stato ed è possibile accedervi utilizzando la CLI di TSM per la visualizzazione. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati da  Content Exploration Service si trovano in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

**Cosa succede in caso di problemi del servizio di esplorazione dei contenuti?**

Se il servizio di esplorazione dei contenuti smette di funzionare, tutte le richieste di ricerca per il tipo di contenuto che fornisce non vengono visualizzate nei risultati della ricerca. Se sono installate più istanze del servizio, le richieste successive vengono inoltrate a un’istanza integra.

Un servizio di esplorazione dei contenuti non riuscito viene riavviato automaticamente. Purché il computer stesso sia integro, il servizio verrà avviato nuovamente.

## Ottimizzazione delle prestazioni

Il servizio di esplorazione dei contenuti è scalabile a seconda delle esigenze, ma in base alla memoria disponibile sul nodo. Tuttavia, per impostazione predefinita è prevista un’allocazione della memoria che determina la quantità massima di memoria che può essere utilizzata dal servizio. Sebbene in genere non sia consigliabile modificare questa impostazione, se si verificano problemi di prestazioni dovuti a un’allocazione insufficiente della memoria, puoi eseguire questi comandi per modificare l’impostazione massima di allocazione della memoria.

Recupera innanzitutto l’allocazione massima corrente della memoria eseguendo questo comando:

`tsm configuration get -k contentexploration.vmopts`

Esegui il seguente comando set per modificare l’allocazione massima della memoria aggiornando solo il valore -Xmx e quindi applicando le modifiche in sospeso. Non modificare altre opzioni:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Ad esempio:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## File di log

Il servizio di esplorazione dei contenuti crea due insiemi di file di log:

- `control_contentexploration*.log`: questi log conterranno informazioni sull’avvio e sull’abilitazione del servizio.
- `contentexploration_*.log`: eventuali errori o problemi vengono registrati qui.

Per maggiori informazioni, consulta [Log di Tableau Server e percorsi dei file di log](https://help.tableau.com/current/server-linux/it-it/logs_loc.htm).

## Precisione della ricerca

Esistono alcuni modi in cui il servizio di esplorazione dei contenuti viene utilizzato per assicurarsi che i contenuti ricercabili siano aggiornati:

- Ogni volta che il contenuto gestito da Tableau Server o Tableau Cloud viene modificato, incluse le autorizzazioni, il servizio di esplorazione dei contenuti reindicizza i documenti pertinenti per mantenere aggiornati gli indici di ricerca.
- Un attività di Gestione componenti in background generata dal sistema convalida periodicamente che tutto il contenuto sia sincronizzato correttamente e reindicizza eventuali discrepanze rilevate.

## Reindicizzazione

Durante il ripristino, il processo di ripristino avvierà una reindicizzazione completa del contenuto e delle risorse esterne gestite da Tableau Server. Il processo di reindicizzazione utilizza risorse CPU, con un impatto significativo sulle prestazioni durante il backup e il ripristino.