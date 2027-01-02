---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 875f2910d3fac4f9ab1a495ab3994da111db6309b332a47fd080704b7322a058
title: Processo di Gestione componenti in background di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_backgrounder.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_backgrounder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69cd21fc7bea1468e163070a7a244dfc698422ca9b61b7f2b77c1c62745d0d55
description: Understand the Tableau Server Backgrounder process that runs server jobs.
---
[Passa al contenuto principale](#main-content)

# Processo di Gestione componenti in background di Tableau Server

Il processo Gestione componenti in background esegue i processi del server, inclusi gli aggiornamenti delle estrazioni, le sottoscrizioni, le esecuzioni dei flussi e gli avvisi basati sui dati. I processi sono eseguiti sia da attività pianificate che quando vengono avviati manualmente utilizzando i comandi "Esegui ora", l’API REST o tabcmd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Backgrounder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Backgrounder  è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Backgrounder  si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>backgrounder</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede se un processo di Gestione componenti in background è inattivo? Per i processi nel processo Gestione componenti in background non riuscito, viene eseguito un nuovo tentativo dopo il ripristino dagli errori del processo Gestione componenti in background. La maggior parte dei processi in background è pianificata per l’esecuzione periodica e la stessa attività in background verrà eseguita normalmente in base al successivo orario pianificato da un processo di Gestione componenti in background funzionante.

I processi di Gestione componenti in background non riusciti vengono automaticamente riavviati a condizione che il computer stesso sia integro e i processi non riusciti verranno tentati.

Per rendere il processo di Gestione componenti in background a disponibilità elevata, ti consigliamo di configurare una o più istanze da eseguire su più nodi del cluster.

## Gestione delle risorse di Gestione componenti in background

Come accennato in precedenza in questo argomento, i processi di Gestione componenti in background eseguono attività sul server e possono richiedere notevoli risorse. Ci sono diversi modi in cui puoi gestire le risorse richieste da Gestione componenti in background per eseguire le attività sul server:

- Aumenta il numero di istanze su un nodo specifico: Gestione componenti in background è a thread singolo. Può avviare un solo processo alla volta. L’aggiunta di altre istanze di Gestione componenti in background a un nodo può aumentare il numero di processi che possono essere eseguiti in parallelo su tale nodo, ma tieni presente che ogni processo avviato può utilizzare più thread. Puoi aggiungere istanze di Gestione componenti in background fino alla metà del numero di core. Quando devi decidere quante istanze di Gestione componenti in background eseguire e dove, considera che ogni processo di Gestione componenti in background avviato per un processo può utilizzare più thread, pertanto l’aggiunta di istanze di Gestione componenti in background può limitare l’efficacia di ogni processo. Tieni anche presente come altri processi server influenzeranno la capacità disponibile di ogni computer.
- Isola il processo di Gestione componenti in background: se esegui Tableau Server su un cluster multi-nodo, puoi dedicare uno o più nodi per l’esecuzione di Gestione componenti in background. Per maggiori informazioni, consulta [Configurazioni di base consigliate](https://help.tableau.com/current/server-linux/it-it/server_baseline_config.htm).
- Ruoli dei nodi: puoi anche separare il tipo di processi o il carico di lavoro eseguito da Gestione componenti in background su un nodo. Ad esempio, è possibile avere un nodo dedicato solo all’esecuzione degli aggiornamenti delle estrazioni. Per maggiori informazioni, consulta [Gestione del carico di lavoro attraverso i ruoli dei nodi](https://help.tableau.com/current/server-linux/it-it/server_node_roles.htm).
- Impedisci agli utenti di eseguire manualmente i processi: attualmente gli utenti possono eseguire gli aggiornamenti delle estrazioni, l’esecuzione di flussi e le sottoscrizioni utilizzando l’interfaccia Web, l’API REST e i comandi tabcmd. Tali operazioni, inoltre, possono essere eseguite in qualsiasi momento della giornata. Questo può richiedere le risorse del server in periodi in cui questo è impegnato in altre attività. A partire da Tableau Server 2020.1, una nuova impostazione Esegui ora permette all’amministratore del server di scegliere se consentire o meno agli utenti di eseguire manualmente i processi. Disabilitando l’opzione Esegui ora, puoi avere un maggiore controllo dell’utilizzo dei processi di Gestione componenti in background, nonché prevedere meglio il carico. Questa impostazione non è applicabile né influisce sui processi generati per attività pianificate. Per maggiori informazioni sulla configurazione di questa impostazione, consulta [Impostazioni del server (Generale e Personalizzazione)](https://help.tableau.com/current/server-linux/it-it/maintenance_set.htm).

## Contenuti correlati

- [Miglioramento delle prestazioni di sincronizzazione dei gruppi](https://help.tableau.com/current/server-linux/it-it/groups_globalsync.htm#Improvin)