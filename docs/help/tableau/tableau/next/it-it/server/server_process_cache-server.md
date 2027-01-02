---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d46a39cd6a070f052a754d21153207f6673d37f9451e2a83f621ba1314de602e
title: Cache Server di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server_process_cache-server.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38e988883497c1c60ddda023e2f05a02cba74b72f8cdd3444c41551b85054c58
description: Understand the Tableau Server Cache Server process for query caching.
---
[Passa al contenuto principale](#main-content)

# Cache Server di Tableau Server

Cache Server offre una cache di query esterna condivisa. Si tratta di una cache di coppie chiave/valore che contengono informazioni provenienti dalle query precedenti per velocizzare le richieste future. Per rendere Cache Server a disponibilità elevata, configura uno o più processi Cache Server in più nodi del cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Cache Server  è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Cache Server  si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>cacheserver</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Che cosa succede quando il processo Cache Server viene arrestato? Le conseguenze sono relativamente occasionali. Tableau Server continuerà a funzionare, ma le azioni potrebbero richiedere più tempo in quanto non sono disponibili i risultati nella cache. Quando le query vengono riavviate, Cache Server riavviato viene ripopolato, accelerando alla fine le operazioni per gli utenti finali. In effetti, Cache Server non ha un impatto sulla disponibilità; tuttavia, ha un impatto sui diversi scenari di prestazioni degli utenti finali.

Per ridurre l’impatto sulle prestazioni degli utenti, esegui più processi di questo tipo nel cluster. Ti consigliamo di installare al massimo sei istanze di cache server, limitando a due il numero per ogni nodo. I nostri test indicano che l’installazione di più di sei istanze di cache server in totale in un’installazione di Tableau Server non offre alcun miglioramento e potrebbe avere un impatto negativo sulle prestazioni.

Un processo Cache Server non riuscito viene riavviato automaticamente. Purché il computer stesso sia integro, il processo di Cache Server verrà avviato nuovamente.