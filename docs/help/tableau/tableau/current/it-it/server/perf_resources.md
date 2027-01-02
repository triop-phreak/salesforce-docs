---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ba28a9abe2897bc2ed16635c6a0b6a4fd1d8914de023ea56ce5e745dbc5bbeb
title: Strumenti di monitoraggio delle prestazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/it-it/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a2a3d557c5c4edb03e8aec585139a5a346b8f0e838cfa9cb588a3eb05d23b77
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Passa al contenuto principale](#main-content)

# Strumenti di monitoraggio delle prestazioni

In questo argomento vengono descritte le risorse esterne che è possibile utilizzare per monitorare e ottimizzare le prestazioni.

Tableau Server include diversi strumenti che puoi utilizzare per monitorare le prestazioni e l’integrità del server. Per maggiori informazioni su questi strumenti, consulta [Panoramica di Monitoraggio delle prestazioni](https://help.tableau.com/current/server/it-it/perf_monitor.htm).

**Dichiarazione di non responsabilità:** questo argomento include informazioni su prodotti di terze parti e supportati dalla community. Tieni presente che, sebbene compiamo ogni sforzo per mantenere i riferimenti a contenuti di terze parti e della community accurati e aggiornati, le informazioni che forniamo qui potrebbero cambiare senza preavviso. Per le informazioni più aggiornate, consulta la documentazione relativa ai prodotti qui di seguito indicata. Per maggiori informazioni sugli strumenti supportati dalla community, consulta [Support levels for IT and developer tools](https://www.tableau.com/it-it/support-levels-it-and-developer-tools).

- [TabJolt](https://github.com/tableau/tabjolt). Uno strumento di test del carico e delle prestazioni che puoi utilizzare per comprendere in che modo Tableau Server si ridimensiona in base ai carichi di lavoro e al tuo ambiente e che ti fornisce informazioni in merito alle tue esigenze di scalabilità e capacità. Di seguito sono riportati alcuni casi di utilizzo principali per TabJolt:
    
    - Per stabilire una linea di base per le prestazioni del server e per testare le distribuzioni prima di distribuirle agli ambienti di produzione.
    - In un nuova installazione di Tableau Server, per comprendere in che modo il nuovo server viene ridimensionato in base all’ambiente, in particolare in termini di hardware e di carico di lavoro?
    - Prima di eseguire l’aggiornamento, la nuova versione verrà ridimensionata in base al tuo ambiente.
    - Questa operazione viene eseguita per individuare la tua configurazione ottimale per la distribuzione del server, considerando l’hardware, le cartelle di lavoro e gli ambienti presenti.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). Uno strumento che consente di riprodurre il traffico utente basato su log di un Tableau Server rispetto a qualsiasi altro server o configurazione. Riproduce le sessioni a utente singolo o multiutente di Tableau Server. Di seguito vengono indicati alcuni metodi per utilizzare Replay:
    
    - Per riprodurre sessioni specifiche di Tableau Server e filtrarle in base all’ora di inizio o all’ID richiesta.
    - Per simulare le condizioni di carico in modo da poter verificare come scalare e bilanciare le installazioni di Tableau Server.
    - Per effettuare test di regressione eseguendo e confrontando gli scenari utente end-to-end per gli aggiornamenti di Tableau Server.
    - Per acquisire e segnalare eccezioni HTTP che si verificano in una sessione a singolo utente.
    - Per riprodurre un difetto, in modo da poterlo risolvere e verificare che sia stato corretto.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Uno strumento di esplorazione che cattura le metriche delle prestazioni in qualsiasi cartella di lavoro, sia su Tableau Desktop che Tableau Server Ecco alcune modalità con cui può essere utilizzato:
    
    - Per individuare cartelle di lavoro lente sul server.
    - Per convalidare i miglioramenti delle prestazioni o le regressioni dopo aver apportato modifiche alla configurazione del server o alla topologia.
    - Per verificare che le cartelle di lavoro e le dashboard vengano caricate correttamente dopo l’aggiornamento a una nuova versione di Tableau Server.
    - Per assicurarsi che le cartelle di lavoro funzionino ancora correttamente dopo che l’origine dati è stata modificata.
- [TabMon](https://github.com/tableau/TabMon). Uno strumento di monitoraggio che utilizza Windows Performance Monitor e Java Management Extension per registrare i dati sulle prestazioni di Tableau Server in un database PostGreSQL.
- [Microsoft System Center](https://www.microsoft.com/en-us/cloud-platform/system-center-2012-r2). Un insieme di prodotti per la gestione dei server per il monitoraggio, la configurazione, l’automazione e altro ancora.
- [Sitescope](https://software.microfocus.com/en-us/products/sitescope-application-monitoring/overview). Uno strumento di monitoraggio delle applicazioni senza agente.
- [Zabbix](http://www.zabbix.com/). Uno strumento di monitoraggio open-source in tempo reale.
- [Splunk](http://www.splunk.com/). Uno strumento per il monitoraggio e l’analisi dei dati del computer, inclusi i log.
- [Graylog](https://www.graylog.org/). Uno strumento open-source di gestione del registro.