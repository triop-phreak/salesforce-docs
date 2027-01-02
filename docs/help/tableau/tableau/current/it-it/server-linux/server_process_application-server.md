---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dfd4340b45f40d52a2b9df83ecf94d398d61d2c25a6586b0a84a7ad2987e12f
title: Server applicazioni di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f374a8cb6e6ea109c7dbe879599a3576f0e8ebbf306f53c0d2d555043307e27
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Passa al contenuto principale](#main-content)

# Server applicazioni di Tableau Server

Server applicazioni (VizPortal) gestisce le chiamate dell’applicazione Web e delle API REST. Server applicazioni supporta inoltre la navigazione e la ricerca. Per garantire la disponibilità elevata di Server applicazioni, configura le istanze in ogni nodo del cluster di Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Application Server è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Application Server si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede quando un processo Server applicazioni ha esito negativo? Le richieste gestite da tale istanza avranno esito negativo, ma le successive richieste verranno indirizzate ad altri processi Server applicazioni in esecuzione. Supponendo che il nodo contenente Server applicazioni non riuscito sia in esecuzione, il processo non riuscito dovrebbe essere riavviato automaticamente entro pochi secondi.

## Risoluzione dei problemi relativi al server applicazioni

A partire dalla versione 2024.2.0, gli amministratori possono abilitare i dati ART (Activity and Resource Tracing) per risolvere i problemi relativi al server applicazioni. I dati ART acquisiti forniscono informazioni dettagliate sull’utilizzo della memoria e della CPU. Queste possono essere utili se il tuo server è soggetto a riavvii di [Gestione risorse del server (SRM)](https://help.tableau.com/current/server-linux/it-it/perf_guidelines.htm#SRM) a causa della saturazione della memoria nativa con il server applicazioni (VizPortal).

**Importante:** quando si abilita ART, vengono scritte voci aggiuntive nei log java e cpp di VizPortal. È consigliabile non lasciare ART abilitato al termine dell’indagine. Assicurati di disabilitare ART per evitare l’utilizzo di spazio su disco aggiuntivo.

### Abilitare i dati ART in Tableau Server

Per abilitare i dati ART:

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui i seguenti comandi tsm:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Per impostazione predefinita, i log del server applicazioni sono disponibili in questo percorso:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### Disabilitare ART

Disabilita i dati ART dopo aver completato l’indagine. Per disabilitare ART, esegui i seguenti comandi da un prompt dei comandi:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart