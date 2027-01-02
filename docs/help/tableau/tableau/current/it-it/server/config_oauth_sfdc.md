---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af60d2256cdeb8fdf09204dc4ea280b74b5092583a52796913ca7f3139aebd22
title: Modificare Salesforce.com OAuth per l’utilizzo di credenziali salvate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/it-it/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac719ecb4c52990e810e6e4b7ab81902f618220a670e9fc673ffd825f4ce0e7d
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Modificare Salesforce.com OAuth per l’utilizzo di credenziali salvate

Per impostazione predefinita, il connettore Salesforce.com utilizza un keychain gestito per i token OAuth generati per Tableau Server dal provider di dati e condivisi da tutti gli utenti nello stesso sito. Puoi configurare Tableau Server con l’ID client e il segreto client salvati. Sono disponibili tre scenari in cui è possibile eseguire questa operazione:

- Connettore Salesforce: se utilizzi il connettore Salesforce, puoi configurare Tableau Server con l’ID client e il segreto OAuth, in modo che il connettore possa utilizzare le credenziali salvate.
- **Scrittura in CRM Analytics**: se intendi scrivere dati del flusso di Tableau Prep in Salesforce CRM Analytics (versione 2022.3 e successive), configura Tableau Server con un ID client e un segreto OAuth in modo da eseguire il flusso in Tableau Server con le credenziali salvate.
- Einstein Discovery: se intendi integrare le estensioni di Einstein Discovery con Tableau Server, devi eseguire questa configurazione per l’ID client e il segreto OAuth. La possibilità di integrare Einstein Discovery e Tableau Server è stata aggiunta nella versione 2021.1.0. Per maggiori informazioni, consulta [Configurare l’integrazione di Einstein Discovery](https://help.tableau.com/current/server/it-it/config_einstein_extensions.htm).

Questo argomento descrive come configurare le origini dati di Salesforce.com e le estensioni di Einstein Discovery per OAuth con credenziali salvate. Completa questi passaggi per ogni istanza di Tableau Server.

Per maggiori informazioni sul keychain gestito e sulle credenziali salvate, consulta [Connessioni OAuth](https://help.tableau.com/current/server/it-it/protected_auth.htm).

**Note:** 

- il connettore Salesforce richiede un keychain gestito (predefinito), un OAuth a livello di server o un OAuth specifico del sito.
- Per utilizzare le credenziali salvate per un sito, è necessario prima configurare un OAuth a livello di server.
- L’OAuth a livello di server può essere utilizzato indipendentemente dalla configurazione di un OAuth a livello di sito.
- Se si utilizza OAuth specifico del sito, ogni sito deve essere configurato singolarmente.
- Per supportare le richieste di connessione in tempo reale, la modifica delle connessioni e la creazione web, converti il portachiavi gestito in credenziali salvate per evitare errori.

### Riepilogo della procedura

Configura OAuth seguendo queste procedure generali:

1. Configura l’integrazione delle applicazioni creando un’app client esterna (scelta consigliata) o un’app connessa (opzione deprecata) in Salesforce.
2. Utilizza le informazioni ottenute nel passaggio 1 per configurare Tableau Server.
3. (Facoltativo) Configura OAuth specifico del sito.

## Fase 1. Configurare l’integrazione app in Salesforce

Per abilitare l’integrazione di Tableau con Salesforce, devi prima configurare l’integrazione delle applicazioni in Salesforce. È consigliabile utilizzare app client esterne. Se disponibili, puoi utilizzare le app connesse Salesforce.

### App client esterna Salesforce (scelta consigliata)

A partire dalla primavera del 2026, in Salesforce le app client esterne diventano la generazione successiva delle app connesse e sono consigliate per consentire l’integrazione di Tableau con Salesforce.

1. Accedi all’account sviluppatore di Salesforce.com, fai clic sul nome utente in alto a destra nella pagina, quindi seleziona Imposta.
2. Nel riquadro di navigazione a sinistra, in App, seleziona Gestore app.
3. In Gestore app di Lightning Experience, fai clic su Nuova app client esterna.
4. In Gestore app client esterna configura la chiave cliente richiesta, il segreto cliente e l’URL di richiamata necessari nella fase 2.
5. Fai clic su Crea.
6. Dopo aver creato l’app, seleziona la scheda Impostazioni.
7. Controlla la chiave consumatore e il segreto nelle impostazioni OAuth.

Al termine, passa a **Fase 2. Configurare Tableau Server per OAuth di Salesforce.com**.

Per maggiori informazioni sulla creazione di un’app client esterna, consulta [Creazione di un’app client esterna](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) nella guida di Salesforce.

### App connessa Salesforce (opzione deprecata)

> [!WARNING]
> 
> **Importante:** A partire dal rilascio Spring ‘26 di Salesforce, la creazione di app connesse è limitata. Puoi continuare a utilizzare le app connesse esistenti durante e dopo Spring ‘26, ma l’utilizzo di app client esterne è fortemente consigliato. Per maggiori informazioni, consulta i seguenti argomenti nella Guida di Salesforce: [Non è più possibile creare nuove app connesse in Spring ‘26 (in inglese)](https://help.salesforce.com/s/articleView?id=005228017), [Creare un’app client esterna (in inglese)](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) e [Migrazione da app connessa ad app client esterna (in inglese)](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

**Nota:** questa procedura documenta il processo in Salesforce Lightning. Se utilizzi l’interfaccia tradizionale, la navigazione potrebbe essere diversa ma la configurazione è la stessa.

1. Accedi all’account sviluppatore di Salesforce.com, fai clic sul nome utente in alto a destra, quindi seleziona Configurazione.
2. Nel riquadro di navigazione a sinistra, in App, cerca “App client esterne” e quindi seleziona Impostazioni app client esterne.
3. Fai clic su Nuova app connessa.
4. In Informazioni di base assegna un nome all’app, premi TAB nel campo API in modo che venga popolato automaticamente nel formato corretto e immetti un indirizzo e-mail di contatto per l’app.
5. Nella sezione API \[Abilita impostazioni OAuth\] seleziona Abilita impostazioni OAuth.
6. Nelle nuove impostazioni OAuth visualizzate, per l’URL di richiamata digita il nome di dominio completo del server, utilizza il protocollo `https` e aggiungi il testo seguente all’URL: `auth/add_oauth_token`.
    
    Ad esempio:
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Sposta gli elementi seguenti dagli ambiti OAuth disponibili agli ambiti OAuth selezionati:
    
    - Accedi al servizio URL di identità (id, profile, email, address, phone)
    - Gestisci i dati utente tramite API (api)
    - Esegui richieste in qualsiasi momento (refresh\_token, offline access)
8. Fai clic su Salva.

Dopo aver salvato l’app, Salesforce compila la sezione API con i seguenti ID che utilizzerai per configurare Tableau Server:

- Chiave consumatore
- Segreto consumatore
- URL di richiamata

## Fase 2. Configurare Tableau Server per OAuth di Salesforce.com

Una volta che hai abilitato l’integrazione di Tableau con Salesforce e che disponi della chiave client, del segreto client e dell’URL di richiamata, puoi configurare Tableau Server per gli output e le connessioni dati di Salesforce e Einstein Discovery.

1. Al prompt dei comandi del computer Tableau Server esegui questi comandi:
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Facoltativo) Per modificare il server di accesso predefinito, digita il comando seguente:
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Immetti il seguente comando applicare le modifiche:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

## Configurare OAuth personalizzato per un sito

Puoi configurare un client OAuth Salesforce personalizzato per un sito.

Valuta la possibilità di configurare un client OAuth personalizzato per 1) sostituire un client OAuth configurato per il server o 2) abilitare il supporto per la connessione sicura ai dati che richiedono client OAuth univoci.

Quando viene configurato un client OAuth personalizzato, la configurazione a livello di sito ha la precedenza su qualsiasi configurazione lato server e tutte le nuove credenziali OAuth create utilizzano il client OAuth a livello di sito per impostazione predefinita. Non è necessario riavviare Tableau Server per rendere effettive le configurazioni.

**Importante:** le credenziali OAuth esistenti stabilite prima della configurazione del client OAuth personalizzato sono utilizzabili temporaneamente, ma sia gli amministratori del server che gli utenti devono aggiornare le credenziali salvate per garantire un accesso senza interruzioni ai dati.

### 1\. Preparare l’ID client OAuth, il valore segreto client e l’URL di reindirizzamento

Prima di poter configurare il client OAuth personalizzato, sono necessarie le informazioni elencate di seguito. Dopo aver preparato queste informazioni, puoi registrare il client OAuth personalizzato per il sito.

- **ID client OAuth e valore segreto client:** registra innanzitutto il client OAuth con il provider di dati (connettore) per recuperare l’ID client e il valore segreto generati per Tableau Server.
- **URL di reindirizzamento:** annota l’URL di reindirizzamento corretto. Sarà necessario durante il processo di registrazione nella **fase 2** di seguito.
    
    https://<nome\_del\_server>.com/auth/add\_oauth\_token
    
    Ad esempio, https://example.com/auth/add\_oauth\_token

### 2\. Registrare l’ID client OAuth e il segreto client

Segui la procedura descritta di seguito per registrare il client OAuth personalizzato nel sito.

1. Accedi al sito Tableau Server utilizzando le credenziali di amministratore e passa alla pagina Impostazioni.
2. In Registro client OAuth fai clic sul pulsante Aggiungi client OAuth.
3. Inserisci le informazioni richieste, comprese le informazioni della **fase 1** precedente:
    
    1. Per Tipo di connessione, seleziona il connettore per cui desideri configurare il client OAuth personalizzato.
    2. L’URL dell’istanza OAuth è obbligatorio se si registrano più client OAuth, altrimenti è facoltativo.
    3. Per ID client, Segreto client e URL di reindirizzamento, inserisci le informazioni che hai preparato nella **fase 1** precedente.
    4. Fai clic sul pulsante Aggiungi client OAuth per completare il processo di registrazione.
    
    ![Modulo per la creazione di un client OAuth, inclusi i campi per il tipo di connessione, l’URL dell’istanza OAuth, l’ID client, il segreto client e l’URL di reindirizzamento.](/tableau/current/it-it/server/it-it/Img/oauth_custom.png)
4. (Facoltativo) Ripeti la fase 3 per tutti i connettori supportati.
5. Fai clic sul pulsante Salva nella parte inferiore o superiore della pagina Impostazioni per salvare le modifiche.

### 3\. Convalidare e aggiornare le credenziali salvate

Per garantire un accesso senza interruzioni ai dati, tu (e gli utenti del sito) dovete eliminare le credenziali salvate in precedenza e aggiungerle di nuovo per utilizzare il client OAuth personalizzato per il sito.

1. Passa alla pagina Impostazioni account.
2. In Credenziali salvate per le origini dati procedi come segue:
    
    1. Fai clic su Elimina accanto alle credenziali salvate esistenti per il connettore di cui hai configurato il client OAuth personalizzato nella **fase 2** precedente.
    2. Accanto al nome del connettore, fai clic su Aggiungi e segui le istruzioni per 1) connetterti al client OAuth personalizzato configurato nella **fase 2** precedente e 2) salvare le credenziali più recenti.

### 4\. Richiedere agli utenti di aggiornare le credenziali salvate

Assicurati di richiedere agli utenti del sito di aggiornare le credenziali salvate per il connettore di cui hai configurato il client OAuth personalizzato nella **fase 2** precedente. Gli utenti del sito possono utilizzare la procedura descritta in [Aggiornare le credenziali salvate](https://help.tableau.com/current/server/it-it/manage_stored_credentials.htm#oauth_update_credentials) per aggiornare le credenziali salvate.

## Gestire i token di accesso

Dopo aver configurato il server per OAuth, puoi consentire agli utenti di gestire i propri token di accesso dalle impostazioni del proprio profilo oppure di gestire i token a livello centrale. Per ulteriori informazioni, consulta [Consentire token di accesso salvati](https://help.tableau.com/current/server/it-it/allow_saved_tokens.htm).

## Proxy di inoltro per l’autenticazione OAuth

Per maggiori informazioni sulla configurazione di un proxy di inoltro con l’autenticazione OAuth per Tableau Server (solo Windows), consulta [Configurare un proxy di inoltro per l’autenticazione OAuth](https://help.tableau.com/current/pro/desktop/it-it/config_proxy_oauth.htm#server) nella Guida di Tableau.