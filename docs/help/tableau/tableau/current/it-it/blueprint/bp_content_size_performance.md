---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7671e4a19e997675e972b6211f32527f24dcfb36734245019e18851eaec8a13
title: Dimensioni e prestazioni dei contenuti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4465e59e30afc25f4fb442db480fe54e8b01ddd007b370979a5bda474f57896
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Passa al contenuto principale](#main-content)

# Dimensioni e prestazioni dei contenuti

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Le prestazioni rappresentano una responsabilità condivisa in Tableau Server e Tableau Cloud, perché le dashboard lente e gli aggiornamenti delle estrazioni a esecuzione prolungata possono avere effetti negativi sull’intero sistema. In base alle soglie di prestazioni definite, dovrai collaborare con gli utenti per migliorare le prestazioni, per soddisfare le aspettative. Le seguenti dashboard sono disponibili nelle [viste amministrative predefinite](https://help.tableau.com/current/blueprint/it-it/bp_administrative_views.htm#default-administrative-views) in Tableau Server e in Tableau Cloud. Per accedere alle viste amministrative in Tableau Server o Tableau Cloud, il [ruolo sul sito](https://help.tableau.com/current/server/it-it/users_site_roles.htm) deve essere Amministratore del server o Creator amministratore sito.  

1. Quali sono le dimensioni della distribuzione delle cartelle di lavoro e delle origini dati? (Ogni settimana)

![https://help.tableau.com/current/server/it-it/Img/adminview\_space.png](/tableau/current/it-it/blueprint/it-it/Img/bp_content_size_performance.png)

1. Solo per Tableau Server: quanto tempo richiede il caricamento delle viste? (Ogni settimana) - Hai definito un tempo di caricamento previsto per individuare le situazioni in cui una cartella di lavoro si carica troppo lentamente? Hai previsto una procedura per la gestione delle eccezioni?

![https://help.tableau.com/current/server/it-it/Img/adminview\_loadtime.png](/tableau/current/it-it/blueprint/it-it/Img/bp_content_size_performance_1.png)

1. Che prestazioni hanno le estrazioni? (Ogni settimana) - Osserva le estrazioni riuscite e quelle non riuscite per determinare se i tempi di aggiornamento sono troppo lunghi.

![https://help.tableau.com/current/server/it-it/Img/adminview\_extract.png](/tableau/current/it-it/blueprint/it-it/Img/bp_content_size_performance_2.png)

1. Solo per Tableau Cloud: quali sono le prestazioni dei client Bridge? (Ogni settimana)

![https://help.tableau.com/current/online/it-it/Img/adminview\_bridge\_extracts.png](/tableau/current/it-it/blueprint/it-it/Img/adminview_bridge_extracts.png)

1. Le sottoscrizioni vengono consegnate in tempo? (Ogni settimana)

![https://help.tableau.com/current/server/it-it/Img/adminview\_nonextract.png](/tableau/current/it-it/blueprint/it-it/Img/bp_content_size_performance_3.png)

## Acceleratori di Tableau

Gli [acceleratori di Tableau](https://help.tableau.com/current/pro/desktop/it-it/accelerators.htm) sono delle dashboard predefinite progettate per aiutarti a intraprendere l’analisi dei dati. La nostra raccolta di acceleratori comprende due dashboard che gli amministratori possono utilizzare per velocizzare il caricamento delle dashboard su larga scala; puoi trovare ulteriori informazioni sul [blog di Tableau](https://www.tableau.com/it-it/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Accedi alla serie completa di acceleratori di [Tableau Exchange](https://exchange.tableau.com/) e Tableau Desktop. Alcuni acceleratori sono anche disponibili per creare cartelle di lavoro in Tableau Cloud.