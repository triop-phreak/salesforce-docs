---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e27755472ceecb1acd5c8d02a36f45a682dfedd297b90d5c1ba7233c04442d90
title: Snowflake
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39342ba05c5f7b160de48157333f653c45e4523ca1f2a4bc4dbb315d3d3c0a38
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Snowflake

Questo articolo descrive come connettere Tableau a un data warehouse Snowflake e impostare l’origine dati.

## Note sull’utilizzo: autenticazione tramite coppia di chiavi con Snowflake

- Per supportare l’utilizzo dell’autenticazione con coppia di chiavi con Snowflake, devi installare un driver ODBC da Snowflake (versione 3.4.0 o successiva).
- L’autenticazione con coppia di chiavi è disponibile per Tableau Desktop, Tableau Prep e Tableau Cloud a partire dalla versione 2024.3 e in Tableau Server nella versione 2025.1.
- Perché l’opzione relativa al nome utente specifico sia disponibile quando pubblichi una cartella di lavoro con una connessione OAuth Snowflake incorporata in Tableau Server, le credenziali salvate devono corrispondere esattamente (incluso il ruolo). Se sviluppi una cartella di lavoro con una connessione che include un ruolo, ma le credenziali salvate in Tableau Server non includono il ruolo, l’opzione relativa al nome utente specifico non sarà disponibile.
- La pubblicazione e la modifica di cartelle di lavoro e origini dati con autenticazione tramite coppia di chiavi Snowflake non è supportata in Web authoring. Per creare e modificare le cartelle di lavoro o le origini dati che possano poi essere pubblicate nel tuo sito, devi utilizzare Tableau Desktop.

**Nota:** Snowflake ha ritirato l’uso dell’autenticazione a più fattori (nome utente e password) a partire da maggio 2025.  
\- Ulteriori informazioni sono disponibili qui: [Snowflake richiede MFA prima del previsto](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "collegamento alla documentazione utente di Snowflake relativa all’autenticazione a più fattori") (informazioni in inglese).  
\- Consulta questo articolo della Knowledge Base di Tableau per intervenire e assicurarti che le connessioni Snowflake in Tableau non vengano interrotte: [Autenticazione a fattore singolo deprecata in Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "collegamento all’articolo della Knowledge Base ") (informazioni in inglese).

**Importante:** in alcuni scenari, potrebbe essere visualizzato un errore:  
\[Snowflake\]\[Support\] (40470) Conversion error at column... numeric value out of range. Error Code: A3E43C3B  
\- Consulta questo articolo della Knowledge Base di Tableau per intervenire e assicurarti che le connessioni Snowflake in Tableau non vengano interrotte: [Autenticazione a fattore singolo deprecata in Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "collegamento all’articolo della Knowledge Base ") (informazioni in inglese).

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server a cui desideri connetterti
- Metodo di autenticazione:
    
    - **OAuth**: utilizza questo metodo se desideri abilitare la federazione da un IdP.
    - **Credenziali client OAuth**: utilizza un ID client e un segreto per abilitare i casi di utilizzo di tipo da computer a computer. Per maggiori informazioni sulle credenziali client di Snowflake, consulta [Configurare OAuth esterno per Snowflake: flusso con credenziali client](https://help.tableau.com/current/pro/desktop/it-it/config_oauth_snowflake_client_creds.htm). **Nota**: questa opzione è stata aggiunta nella versione 2026.2.
    - **Nome utente e password**: utilizza questo metodo se desideri memorizzare le credenziali utente in Snowflake.
    - **Nome utente e password Okta**: utilizza questo metodo se intendi utilizzare Okta per gestire la tua autenticazione.
    - Autenticazione con coppia di chiavi: utilizza credenziali con coppia di chiavi pubblica e privata per una connessione più sicura.
    - Token di accesso a livello di programmazione: consulta i [prerequisiti](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Prerequisiti di Snowflake per l’utilizzo di token di accesso a livello di programmazione per l’autenticazione") di Snowflake per verificare che l’account Snowflake utilizzato soddisfi tutti i requisiti documentati per l’utilizzo di token di accesso a livello di programmazione. Per maggiori informazioni su come creare un token di accesso a livello di programmazione per Snowflake, consulta l’articolo sulla [generazione di un token di accesso a livello di programmazione](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Creazione di un token di accesso a livello di programmazione in Snowflake").

- Credenziali di accesso necessarie per il metodo di autenticazione scelto.
    
    **Nota**: se utilizzi l’autenticazione con coppia di chiavi, devi creare le chiavi tramite OpenSSL versione 3.x o successiva.
- (Facoltativo) Istruzione SQL iniziale da eseguire a ogni connessione Tableau.
- (Facoltativo) Eventuali parametri di driver personalizzati o una nuova dimensione VARCHAR predefinita da utilizzare con la connessione.

**Nota**: per utilizzare Tableau Cloud o Tableau Server con l’autenticazione con coppia di chiavi, devi salvare le credenziali anche in Tableau Cloud o Tableau Server prima di poter pubblicare cartelle di lavoro per la condivisione. Per maggiori informazioni, consulta [Configurare Tableau per l’autenticazione tramite coppia di chiavi Snowflake](https://help.tableau.com/current/pro/desktop/it-it/snowflake_key_pair_auth.htm).

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

**Nota:** per supportare l’utilizzo dell’autenticazione con coppia di chiavi con Snowflake, devi installare un driver ODBC da Snowflake (versione 3.4.0 o successiva).

## Effettuare la connessione e impostare l’origine dati

Dopo aver selezionato Snowflake come connessione, viene visualizzata una finestra di dialogo con tre schede. Utilizza la scheda Generale per selezionare Server, Warehouse e Tipo di autenticazione. Puoi utilizzare la scheda SQL iniziale per eseguire facoltativamente un comando SQL all’inizio di ogni connessione. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm). Infine, puoi utilizzare la scheda Avanzato per aggiungere facoltativamente parametri di driver personalizzati e una dimensione VARCHAR predefinita.

Per informazioni su come configurare OAuth per le connessioni tra Tableau e Snowflake, consulta [Configurare OAuth per le connessioni Snowflake](https://help.tableau.com/current/pro/desktop/it-it/snowflake_oauth.htm) e [OAuth esterno per Snowflake](https://help.tableau.com/current/pro/desktop/it-it/snowflake_oauth_idp.htm).

### Connettere Tableau ai dati

1. Nella schermata Connetti, in A un server, seleziona Altro, quindi seleziona Snowflake.
2. Nella scheda Generale, immetti il nome del server a cui desideri connetterti.
3. (Facoltativo) Immetti Ruolo eWarehouse.
4. Seleziona il metodo di autenticazione che utilizzerai: Accesso con OAuth, Nome utente e password, Nome utente e password Okta oppure Accedi utilizzando la coppia di chiavi.
5. (Facoltativo) Seleziona SQL iniziale se desideri eseguire un comando SQL all’inizio di ogni connessione. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
6. (Facoltativo) Per Tableau Desktop e Tableau Server, immetti eventuali parametri personalizzati nella scheda Avanzato che desideri utilizzare per questa connessione (non disponibile in Tableau Cloud).
7. Completa le fasi di accesso per il metodo di autenticazione selezionato:
    - Accesso con OAuth:
        
        1. Fai clic su Accedi.
        2. Nella pagina Web che si apre, accedi a Snowflake inserendo il nome utente e la password e seleziona Accedi. In alternativa, seleziona Single Sign On se Snowflake è configurato per il supporto SSO.
        3. Fai clic su OK per confermare l’autorizzazione per accedere ai dati di Snowflake.
    - Accedi utilizzando le credenziali client OAuth (si tratta di un’opzione disponibile a partire dalla versione 2026.2):
        
        1. Immetti l’ID client come Nome utente e il segreto client come Password.
        2. Immetti URL richiesta token OAuth e Ambito OAuth (nella maggior parte dei casi sono obbligatori).
        3. Fai clic su Accedi.
    - Nome utente e password:
        
        1. Immetti il nome utente e la password facoltativa.
        2. Fai clic su Accedi.
    - Nome utente e password (con il token di accesso a livello di programmazione):
        
        1. Immetti il nome utente associato al token e la stringa del token nel campo Password.
        2. Fai clic su Accedi.
    - Nome utente e password Okta:
        
        1. Immetti il nome utente e la password facoltativa.
        2. Immetti l’IdP SAML facoltativo (l’URL per il tuo server Okta).
        3. Fai clic su Accedi.
    - Accedi utilizzando la coppia di chiavi:
        
        1. In Server, immetti l’indirizzo del server Snowflake.
        2. Immetti Warehouse e facoltativamente Ruolo.
        3. In Autenticazione seleziona Accedi utilizzando la coppia di chiavi.
        4. Immetti i Nome utente associato a queste chiavi.
        5. In File chiave privata vai al file .p8 contenente la tua chiave privata.
        6. (Facoltativo) Immetti la Password del file chiave privata se il file è protetto da password.
8. Quindi, segui le istruzioni riportate in Impostare l’origine dati.

Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.

### Timeout del token di accesso: convalida sempre il file TDC del token di accesso

Il token di accesso Snowflake scade dopo 10 minuti. In alcuni processi di aggiornamento dell’estrazione le nuove connessioni vengono stabilite più avanti nel processo quando il token di accesso è scaduto. Per risolvere questo problema abbiamo aggiunto una nuova funzionalità, abilitata per impostazione predefinita a partire da Tableau 2024.2. Per abilitare questa funzionalità nelle versioni precedenti è possibile utilizzare il seguente file TDC.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Questo file TDC può essere utilizzato con Tableau Desktop o Tableau Server includendolo nella cartella delle origini dati del repository di Tableau. Per Tableau Cloud, puoi utilizzare Bridge e configurare un file TDC personalizzato connettendoti da lì. Per maggiori informazioni, consulta [Personalizzare e ottimizzare una connessione](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm).

**Nota:** i file TDC incorporati non sono supportati con i flussi.

### Personalizzare la connessione utilizzando i parametri dei driver

Puoi modificare la connessione effettuata con il connettore Snowflake aggiungendo i parametri del driver alla stringa di connessione nella scheda Avanzato.

**Nota:** non puoi modificare i parametri driver che vengono generati da Tableau, ma solo aggiungerne altri.

Ad esempio, questa sintassi specifica un server proxy da utilizzare quando i valori `no_proxy` non sono soddisfatti e i nomi host sono autorizzati a ignorare il server proxy:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Per un altro esempio di parametri personalizzati del driver, consulta [Utilizzare un proxy per Snowflake](#Use).

Puoi anche immettere una dimensione alternativa per VARCHAR nel campo Dimensione predefinita VARCHAR (byte). Per maggiori dettagli sull’utilizzo di questo campo e sul suo impatto sulle prestazioni, consulta la documentazione relativa a ODBC di Snowflake.

**Nota:** se desideri la personalizzazione senza incorporarla nell’origine dati, puoi configurare i parametri nel Registro di sistema di Windows (sono disponibili solo i parametri contrassegnati come "Parametri di configurazione"). Per informazioni dettagliate sui parametri dei driver, consulta [ODBC Configuration and Connection Parameters](https://docs.snowflake.com/en/user-guide/odbc-parameters.html) nel sito Web di Snowflake.

### Impostare l’origine dati

Nella pagina dell’origine dati, esegui le seguenti operazioni:

1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
2. Nell’elenco a discesa Warehouse seleziona un warehouse o utilizza la casella di testo per cercare un warehouse per nome.
    
    **Nota:** se lasci vuoto questo campo e non selezioni un warehouse, Tableau utilizza il warehouse virtuale predefinito di Snowflake.
    
    Per maggiori informazioni, consulta [Warehouse virtuali predefiniti in Snowflake](#Default).
3. Nell’elenco a discesa Database seleziona un database o utilizza la casella di testo per cercare un database per nome.
4. Nell’elenco a discesa Schema seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
5. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
6. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

**Nota**: se pubblichi le tue cartelle di lavoro durante l’utilizzo dell’autenticazione con coppia di chiavi, assicurati di selezionare il tipo di autenticazione corretto nella sezione **Gestisci origini dati** della finestra **Pubblica cartella di lavoro**.

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Warehouse virtuali predefiniti in Snowflake

Quando crei un’origine dati Snowflake, stai creando un warehouse Snowflake (per le risorse computazionali) e un database Snowflake (per la risorsa dati). Sia i warehouse che i database richiedono autorizzazioni per l’accesso. Puoi utilizzare warehouse diversi per accedere allo stesso database, a seconda della potenza di calcolo necessaria, presupponendo di disporre delle autorizzazioni per ogni warehouse e database.

Quando crei un’origine dati, puoi scegliere un warehouse da un elenco a discesa. Se lasci vuoto questo campo e non selezioni un warehouse, Tableau utilizza il warehouse virtuale predefinito di Snowflake. Se successivamente pubblichi l’origine dati o la cartella di lavoro, quando un utente si connette, Tableau utilizzerà il warehouse virtuale Snowflake predefinito di tale persona.

A ogni utente deve essere assegnato un warehouse predefinito, in modo che Tableau possa utilizzarlo come predefinito per aprire una cartella di lavoro da un’origine dati Snowflake.

## Utilizzare un proxy per Snowflake

Puoi connetterti da Tableau tramite un proxy a Snowflake. Se utilizzi Tableau versione 2019.4 o versione successiva, puoi configurare questa funzionalità con la finestra di dialogo del connettore, digitando i parametri richiesti nella scheda **Avanzato**.

Ad esempio:

`proxy=http://proxyserver.company:80`

Per informazioni sui parametri da utilizzare, consulta la [documentazione di Snowflake](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Nota:** Tableau non utilizza un DSN per connettersi a Snowflake, pertanto puoi ignorare le istruzioni nella documentazione di Snowflake relative all’utilizzo di un DSN.

Se utilizzi una versione di Tableau precedente alla 2019.4, puoi configurare questa funzionalità immettendo i parametri in un file TDC utilizzando `odbc-connect-string-extras`.

Ad esempio:

Copia

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

Per maggiori informazioni, consulta [Personalizzare la stringa di connessione per i connettori nativi](Https://help.tableau.com/current/pro/desktop/it-it/connect_string_custom.htm).

## Risoluzione dei problemi

Una risorsa valida è [Best Practices for Using Tableau with Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) nel sito Web di Snowflake (registrazione richiesta).

### Prestazioni e dimensione di recupero

Per ottenere le migliori prestazioni, soprattutto per le estrazioni, Tableau deve determinare la dimensione di recupero ottimale. Questa operazione può essere migliorata impostando dei limiti sui campi di lunghezza variabile.

Inoltre, Tableau continua a migliorare le prestazioni della dimensione di recupero per le connessioni Snowflake, a partire da Tableau Desktop e Tableau Server nella versione 2024.3 e in Tableau Cloud a partire dalla versione 2025.1.

#### Determinazione della dimensione di recupero corrente

La dimensione di recupero utilizzata è registrata nei log di tabprotosrv. Tabprotosrv è il processo sandbox dei driver. Ecco un esempio:

ODBCRowsetSource::ODBCRowsetSource: Attempting to set the row fetch size to 4128 rows, with 254 bytes per row

#### Limiti di lunghezza dei campi variabili

Quando si utilizzano campi VARCHAR o VARBINARY illimitati, il driver restituirà una dimensione del campo pari a 16 M. In questo modo Tableau alloca la memoria in base alla lunghezza massima dichiarata, non alla dimensione effettiva dei dati. Di conseguenza, Tableau utilizza una dimensione di recupero ridotta per rimanere entro i limiti di memoria, causando notevoli problemi di prestazioni e di memoria.

Esistono diverse soluzioni per risolvere il problema:

- Aggiungere un limite alla definizione della colonna nel database, ad esempio VARCHAR(256), oppure racchiudere la tabella in una vista che svolge la stessa funzione.
- Utilizzare il campo “Dimensione VARCHAR predefinita (byte)” nella scheda Avanzato al momento della connessione a Snowflake in Tableau Desktop. In Tableau 2024.3 il nome del campo "Dimensione massima VARCHAR" è cambiato, ma la sua funzione è la stessa. Imposta il parametro `default_varchar_size parameter` per il driver ODBC, che limiterà la dimensione del campo restituita a Tableau. Per maggiori informazioni, consulta [Parametri di configurazione e connessione ODBC](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "Collegamento esterno alla documentazione di Snowflake") (in inglese) nella documentazione di Snowflake.

### Error: \[Snowflake\]\[Support\] (40470) Conversion error at column... numeric value out of range. Error Code: A3E43C3B

Questo errore è stato aggiunto per avvisare i clienti quando un’origine dati Snowflake include un campo con tipo di dati `NUMERIC` contenente un valore numerico che non rientra nell’intervallo `Number (Whole)` consentito supportato da Tableau.

Nelle connessioni Snowflake con Tableau, i campi con tipo di dati `NUMERIC` vengono recuperati come campi `SQL_C_SBIGINT` quando viene utilizzato `Number (Whole)`. L’intervallo `Number (Whole)` è compreso tra i valori `-9,223,372,036,854,775,808` e `9,223,372,036,854,775,807`. I tipi di dati `NUMERIC` hanno una precisione massima di 38 cifre.

Per risolvere questo problema, modifica il tipo di dati dei campi in errore da `Number (Whole)` in `Number (Decimal)` o `String`.

- Collabora con l’amministratore del database per identificare il campo che potrebbe contenere un valore maggiore dell’intervallo consentito.
- In alternativa, modifica tutti i tipi di dati `Number (Whole)` nella connessione dati in `Number (Decimal)` o `String` finché l’errore non viene più visualizzato.

Per informazioni sulla modifica dei tipi di dati in Tableau, consulta [Tipi di dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles_datatypes.htm "Modifica dei tipi di campo in Tableau").

### Errore: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

Quando apri contenuto che si connette a Snowflake con un token di accesso a livello di programmazione incorporato, questo errore indica che l’indirizzo IP client non è inserito nell’elenco consentiti.

Per risolvere il problema, assicurati che l’IP client incluso nel messaggio di errore venga aggiunto all’elenco consentiti di Snowflake. Per maggiori informazioni, consulta la documentazione di Snowflake sull’[utilizzo di token di accesso a livello di programmazione per l’autenticazione](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network) (in inglese).

## Domande frequenti

Viene visualizzato un errore "Questo campo XXX non esiste". Cosa devo fare?

Questo errore viene visualizzato quando si utilizza un campo calcolo, lo si aggiunge al foglio di lavoro e si sostituisce l’origine dati con i dati di Snowflake (CustomSQL).

Utilizza la funzione **Sostituisci riferimenti campi** per correggere l’errore. Per maggiori informazioni sulla sostituzione dei riferimenti ai campi, consulta [Sostituire i riferimenti ai campi](https://help.tableau.com/current/pro/desktop/it-it/howto_connect.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

## Altri articoli in questa sezione