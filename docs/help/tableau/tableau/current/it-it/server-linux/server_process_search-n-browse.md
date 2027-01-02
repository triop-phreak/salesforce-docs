---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d587c9cbeab6b074466e2e4e898db4d7953469665ef1f18e50dc43ee116d1e8b
title: Ricerca e Sfoglia di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_search-n-browse.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_search-n-browse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b78a2d976e4c473a8d5425f24d846abb797404d6af986db9a4c10cdefca319f
description: Understand the retired Tableau Server Search and Browse process.
---
[Passa al contenuto principale](#main-content)

# Ricerca e Sfoglia di Tableau Server

**Nota:** a partire dalla versione 2023.3, il servizio Ricerca e sfoglia è stato ritirato, ovvero non viene più installato. È stato sostituito da [Server di indicizzazione e ricerca](https://help.tableau.com/current/server-linux/it-it/server_process_index-and-search.htm).  
  
A partire dalla versione 2022.3, il servizio Ricerca e sfoglia è deprecato, ovvero installato ma non più utilizzato da Tableau Server. Se utilizzi Tableau Server versione 2022.3 o 2023.1, _non devi configurare più di un’istanza di Ricerca e sfoglia_ per qualsiasi installazione. La configurazione di più istanze può, in rari casi, causare problemi di stabilità.

Il processo Ricerca e Sfoglia, basato su Apache SOLR (in Tableau Server 2020.4 e versioni precedenti) e denominato anche searchserver, gestisce la ricerca veloce, i filtri, il recupero e la visualizzazione dei metadati dei contenuti nel sito di Tableau Server. Per configurare la disponibilità elevata per il processo Ricerca e Sfoglia, configura il processo su più nodi. A partire da Tableau Server versione 2021.1, la funzionalità del processo Ricerca e sfoglia è migliorata dal servizio di esplorazione dei contenuti. Per maggiori informazioni, consulta [Servizio di esplorazione dei contenuti di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_content-exploration.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Search &amp; Browse</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Search &amp; Browse è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Search &amp; Browse si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>searchserver</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

Cosa succede se un processo Ricerca e Sfoglia ha esito negativo? Gli utenti possono ancora accedere a Tableau Server, ma il contenuto della cartella di lavoro risulterà mancante. Il contenuto non è effettivamente assente. Al termine del processo, il contenuto non viene restituito nei risultati della ricerca. Sarà quindi visualizzato nuovamente dopo il riavvio del processo Ricerca e Sfoglia.

Se più di un processo Ricerca e Sfoglia è configurato ed eseguito su più nodi quando si verifica l’errore, anche le richieste fatte a un processo Ricerca e Sfoglia non riuscito non andranno a buon fine, ma le richieste successive saranno indirizzate ai processi Ricerca e Sfoglia. Ogni processo Ricerca e Sfoglia elabora gli indici in tutti i nodi del cluster, pertanto, se tutti i processi di ricerca non andranno a buon fine, i risultati verranno comunque restituiti in tutti i nodi.

## Ottimizzazione del processo Ricerca e Sfoglia

Esistono diversi modi per modificare il funzionamento del processo Ricerca e Sfoglia in Tableau Server. Nella maggior parte dei casi non è necessario apportare modifiche, ma di seguito sono riportate alcune modifiche di configurazione che è possibile effettuare.

### Memoria heap massima di Ricerca e Sfoglia

Puoi configurare le opzioni di Ricerca e Sfoglia utilizzando la chiave di configurazione `searchserver.javamemopts`. L’impostazione più importante che puoi configurare è quella che controlla le dimensioni della memoria heap massima, specificata dall’opzione `-Xmx`. Per impostazione predefinita, questa opzione è configurata da Tableau, in base alla memoria fisica disponibile per il nodo del server che esegue il servizio Ricerca e Sfoglia. Il valore deve essere impostato quanto più alto possibile, in base alla memoria fisica disponibile e all’utilizzo della memoria, ma non superiore a 24 GB.

Quando modifichi la quantità di memoria heap massima, devi tenere conto di qualsiasi altro servizio nel sistema. Se la memoria del computer che esegue Tableau Server è insufficiente, è consigliabile valutare se aggiungere altra memoria o ridurre la topologia nel computer. Se esegui Ricerca e Sfoglia in un nodo con pochi altri processi o con una grande quantità di memoria fisica, puoi aumentare la quantità utilizzata dal servizio di ricerca. Se esegui Ricerca e Sfoglia in un nodo con un numero di processi superiore a quello predefinito, è consigliabile valutare se ridurre l’allocazione della memoria heap massima per evitare che il servizio tenti di utilizzare più memoria di quella disponibile.

#### Allocazioni predefinite della memoria heap massima

La tabella seguente mostra la quantità _predefinita_ di memoria heap allocata da Tableau per Ricerca e Sfoglia su un nodo del server, in base alla memoria disponibile:

| Memoria di sistema | Memoria heap SOLR |
| --- | --- |
| <= 16 GB | 1 GB |
| <= 32 GB | 2 GB |
| <= 64 GB | 4 GB |
| <= 128 GB | 8 GB |
| \> 128 GB | 16 GB |

Per modificare il valore della memoria heap massima, imposta il valore `-Xmx` di `searchserver.javamemopts` utilizzando il comando `tsm configuration set`.

Innanzitutto ottieni i valori correnti:

**C:\\WINDOWS\\system32>**tsm configuration get -k searchserver.javamemopts
-Xmx512m -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData

Successivamente, modifica il valore dell’opzione `-Xmx`. Includi ma non modificare tutte le altre opzioni:

tsm configuration set -k searchserver.javamemopts -v "**\-Xmx8g** -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData"

Per maggiori informazioni sulla chiave di configurazione `searchserver.javamemopts`, vedi [searchserver.javamemopts](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#searchserver_javamemopts).

### Timeout della sessione client

Puoi configurare per quanto tempo i client di Ricerca e Sfoglia attendono per stabilire una connessione al server di Ricerca e Sfoglia e al servizio di coordinamento (Zookeeper). Entrambi i valori di timeout sono impostati su un valore relativamente elevato, ma se si verificano problemi durante l’esplorazione del contenuto del server e i log di Vizportal e Gestione componenti in background indicano timeout durante la connessione a SOLR, prova ad aumentare queste impostazioni. Se questo non ha alcun impatto, è possibile che nel computer Tableau Server le risorse siano limitate.

searchserver.connection\_timeout\_milliseconds

searchserver.zookeeper\_session\_timeout\_milliseconds

Per modificare i valori, usa il comando `tsm configuration set`:

tsm configuration set -k searchserver.connection\_timeout\_milliseconds -v 

Per maggiori informazioni sulla chiave di configurazione `searchserver.connection_timeout_milliseconds`, vedi [searchserver.connection\_timeout\_milliseconds](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#searchserver_cx_timeout_ms).

### Timeout del controllo di integrità della connessione Zookeeper all’avvio

Quando Tableau Server è in fase di avvio, l’utilizzo delle risorse è elevato, in particolare per quanto riguarda l’utilizzo della CPU. Se Ricerca e Sfoglia non effettua una connessione al servizio di coordinamento (Zookeeper), non verrà avviato. Per evitare il problema, Tableau Server esegue un controllo di integrità sul servizio di coordinamento prima di avviare Ricerca e Sfoglia.

Se il computer Tableau Server è particolarmente occupato o se Ricerca e Sfoglia non viene avviato, aumenta questo valore di timeout.

Quando il controllo di integrità ha esito negativo, viene registrato un errore nei file control-searchserver.log: `Failed zookeeper health check. Refusing to start SOLR.`

Per aumentare il tempo di attesa di Tableau Server per la riuscita del controllo di integrità, imposta il valore di `searchserver.startup.zookeeper_healthcheck_timeout_ms` utilizzando il comando `tsm configuration set`.

tsm configuration set -k searchserver.startup.zookeeper\_healthcheck\_timeout\_ms -v <nnnnnn>

Per maggiori informazioni sulla chiave di configurazione `searchserver.startup.zookeeper_healthcheck_timeout_ms`, vedi [searchserver.startup.zookeeper\_healthcheck\_timeout\_ms](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#searchserver_zk_healthchk).