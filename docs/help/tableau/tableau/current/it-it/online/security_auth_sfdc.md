---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7f17d98f0a7905dea838b61b056d6619ce735b0b770a631db6fb23b64a45478
title: Autenticazione Salesforce
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/it-it/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd6f6352aac4c7db9d855c11baee2d2e01bec7755403c9899ffc82ae0a14e89b
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Autenticazione Salesforce

Se l’organizzazione utilizza Salesforce, puoi abilitare Tableau Cloud o Tableau Cloud Manager (TCM) per l’utilizzo degli account Salesforce per l’accesso Single Sign-On (SSO) con l’autenticazione a più fattori (MFA) tramite OpenID Connect. A partire dalla primavera del 2021, Tableau supporta l’autenticazione Salesforce come tipo di autenticazione. A partire da ottobre 2024, TCM supporta l'autenticazione Salesforce.

Quando abiliti l’autenticazione Salesforce, gli utenti vengono indirizzati alla pagina di accesso Salesforce per immettere le proprie credenziali, memorizzate e gestite da Salesforce. Questo scenario supporta anche gli scenari in cui Salesforce esegue la federazione dell’autenticazione con un altro IdP.

## Requisiti per il nome utente

Il nome utente utilizzato nell’organizzazione Salesforce deve corrispondere al campo del nome utente in Tableau Cloud o TCM. Entrambi questi nomi utente sono in formato e-mail, sebbene non possano essere utilizzati come indirizzi e-mail. Verifica che questi attributi corrispondano. In caso contrario, configura il tipo di autenticazione Salesforce, quindi consulta di seguito la sezione [Nomi utente non corrispondenti](#mismatch).

## Modificare e configurare il tipo di autenticazione

Se la tua organizzazione utilizza già Salesforce, l’impostazione del tipo di autenticazione su Salesforce in Tableau Cloud o TCM è un processo in tre fasi.

**Per Tableau Cloud**

1. In Salesforce, installa il [pacchetto dell’app connessa Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Per consentire agli utenti di accedere a Tableau Cloud dalla tua organizzazione, gestisci l’accesso all’app connessa assegnando i profili o gli insiemi di autorizzazioni appropriati. Inoltre, imposta l’app connessa come pre-approvata dall’amministratore. Per maggiori informazioni, consulta [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US).
2. In Tableau Cloud passa all’autenticazione Salesforce eseguendo la procedura seguente:
    
    1. In Tableau Cloud accedi come amministratore del sito.
    2. Seleziona Impostazioni > Autenticazione, fai clic sul pulsante Nuova configurazione e seleziona Salesforce dal menu a discesa Autenticazione.
    3. Immetti un nome per la configurazione.  
        
        **Nota:** Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate.
    4. (Facoltativo) Se hai configurato l’organizzazione Salesforce per utilizzo di un dominio personalizzato per l’accesso degli utenti, dovrai configurare Tableau Cloud per reindirizzare gli utenti alla pagina di accesso. Fai clic su Modifica il mio dominio per inserire il dominio Salesforce. Tableau Cloud verificherà il dominio e lo aggiungerà come URL di accesso.
    
    ![](/tableau/current/it-it/online/it-it/Img/to_site_auth_salesforce.png)
3. Aggiungi i nuovi utenti (o aggiorna gli utenti precedenti) per l’utilizzo di Salesforce come tipo di autenticazione configurato.
    
    - Per aggiungere utenti, consulta [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
    - Per aggiornare il metodo di autenticazione di un utente, consulta [Impostare il tipo di autenticazione utente](https://help.tableau.com/current/online/it-it/users_set_auth_type.htm).

**Per TCM**

1. In Salesforce installa il [pacchetto dell’app connessa Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Per consentire agli utenti di accedere a TCM dalla tua organizzazione, gestisci l’accesso all’app connessa assegnando i profili o gli insiemi di autorizzazioni appropriati. Inoltre, imposta l’app connessa come pre-approvata dall’amministratore. Per maggiori informazioni, consulta [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US).
2. In TCM passa all’autenticazione Salesforce eseguendo la procedura seguente:
    
    1. In TCM accedi come amministratore cloud.
    2. Seleziona Impostazioni > Autenticazione e seleziona la casella di controllo Abilita un metodo di autenticazione aggiuntivo.
    3. Dal menu a discesa Autenticazione seleziona Salesforce.
    4. (Facoltativo) Se hai configurato l’organizzazione Salesforce per utilizzo di un dominio personalizzato per l’accesso degli utenti, dovrai configurare TCM per reindirizzare gli utenti alla pagina di accesso. Fai clic su Modifica il mio dominio per inserire il dominio Salesforce. TCM verificherà il dominio e lo aggiungerà come URL di accesso.
3. Aggiungi i nuovi utenti (o aggiorna gli utenti precedenti) per l’utilizzo di Salesforce come tipo di autenticazione configurato.
    
    - Per aggiungere utenti, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).
    - Per aggiornare il metodo di autenticazione di un utente, consulta [Impostare il tipo di autenticazione utente](https://help.tableau.com/current/online/it-it/users_set_auth_type.htm).

## Risoluzione dei problemi

### Nomi utente non corrispondenti

Se gli utenti esistenti in Tableau Cloud utilizzano nomi utente che non corrispondono ai rispettivi nomi utente in Salesforce, procedi come segue:

1. Cambia l’utente esistente di Tableau Cloud in un ruolo del sito Senza licenza per evitare il consumo di licenze.
2. Aggiungi il nuovo utente di Tableau Cloud per l’autenticazione Salesforce, assicurandoti che il nome utente corrisponda al nome utente nella tua organizzazione Salesforce.
3. Se necessario, trasferisci al nuovo utente i contenuti di proprietà del nome utente precedente in Tableau Cloud.

### Accesso non riuscito con OAUTH\_APP\_BLOCKED nell’URL restituito

Questo problema si verifica quando un utente configurato con l’autenticazione Salesforce tenta di accedere e non viene reindirizzato. Tableau Cloud visualizzerà un messaggio:

Accesso non riuscito. Riprova.

Se continui a ricevere questo messaggio, acquisisci le seguenti informazioni sullo stato e inviale all’assistenza clienti.

Inoltre, l’URL restituito nel browser dell’utente include la seguente stringa:

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Questo indica che l’applicazione connessa in Salesforce è stata bloccata dalla tua organizzazione. Alcuni clienti Salesforce attenti alla sicurezza bloccano tutte le applicazioni connesse e implementano la funzionalità dell’elenco consentiti delle API, che impedisce il funzionamento dell’applicazione connessa.

Per risolvere questo problema, assicurati che l’applicazione connessa [Tableau Cloud - Salesforce User Login via OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) sia installata e che siano applicati i profili utente e gli insiemi di autorizzazioni appropriati.  
Per maggiori informazioni, consulta:

- [Manage Access to a Connected App](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### Impossibile modificare il nome della configurazione

Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate..