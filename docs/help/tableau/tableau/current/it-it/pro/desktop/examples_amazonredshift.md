---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcc85946b6d841344c9ea005fd98554781c4ee30c9e0620c54bf5080050ff5ad
title: Amazon Redshift
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 052dfadff4aa2b83c310dc3f3a097dcf9e51ec2c1b57e923d4858d7c2e28114a
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Amazon Redshift

Questo articolo descrive come connettere Tableau a un database Amazon Redshift e impostare l’origine dati. Per istruzioni sulla configurazione di OAuth con Amazon Redshift, consulta la procedura di configurazione di Amazon Redshift IAM OAuth nella [documentazione di Tableau Server](https://help.tableau.com/current/server/it-it/config_oauth_redshift_iam.htm) o nella [documentazione di Tableau Cloud](https://help.tableau.com/current/online/it-it/config_oauth_redshift_iam.htm). Per ulteriori informazioni sull’utilizzo di Identity Center per l’autorizzazione, consulta [Configurare OAuth di IAM Identity Center per Amazon Redshift](https://help.tableau.com/current/server/it-it/config_oauth_redshift_iam_idc.htm).

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome numero porta del server che ospita il database a cui desideri connetterti
- Nome del database
- Autenticazione:
    
    - Nome utente e password
    - OAuth che utilizza il tipo di federazione [IAM](https://help.tableau.com/current/server/it-it/config_oauth_redshift_iam.htm)
        - È necessario installare prima il provider OAuth
        - Ruolo IAM
    
    - OAuth che utilizza il tipo di federazione [IAM IDC](https://help.tableau.com/current/server/it-it/config_oauth_redshift_iam_idc.htm)
        - È necessario installare prima il provider OAuth
        - Spazio dei nomi IDC (facoltativo)
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione a Redshift

1. Nella pagina Connetti, in A un server seleziona Amazon Redshift.
2. Immetti il nome del server che ospita il database, il numero porta e il nome del database a cui desideri connetterti.
3. Per Autenticazione, seleziona Nome utente e password o OAuth come tipo di autenticazione, quindi compila i campi di autenticazione richiesti dall’opzione selezionata.
    - Nome utente e password: inserisci il nome utente facoltativo e la password facoltativa.
    - OAuth:
        - Nel campo Tipo di federazione seleziona Ruolo IAM o Identity Center.
            - Per Ruolo IAM inserisci, se lo desideri, il valore ARN ruolo AWS e seleziona se utilizzerai la Federazione gruppo.
            
            **Nota:** è richiesto l’ARN del ruolo AWS se utilizzi i plug-in di autenticazione predefiniti.
            
            - Per Identity Center inserisci lo spazio dei nomi di Identity Center.
        - Seleziona il provider OAuth preconfigurato che utilizzerai.
4. (Facoltativo) Seleziona la casella di controllo Mostra altri database per abilitare la possibilità di esplorare altri database rimanendo connessi al database iniziale. Può essere utilizzata per connettersi a database esterni, incluse le condivisioni di dati.
    
    **Nota:** questa funzionalità è disponibile a partire dalla versione 2025.2 e richiede il driver Redshift ODBC 2.x. Se pubblichi su Tableau Cloud, devi utilizzare Bridge a causa di un problema con il driver.
5. Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
6. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
7. (Facoltativo) Seleziona la scheda Avanzato per immettere i parametri personalizzati del driver per modificare la connessione secondo le esigenze.
8. Fai clic su Accedi per avviare la connessione.

Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.

## Impostare l’origine dati

Nella pagina dell’origine dati, esegui le seguenti operazioni:

1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
2. Nell’elenco a discesa Schema seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
    
    Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

### Personalizzare la connessione utilizzando i parametri dei driver

È possibile che ti capiti di aver bisogno di modificare la connessione effettuata con il connettore Amazon Redshift. A partire da Tableau versione 2019.2.1, puoi eseguire questa operazione aggiungendo i parametri del driver alla stringa di connessione nella casella di testo Parametri driver personalizzati:

**Nota:** non puoi modificare i parametri driver che vengono generati da Tableau, ma solo aggiungerne altri.

In questo esempio, l’utente agarcia immette i parametri che abilitano l’autenticazione federata utilizzando IDP:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

In questo esempio, si limita il numero di righe recuperate a 1000:

Fetch=1000;

Per informazioni dettagliate sui parametri dei driver, consulta [Opzioni di configurazione del driver ODBC](https://docs.aws.amazon.com/it_it/redshift/latest/mgmt/configure-odbc-options.html) nel sito Web di Amazon AWS.

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://www.tableau.com/it-it/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - White paper di Tableau (registrazione o accesso obbligatorio)
- [Explore Big Data Analytics with Amazon Redshift](https://www.tableau.com/it-it/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Webinar su richiesta di Tableau (registrazione o accesso obbligatorio)