---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83f4f88a6d466ce987fed11ea354ac3c30df17f1ec83c0392446ad6c386781a4
title: Connettersi ai dati in cloud privato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0505cee0a5a1712c757d0095c73b0a3b2d047f3acf017cd178073bf5d506050b
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Connettersi ai dati in cloud privato

In questo argomento viene descritto come un proprietario di un’origine dati può pubblicare un’origine dati che si connette a dati cloud, come Amazon Redshift e Snowflake, accessibili solo da una rete privata.

Le origini dati che si connettono a dati in un cloud privato si basano su Tableau Bridge per mantenere aggiornati i dati. Nella maggior parte dei casi, Tableau Cloud rileverà automaticamente che è necessario Bridge come parte del processo di pubblicazione. Tuttavia, in alcuni casi, potrebbe essere necessario configurare manualmente la connessione per garantire che venga utilizzato Bridge.

Non sono necessarie ulteriori operazioni per utilizzare Bridge durante la pubblicazione di [connessioni virtuali](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm) che si connettono ai dati cloud.

Le attività descritte in questo argomento presuppongono che Bridge sia già stato configurato e venga gestito dall’amministratore del sito.

Bridge supporta l’aggiornamento dei dati per le origini dati incorporate nelle cartelle di lavoro. Consulta [Utilizzo di origini dati incorporate](https://help.tableau.com/current/online/it-it/to_bridge_eds.htm).

## Limitazioni

Bridge non supporta le connessioni live per alcune origini dati basate su cloud privato. Queste includono Google Drive, Box, OneDrive, Dropbox e Azure Data Lake Storage Gen2. Utilizza le connessioni di estrazione per mantenere aggiornati i dati. Utilizza la versione del client Bridge 20224.23.0209.1653 o successiva quando ti connetti a queste origini dati basate su cloud privato. Dopo aver aggiornato il client, ripubblica le origini dati.

## Impostare pianificazioni per origini dati basate su cloud privato

Utilizza la procedura seguente per garantire che vengano utilizzate le pianificazioni Bridge per mantenere aggiornate le estrazioni delle origini dati basate su cloud privato.

1. Segui i passaggi da 1 a 7 nell’argomento [Pubblicare un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm)nella Guida dell’utente di Tableau.
2. Se non hai già eseguito l’accesso a Tableau Cloud, accedi e passa all’origine dati.
3. Nella pagina dell’origine dati fai clic sulla scheda Connessioni e seleziona la casella di controllo accanto alla connessione.
4. Dal menu a discesa Azioni accanto alla connessione, seleziona Modifica connessione.
5. Nella finestra di dialogo, accanto a Tipo di rete, seleziona il pulsante di opzione Rete privata e fai clic su Salva.
    
    ![Finestra di dialogo Modifica connessione con le opzioni Tipo di rete evidenziate, ovvero Tableau Online e Rete privata.](/tableau/current/it-it/online/it-it/Img/bridge_site_editconnection_private.png)
    
    **Informazioni sulla modifica del tipo di rete**
    
    La modifica del tipo di rete non comporta la modifica del tipo di rete utilizzato dalle pianificazioni esistenti per l’origine dati.
    
    Se modifichi il tipo di rete per un’origine dati a cui è associata una pianificazione esistente, devi creare una nuova pianificazione. Questo significa anche che, se è stata creata una pianificazione di aggiornamento prima di modificare il tipo di rete, è necessario eliminarla prima di utilizzare l’opzione Esegui ora . Per maggiori informazioni sull’eliminazione di una pianificazione di aggiornamento, consulta [Eliminare una pianificazione di aggiornamento](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#schedule_delete).
    
    Puoi procedere al passaggio successivo in modo che una pianificazione di aggiornamento di Bridge precedente venga eliminata automaticamente quando crei una nuova pianificazione di aggiornamento basata su Bridge.
6. Esegui una di queste procedure, a seconda della pianificazione da configurare:
    
    - Per una pianificazione legacy di Bridge, attieniti alla procedura descritta in [Aggiungere o aggiornare una pianificazione esistente](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#new_change_after_publish).
    - Per una pianificazione legacy di Bridge, attieniti alla procedura descritta in [Aggiungere una nuova pianificazione Bridge legacy o aggiornarne una esistente](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#Add).
    
    **Nota:** se in precedenza è stata impostata una pianificazione di aggiornamento di Tableau Cloud, questa verrà eliminata automaticamente quando si salva la pianificazione dipendente da Bridge.
7. Fai clic sul pulsante Pianifica aggiornamento.

## Pubblicare origini dati basate su cloud privato che utilizzano connessioni live

Utilizza la procedura seguente per garantire che vengano utilizzate le query live Bridge per mantenere aggiornate le origini dati basate su cloud privato.

Bridge non supporta l’aggiornamento delle connessioni live con i pool per alcune origini dati basate su cloud privato. Per maggiori informazioni, consulta [Limitazioni](#limitations).[Limitazioni](#limitations)

1. In Tableau Desktop crea l’origine dati.
2. Seleziona Server > Pubblica origine dati per avviare il processo di pubblicazione. Se non hai ancora effettuato l’accesso a Tableau Cloud, ti verrà richiesto di farlo.
3. Nella finestra di dialogo Pubblica origine dati in Tableau Cloud configura le varie opzioni per l’origine dati e assicurati di effettuare le seguenti operazioni:
    
    - In Autenticazione fai clic su Modifica e seleziona Password incorporata.
    - A seconda dei dati a cui è connessa l’origine dati o della configurazione dell’origine dati, la finestra di dialogo può pubblicare una connessione live per impostazione predefinita o fornire la possibilità di pubblicare una connessione live o un’estrazione. Se sono disponibili opzioni, seleziona Mantieni la connessione a un’origine dati live.
4. Fai clic sul pulsante Pubblica. Verrà visualizzata una finestra di dialogo.
5. Nella finestra di dialogo fai clic sul pulsante Pubblica con Bridge. Verrà aperta una finestra del browser in Tableau Cloud.
    
    ![Un messaggio di errore di Tableau Cloud potrebbe consigliare di aggiungere Tableau Cloud all’elenco dei provider di dati autorizzati.](/tableau/current/it-it/online/it-it/Img/bridge_publish_vpc_live.png)
6. Nella finestra di dialogo Pubblicazione completata, fai clic sul pulsante Fine.
7. Nella pagina dell’origine dati fai clic sulla scheda Connessioni e seleziona la casella di controllo accanto alla connessione.
8. Nella finestra di dialogo, accanto a Tipo di rete, se non è selezionato automaticamente, seleziona il pulsante di opzione Rete privata e fai clic su Salva.
    
    ![Finestra di dialogo Modifica connessione con le opzioni Tipo di rete evidenziate, ovvero Tableau Online e Rete privata.](/tableau/current/it-it/online/it-it/Img/bridge_site_editconnection_private.png)

## Pubblicare origini dati basate su cloud privato abilitate con OAuth

Tableau Bridge supporta OAuth durante la connessione ai dati privati che utilizzano OAuth e ai dati pubblici che utilizzano OAuth quando vengono uniti ai dati privati. Per la maggior parte delle origini dati, sono supportate le connessioni live e i dati estratti. Per un elenco dei connettori Bridge supportati da OAuth, consulta [Autenticazione](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#Authenti).

**Nota**: per le origini dati di Azure, l’origine dati deve essere pubblicata tramite Tableau Cloud anziché Tableau Desktop quando si utilizza OAuth come tipo di autenticazione.

Sia le credenziali salvate che i connettori con keychain gestiti sono supportati da OAuth. Il tipo di funzionalità dipende dal connettore utilizzato.

1. In Tableau Desktop, connettiti ai tuoi dati ospitati in un database cloud privato.
2. A seconda del connettore, potrebbe venirti richiesto di scegliere il tipo di autenticazione. Se sono disponibili delle opzioni, seleziona Accesso con OAuth.
3. Si apre la pagina Origine dati per preparare i dati all’analisi e iniziare a creare la vista.
4. Scegli se pubblicare come connessione live o come estratto. Alcune origini dati, come Salesforce, non supportano le connessioni live.
5. Per gli estratti, fare clic sulla scheda Foglio per creare e salvare l’estratto.
6. Seleziona Server > Pubblica origine dati per avviare il processo di pubblicazione. Se non hai ancora effettuato l’accesso a Tableau Cloud, ti verrà richiesto di farlo.
7. In Autenticazione, fai clic per selezionare il tipo di autenticazione. Le opzioni visualizzate dipendono dall’origine dati. Nella maggior parte dei casi, sono consigliate le credenziali salvate. Per maggiori informazioni, consulta [Aggiornare i dati utilizzando le credenziali salvate](https://help.tableau.com/current/online/it-it/to_fresh_data_saved_credentials.htm).

- Se hai salvato l’origine dati delle credenziali in Impostazioni account personale, seleziona Incorpora <_nome origine dati_\>.
- Per i dati estratti, scegli se consentire l’accesso all’aggiornamento. Quando si consente l’accesso all’aggiornamento per le estrazioni, viene richiesto di impostare una pianificazione. Per pianificare un aggiornamento è necessario utilizzare le credenziali incorporate.

9. Quando è richiesto Bridge, la tua connessione verrà rilevata come privata durante l’operazione di pubblicazione. Per modificare lo stato della connessione di rete, fai clic sul menu Azioni e seleziona Modifica connessione.