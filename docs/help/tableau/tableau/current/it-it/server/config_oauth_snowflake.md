---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a859fe16c15b505ef44f46a20094466bb0298f27d1f048ba84427c037ec95685
title: Configurare OAuth per le connessioni Snowflake in Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/config_oauth_snowflake.md
canonical_url: https://help.tableau.com/current/server/it-it/config_oauth_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54c0b2e7af444471232fe472c7ff18a8973a007f668a8b2c51c529c9a84fdd4a
description: Configure OAuth for Snowflake connections on Tableau Server using TSM or per site.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare OAuth per le connessioni Snowflake in Tableau Server

Esistono diversi modi per configurare OAuth per le connessioni Snowflake, a seconda della versione di Tableau Server che stai utilizzando e del numero di siti che devi aggiornare. Questo argomento tratta la configurazione di ciascuna opzione disponibile.

- Per tutte le versioni di Tableau fino alla versione 2024.1 inclusa, il connettore Tableau Snowflake utilizza per impostazione predefinita un proxy OAuth ospitato in AWS (GALOP), che utilizza un ID client e un segreto comuni. Se lo desideri, puoi configurare Tableau Server affinché utilizzi un nuovo servizio OAuth eseguito nella stessa posizione dell’istanza di Tableau. A tale scopo è necessario fornire il proprio ID client e il proprio segreto, denominato OAuth personalizzato, che può essere configurato utilizzando le istruzioni riportate di seguito.
- A partire dalla versione 2024.2, il proxy GALOP sarà deprecato e saranno **necessarie** le istruzioni seguenti per l'impostazione di OAuth personalizzato, poiché ora verrà utilizzato il servizio OAuth locale per l'autenticazione.
- Per Tableau Desktop e Tableau Cloud versioni 2024.3 e successive, è possibile configurare un IdP di terze parti (OAuth esterno) per Snowflake. Per maggiori informazioni, consulta [OAuth esterno per Snowflake](https://help.tableau.com/current/server/it-it/snowflake_oauth_idp.htm).

I vantaggi forniti da OAuth personalizzato includono:

- Maggiore sicurezza
- È possibile utilizzare OAuth in ambienti isolati che non possono connettersi al proxy OAuth (GALOP).
- Non è necessario inserire nell’elenco consentiti gli indirizzi GALOP IP per eseguire il flusso OAuth nei cloud privati virtuali AWS PrivateLink o Azure Private Link.

## Fase 1. configurare e registrare il client OAuth con Snowflake

Per utilizzare una configurazione OAuth personalizzata in Tableau Server, devi prima configurare e registrare il tuo client OAuth e ottenere un ID client e un segreto client in Snowflake. Per Tableau Server versione 2024.2 e successive, questo passaggio è obbligatorio, indipendentemente dall'opzione di configurazione che stai utilizzando. Per registrare un client OAuth personalizzato con Snowflake, esegui la procedura descritta in [Configure Snowflake OAuth for Custom Clients](https://docs.snowflake.com/en/user-guide/oauth-custom.html#configure-snowflake-oauth-for-custom-clients).  

Dopo aver registrato il client OAuth in Snowflake utilizzando la procedura descritta nell’articolo di Snowflake indicato in precedenza, utilizzerai i seguenti parametri di Snowflake per configurare Tableau Server:

- URL istanza account
- ID client
- Segreto client
- URL di reindirizzamento

**Nota**: l'URL di reindirizzamento è lo stesso se inserito sia sul lato Snowflake che su Tableau. Il formato è:  
https://<your\_tableau\_server\_url>.com/auth/add\_oauth\_token  

## Fase 2. Configurare Tableau Server per l’utilizzo di OAuth per Snowflake

### Opzione 1: configurare OAuth per le connessioni Snowflake utilizzando TSM

Ti consigliamo di utilizzare questa opzione quando devi aggiornare più siti di Tableau Server contemporaneamente.

**Nota**: questa opzione di configurazione non è disponibile per l'uso in Tableau Cloud.

1. (Versione 2024.1 e precedenti) Nel computer Tableau Server esegui questo comando per abilitare il servizio OAuth di Snowflake:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    **Nota:** per la versione 2024.2 e successive, salta il passaggio 1 indipendentemente dal fatto che venga utilizzata o meno una connessione privata Snowflake.
2. Copia, incolla e personalizza questo comando in un editor di testo:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\", \"oauth.snowflake.client_id\":\"client_id_string\", \"oauth.snowflake.client_secret\":\"client_secret_string\", \"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    La chiave `oauth.snowflake.clients` accetta una matrice di coppie di chiavi. Ogni elemento nella coppia di chiavi deve essere racchiuso tra virgolette doppie. Le virgolette doppie devono essere precedute da un carattere di escape: `\"`.
    
    Per specificare più URL di istanza dell’account, separa ogni client OAuth aggiuntivo racchiuso tra parentesi graffe ({}) con una virgola (,), come in questo esempio:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string1\",\"oauth.snowflake.client_secret\":\"client_secret_string1\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" },{\"oauth.snowflake.instance_url\":\"https://account2.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string2\",\"oauth.snowflake.client_secret\":\"client_secret_string2\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    Sostituisci i valori per ogni chiave:
    
    - URL istanza account: `oauth.snowflake.instance_url`
    - ID client: `oauth.snowflake.client_id`
    - Segreto client: `oauth.snowflake.client_secret`
    - URL di reindirizzamento: `oauth.snowflake.redirect_uri`
    
    **Nota:** prima di eseguire il comando, verifica attentamente la sintassi. TSM non convaliderà questo input.
    
    Copia il comando nell’interfaccia della riga di comando TSM ed eseguilo.
3. Immetti il seguente comando applicare le modifiche:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

### Opzione 2: configura OAuth per le connessioni Snowflake per sito

**Nota**: questa opzione è disponibile anche per Tableau Cloud a partire dalla versione 2024.2.

Puoi configurare un client Snowflake OAuth personalizzato a livello di sito utilizzando l'interfaccia utente di Tableau Server.

Valuta la possibilità di configurare un client OAuth personalizzato a livello di sito per:

1. Sostituire un client OAuth se configurato per il server
2. Abilitare il supporto per la connessione sicura ai dati che richiedono client OAuth univoci.

Quando viene configurato un client OAuth personalizzato, la configurazione a livello di sito ha la precedenza su qualsiasi configurazione a livello di server e tutte le credenziali OAuth aggiunte di recente utilizzano il client OAuth a livello di sito per impostazione predefinita. Non è necessario riavviare Tableau Server per rendere effettive le configurazioni OAuth personalizzate a livello di sito.

**Importante:** le credenziali OAuth esistenti definite prima della configurazione del client OAuth personalizzato sono utilizzabili temporaneamente, ma sia gli amministratori di Tableau Server che gli utenti devono aggiornare le credenziali salvate per garantire un accesso ai dati senza interruzioni.

#### Fase 1. Preparare l’ID client OAuth, il segreto client e l’URL di reindirizzamento

Prima di poter configurare il client OAuth personalizzato, sono necessarie le informazioni elencate di seguito. Dopo aver preparato queste informazioni, puoi registrare il client OAuth personalizzato per il sito. Per maggiori informazioni consulta la sezione **Fase 1. Configurare e registrare il client OAuth con Snowflake** precedente.

- **URL istanza account**
- **ID client OAuth e segreto client:** registra innanzitutto il client OAuth con il provider di dati (connettore) per recuperare l’ID client e il segreto generati per Tableau Server.
- **URL di reindirizzamento:** annota l’URL di reindirizzamento corretto. Sarà necessario durante il processo di registrazione nella **Fase 2. Aggiungere il client OAuth al sito Tableau Server** di seguito.
    
    https://<your\_tableau\_server\_url>.com/auth/add\_oauth\_token

#### Fase 2. Aggiungere il client OAuth al sito Tableau Server

Segui la procedura descritta di seguito per registrare il client OAuth personalizzato nel sito.

1. (Versione 2024.1 e precedenti) Nel computer Tableau Server esegui i due comandi seguenti per abilitare il servizio OAuth di Snowflake:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    `tsm pending-changes apply`
    
    **Nota:** per la versione 2024.2 e successive, salta il passaggio 1 indipendentemente dal fatto che venga utilizzata o meno una connessione privata Snowflake.
2. Accedi al sito Tableau Server utilizzando le credenziali di amministratore e passa alla pagina Impostazioni.
3. In Registro client OAuth fai clic sul pulsante Aggiungi client OAuth.
4. Inserisci le informazioni richieste, comprese le informazioni della **fase 1** precedente:
    
    1. Per Tipo di connessione, seleziona il connettore per cui desideri configurare il client OAuth personalizzato.
    2. L’URL dell’istanza OAuth è obbligatorio se si registrano più client OAuth, altrimenti è facoltativo.
    3. Per ID client, Segreto client e URL di reindirizzamento, inserisci le informazioni che hai preparato nella **fase 1** precedente.
    4. Fai clic sul pulsante Aggiungi client OAuth per completare il processo di registrazione.
    
    ![](/tableau/current/it-it/server/it-it/Img/oauth_custom.png)
5. Fai clic sul pulsante Salva nella parte inferiore o superiore della pagina Impostazioni per salvare le modifiche.

#### Fase 3. Convalidare e aggiornare le credenziali salvate

Per garantire un accesso senza interruzioni ai dati, tu (e gli utenti del sito) dovete eliminare le credenziali salvate in precedenza e aggiungerle di nuovo per utilizzare il client OAuth personalizzato per il sito.

1. Passa alla pagina Impostazioni account.
2. In Credenziali salvate per le origini dati procedi come segue:
    
    1. Fai clic su Elimina accanto alle credenziali salvate esistenti per il connettore di cui hai configurato il client OAuth personalizzato nella **Fase 2. Aggiungere il client OAuth al sito Tableau Server** precedente.
    2. Accanto al nome del connettore, fai clic su Aggiungi e segui le istruzioni per 1) connetterti al client OAuth personalizzato configurato nella **Fase 2. Aggiungere il client OAuth al sito Tableau Server** precedente e 2) salvare le credenziali più recenti.

#### Fase 4. Richiedere agli utenti di aggiornare le credenziali salvate

Assicurati di richiedere agli utenti del sito di aggiornare le credenziali salvate per il connettore di cui hai configurato il client OAuth personalizzato nella **Fase 2. Aggiungere il client OAuth al sito Tableau Server** precedente. Gli utenti del sito possono utilizzare la procedura descritta in [Aggiornare le credenziali salvate](https://help.tableau.com/current/server/it-it/manage_stored_credentials.htm#oauth_update_credentials) per aggiornare le credenziali salvate.

## Proxy di inoltro per l’autenticazione OAuth

Per maggiori informazioni sulla configurazione di un proxy di inoltro con l’autenticazione OAuth per Tableau Server (solo Windows), consulta [Configurare un proxy di inoltro per l’autenticazione OAuth](https://help.tableau.com/current/pro/desktop/it-it/config_proxy_oauth.htm#server) nella Guida di Tableau.