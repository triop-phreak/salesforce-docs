---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16e6c6c8740578dcd132966fa3f9c78ccf8610a49f252b1d1028feb3bc485f87
title: Viste amministrative per le misurazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a34ee884359d4f9329f91213dfe2f8a0ae2ab15e20b642a32cbc443784c4d3d
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Passa al contenuto principale](#main-content)

# Viste amministrative per le misurazioni

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

I dati del repository di Tableau Server o di Admin Insights di Tableau Cloud verranno analizzati utilizzando le viste amministrative predefinite e quelle personalizzate. Le viste amministrative sono delle dashboard incluse in Tableau Server e in Tableau Cloud che aiutano a capire come gli utenti interagiscono con i contenuti. Gli amministratori del sito hanno accesso alle [viste amministrative](https://help.tableau.com/current/server/it-it/adminview.htm) predefinite. Per passare alle viste amministrative, nella pagina dello stato del server o dello stato del sito, si procede come mostrato di seguito.

<table style="width: 100%;"><tbody><tr><td>Stato del server</td><td>Stato del sito</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/it-it/Img/nav_status_multi_site_serveradmin.png" alt="Menu con le opzioni Home, Esplora, Preferiti, Recenti, Utenti, Gruppi, Pianificazioni, Attività, Stato del server e Impostazioni."></td><td><img src="https://help.tableau.com/current/blueprint/it-it/Img/nav_status_multi_site_serveradmin01.png" alt="Menu con le opzioni Home, Esplora, Preferiti, Recenti, Utenti, Gruppi, Pianificazioni, Attività, Stato del server e Impostazioni."></td></tr></tbody></table>

Di seguito puoi trovare brevi descrizioni delle viste amministrative predefinite del sito. Gli amministratori del sito dovranno visualizzarle ogni settimana per capire il comportamento degli utenti.

- Traffico verso le viste - Utilizzo e utenti per le viste pubblicate. Confronta il traffico con le dimensioni previste del pubblico. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_serveract.htm))
- Traffico verso le origini dati - Utilizzo e utenti per le origini dati pubblicate. Confronta il traffico con le dimensioni previste del pubblico. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_datasources.htm))
- Traffico verso le origini dati connesse a Bridge - ([Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview_bridge_datasources.htm))
- Azioni di tutti gli utenti - Azioni compiute da tutti gli utenti per vedere le attività del sito. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_users_all.htm))
- Azioni di utenti specifici - Azioni per un utente specifico, inclusi gli elementi utilizzati. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_user.htm))
- Azioni di utenti recenti - Azioni recenti degli utenti, inclusi data e ora dell’ultima azione e il tempo di inattività. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_users_recent.htm))
- Attività in background per estrazioni - Dettagli delle attività di estrazione completate, in corso e non riuscite, con i dettagli completi della causa dell’errore. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview_backgrnd.htm))
- Estrazioni Bridge - ([Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview_bridge_extract.htm))
- Attività in background per non estrazioni - Dettagli delle attività non di estrazione in background completate, in corso e non riuscite, con i dettagli completi della causa dell’errore. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview_backgrnd_nonextract.htm))
- Statistiche per i tempi di caricamento - Visualizza i tempi di caricamento e la cronologia delle prestazioni. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_stats_load_time.htm))
- Statistiche per l’utilizzo dello spazio - Spazio utilizzato dalle cartelle di lavoro e dalle origini dati pubblicate, comprese le estrazioni e le connessioni live. ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview_space.htm))
- Contenuto inutilizzato - ([Tableau Server](https://help.tableau.com/current/server/it-it/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/it-it/adminview-stale-content.htm))

Le viste amministrative personalizzate sono utili per un’analisi più approfondita dei comportamenti degli utenti e dei KPI specifici che l’organizzazione ha individuato. L’amministratore di Tableau Server estrarrà e pubblicherà la cartella di lavoro delle viste amministrative predefinite e le relative origini dati affinché altri possano comprendere meglio i dati, i contenuti e il comportamento degli utenti.

Gli utenti e i responsabili di progetto che gestiscono i contenuti (pur non essendo amministratori completi) potranno visualizzare e misurare il consumo. Gli amministratori di Tableau Server e del sito, con la pubblicazione della cartella di lavoro delle viste amministrative predefinite, potranno configurare degli [avvisi basati sui dati](https://help.tableau.com/current/pro/desktop/it-it/data_alerts.htm), ad esempio per eventuali tempi di caricamento eccessivi o per individuare le cartelle di lavoro e le origini dati le cui dimensioni superano i limiti previsti. Questo significa che se definisci uno standard secondo cui le dimensioni delle estrazioni devono essere inferiori a 1 GB, verrà emesso un avviso per qualsiasi elemento di dimensioni pari o superiore a 1 GB nella vista Statistiche per l’utilizzo dello spazio. Inoltre sono disponibili le origini dati supportate dalla community, note come [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights): si possono scaricare da GitHub.

Di seguito sono indicate le origini dati di Tableau Server Insights:

- TS Background Tasks (Attività in background TS) - Prevalentemente per l’analisi delle attività di aggiornamento delle estrazioni e delle sottoscrizioni eseguite nei processi di gestione componenti in background.
- TS Content (Contenuto TS) - Riepilogo sintetico dei dati per ogni vista, cartella di lavoro e origine dati pubblicata su Tableau Server.
- TS Data Connections (Connessioni dati TS) - Si usa per la mappatura delle cartelle di lavoro e delle origini dati pubblicate rispetto alle connessioni di dati sottostanti. È utile per rispondere alle domande su quali cartelle di lavoro si collegano a specifiche origini dati, che quindi si collegano a un database.
- TS Events (Eventi TS) - Un’origine dati di livello superiore per il controllo, che mostra gli eventi che si verificano su Tableau Server: utenti che accedono, che consultano le viste, che pubblicano contenuti e così via.
- TS Users (Utenti TS) - Informazioni aggregate sull’attività degli utenti.
- TS Web Requests (Richieste Web TS) - Richieste inoltrate tramite il componente per server Web di Tableau Server. È utile per capire l’interazione tra l’utente e le visualizzazioni, oltre che per il monitoraggio delle prestazioni.

Gli amministratori del sito Tableau Cloud creeranno il progetto Admin Insights e le origini dati. Inizialmente questo progetto e i suoi contenuti sono visibili solo agli amministratori del sito. Gli amministratori del sito Tableau Cloud devono considerare chi può trarre vantaggio da questi dati e assegnare le opportune autorizzazioni. Di seguito sono riportate le origini dati di Admin Insights di Tableau Cloud:

- TS Events (Eventi TS) - Un’origine dati di livello superiore per il controllo, che mostra gli eventi: utenti che accedono, che consultano le viste, che pubblicano contenuti e così via.
- TS Users (Utenti TS) - Informazioni aggregate sull’attività degli utenti.