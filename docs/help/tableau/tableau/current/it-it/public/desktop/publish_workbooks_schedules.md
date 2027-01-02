---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ca0553d9a9a3a848f844481217a7462a240946b82979d6edc7cc3268d98d650
title: Pianificare l’aggiornamento di un’estrazione quando si pubblica una cartella di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8edf9ee577c2526638f292381ec6860b1790f3396bd4081e862247ce8773adf1
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Pianificare l’aggiornamento di un’estrazione quando si pubblica una cartella di lavoro

Quando pubblichi cartelle di lavoro che si connettono alle estrazioni, puoi impostare una pianificazione per gli aggiornamenti di quelle estrazioni, in modo che le viste in tali cartelle di lavoro rimangano aggiornate.

Le modalità di impostazione e gestione delle pianificazioni di aggiornamento dell’estrazione dipendono dalla posizione in cui si pubblicano e si modificano i tipi di dati originali.

- Quando pubblichi su **Tableau Server**, la pianificazione viene eseguita e gestita nel server.
- Quando pubblichi su **Tableau Cloud**:
    
    - Se le estrazioni provengono da dati cloud (ad esempio, Google Analytics o Salesforce), le pianificazioni vengono eseguite e gestite su Tableu Cloud.
    - Se le estrazioni provengono da dati locali o dal connettori dati Web (WDC), puoi impostare e gestire le pianificazioni degli aggiornamenti utilizzando Tableau Bridge.

**Nota:** in molte organizzazioni un gestore o un amministratore del contenuto del server gestisce tutte le pianificazioni di aggiornamento. Prima di pubblicare, è consigliabile verificare se l’amministratore dispone di linee guida per tali pianificazioni.

## Impostare una pianificazione durante la pubblicazione del contenuto

Durante il processo di pubblicazione, dopo aver fatto clic sul pulsante Pubblica, vengono visualizzate le opzioni di pianificazione appropriate per i tipi di dati e la destinazione di pubblicazione.

Se pubblichi un’origine dati multi-connessione, è necessario impostare una pianificazione di aggiornamento per ogni connessione dell’estrazione nell’origine dati.

Per utilizzare le pianificazioni di aggiornamento con connessioni a un database che richiede l’accesso, è necessario archiviare (incorporare) le credenziali di un utente di database con la connessione. Per maggiori informazioni, consulta [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/public/desktop/it-it/publishing_sharing_authentication.htm).

**Pubblicare e aggiornare su Tableau Cloud** 

Per i sottotitoli relativi all’aggiornamento di ogni tipo di dati pubblicato in Tableau Cloud, consulta [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/help.htm#to_keep_data_fresh.htm). Di seguito sono riportati alcuni esempi di elementi da conoscere:

- Se la cartella di lavoro si connette ai dati cloud, aggiungi Tableau Cloud all’elenco autorizzato del provider di dati cloud (elenco di elementi consentiti). L’intervallo di indirizzi IP per la posizione del sito è elencato in [Autorizzare l’accesso ai dati pubblicati su Tableau Cloud](https://help.tableau.com/current/public/desktop/it-it/publish_tableau_online_ip_authorization.htm)
- Tableau Bridge viene avviato durante il processo di pubblicazione se l’origine dati o la cartella di lavoro si connette ai dati locali.
    
    Tableau Bridge supporta l’autorizzazione standard del database e non può aggiornare i dati connessi tramite OAuth. Per saperne di più, consulta [Utilizzare Tableau Bridge per espandere le opzioni di freschezza dei dati](https://help.tableau.com/current/online/it-it/help.htm#to_sync_local_data.htm).
- Quando pubblichi un’origine dati multi-connessione su Tableau Cloud, se una qualsiasi connessione richiede l’utilizzo di Tableau Bridge, è necessario utilizzarlo per aggiornare _tutte_ le connessioni nell’origine dati.
    
    Supponiamo, ad esempio, di pubblicare un’origine dati con una connessione di estrazione in un dato MySQL ospitato nel cloud e una connessione live in un database di SQL Server locale. Sebbene Tableau Cloud supporti l’aggiornamento dei dati MySQL ospitati, in questo caso è necessario utilizzare il client Bridge per mantenere sia le connessioni SQL Server che le connessioni MySQL.
    
    Per informazioni sull’utilizzo delle connessioni live e di estrazione in un’origine dati, consulta [lnformazioni sull’utilizzo di origini dati multi-connessione](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.html%23aboutmulticonnection).

### Aggiornamento delle estrazioni di connettore dati Web

Quando pubblichi una cartella di lavoro con un’origine dati WDC (Web data connector), è necessario _importare_ il connettore dati Web in modo da poter configurare una pianificazione di aggiornamento. È possibile farlo solo su Tableau Server. Per informazioni, consulta [Connettori dati Web in Tableau Server](https://help.tableau.com/current/server/it-it/help.htm#datasource_wdc.htm#refreshing_extracts) nella Guida di Tableau Server.

Per informazioni sull’aggiornamento delle origini dati dei connettori dati web pubblicate in Tableau Cloud, consulta [Utilizzare Tableau Bridge per espandere le opzioni di freschezza dei dati](https://help.tableau.com/current/online/it-it/help.htm#to_sync_local_data.htm) nella Guida di Tableau Cloud.