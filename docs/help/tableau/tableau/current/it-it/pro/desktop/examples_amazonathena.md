---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b0da1ef094d02905a7d4b2c9827642ce0c2873ad36874b4048b35d75709ddeb
title: Amazon Athena
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b80c4d943f0797bfcdb44f23f2d18a2e64348b166e9a6c9e552daa7f2f7e0d4e
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Amazon Athena

Questo articolo descrive come connettere Tableau ai dati Amazon Athena e impostare l’origine dati.Per informazioni sull’utilizzo di OAuth/OIDC con Amazon Athena, consulta [Configurare OAuth di IAM per Amazon Athena](https://help.tableau.com/current/pro/desktop/it-it/amazon_athena_idp.htm).

**Nota:** per connetterti ad Amazon Athena è necessario che le porte 443 (ssl) e 444 siano aperte.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui desideri connetterti.Il formato dovrebbe essere il seguente: athena.\[regione\].amazonaws.com.Ad esempio: `athena.us-east-1.amazonaws.com`
- Nome della directory di staging S3.Ad esempio, `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Chiavi di accesso ad Amazon Web Services (AWS) (ID chiave di accesso e chiave di accesso segreta).Per maggiori informazioni, consulta [Chiavi di accesso](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) sul sito Web AWS.
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

> [!TIP]
> 
> **Suggerimento:** per supportare più utenti e gruppi di lavoro, è possibile aggiungere un gruppo di lavoro nel campo server.Ad esempio: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Amazon Athena.Per un elenco completo delle connessioni dati, seleziona Altro in A un server.Quindi procedi come segue:
    
    1. Immetti il nome del server.
    2. Immetti il nome della directory di staging S3.
    3. Inserisci l’ID della chiave di accesso AWS nel campo Nome utente.
    4. Inserisci la chiave di accesso segreta AWS nel campo Password.
    5. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    6. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) In **Connessioni** seleziona l’origine dati predefinita.
    2. Seleziona il catalogo e il database che desideri utilizzare.
    3. Trascina una o più tabelle nell’area di lavoro.
    4. Seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

> [!TIP]
> 
> **Suggerimento**: se viene visualizzata solo l’impostazione predefinita **AwsDataCatalog** nel menu a discesa Catalogo, puoi aggiungere la riga `MetadataRetrievalMethod=ProxyAPI` in un file athena.properties per risolvere il problema.Per maggiori informazioni, consulta [Customize JDBC Connections Using a Properties File](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Personalizzare le connessioni JDBC

Amazon Athena utilizza una connessione JDBC, che puoi personalizzare utilizzando un file di proprietà.Per maggiori informazioni, consulta [Customize JDBC Connections Using a Properties File](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) nella Community di Tableau.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Connect to your S3 data with the Amazon Athena connector in Tableau 10.3](https://www.tableau.com/it-it/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (e versioni successive) - Post del blog di Tableau con collegamenti alle risorse di Amazon Athena.
- [Tableau Desktop non riesce a connettersi ad Amazon Athena tramite il proxy con il codice di errore 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=it-it) - Articolo della Knowledge Base di Tableau con la procedura da eseguire per la risoluzione del problema.

## Altri articoli in questa sezione