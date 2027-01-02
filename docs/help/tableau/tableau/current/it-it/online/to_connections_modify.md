---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8716cd752673be81491b0fe8cc5a9dfc08ac7a01cb466ef5547183c89b9c2db3
title: Modificare le connessioni su Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/it-it/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c747089e54a56f14e4656aa7e65d19a57fbd4f8a2b9b45a7c14f66c82051df8b
description: Edit published data source connection information on Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Modificare le connessioni su Tableau Cloud

Gli amministratori e i proprietari di origini dati possono gestire le informazioni sulla connessione di un’origine dati pubblicata. Le informazioni di connessione descrivono l’origine dati, il proprietario e come accedere ai dati. È possibile incorporare le credenziali del database nella connessione per consentire agli utenti di accedere ai dati direttamente o per abilitare gli aggiornamenti pianificati per le estrazioni. In alternativa, è possibile impostare la connessione in modo da consentire agli utenti di accedere. È inoltre possibile modificare il nome del server per i dati basati su cloud.

Il proprietario dell’origine dati o un amministratore del sito possono gestire queste informazioni direttamente nel sito. È ad esempio possibile aggiornare i tag o modificare il proprietario dell’origine dati senza dover ripubblicare l’origine dati.

1. Sul sito che contiene l’origine dati che desideri modificare, apri la pagina Esplora, quindi applica un filtro per visualizzare Tutte le origini dati.
    
    ![Pagina Esplora filtrata in base alle origini dati](/tableau/current/it-it/online/it-it/Img/connections1.png)
    
    Se è presente un numero elevato di origini dati, utilizza i filtri per ridurre l’elenco.
    
    ![Opzioni di filtro](/tableau/current/it-it/online/it-it/Img/connection_filter.png)
2. Seleziona la casella di controllo accanto all’origine dati che intendi aggiornare e, nel menu Azioni, seleziona Modifica connessione.
    
    **Nota:** per modificare il tipo di connessione degli aggiornamenti delle estrazioni per le pianificazioni online per utilizzare Tableau Cloud invece di Bridge, consulta [Modificare il tipo di connessione di un aggiornamento per utilizzare Tableau Cloud](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm#use_cloud).
3. Aggiorna le informazioni di connessione e fai clic su Salva.
    
    Per le connessioni che supportano credenziali salvate per aggiornare i dati, consulta [Aggiornare i dati utilizzando le credenziali salvate](https://help.tableau.com/current/online/it-it/to_fresh_data_saved_credentials.htm).
    
    **Nota**: il pulsante Verifica connessione non supporta le connessioni di Bridge. In alternativa alla verifica della connessione con questo pulsante, valuta se eseguire un aggiornamento manuale per testare la connessione. Per altre informazioni sull’esecuzione di un aggiornamento manuale, consulta [Avviare manualmente un’attività di aggiornamento](https://help.tableau.com/current/online/it-it/to_refresh_extract_manual.htm).
4. Aggiorna la pagina Connessioni dati (premendo F5 o Ctrl+R) affinché le modifiche diventino effettive.