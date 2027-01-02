---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c70d196f93c84c5a6ed53704a833e2acdc714b2658790741a0cad623f9a8d22
title: Google BigQuery
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_googlebigquery.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_googlebigquery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42556a6a54076bd9b36905b81e4fa26ccaf3080183545636efb441dbf0343a7f
description: Connect Tableau to Google BigQuery and set up the data source with OAuth.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Google BigQuery

Questo articolo descrive come connettere Tableau a Google BigQuery e impostare l’origine dati.

Note: alcune delle funzionalità e personalizzazioni elencate in questo articolo non sono supportate in Tableau Prep Builder.Per maggiori informazioni sulla connessione ai dati in Prep Builder, consulta [Connettersi ai dati](https://help.tableau.com/current/prep/it-it/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- E-mail o telefono e password di Google BigQuery

## Raccomandazione

### Configurare un client OAuth personalizzato per utilizzare i criteri IT dell’azienda.

Puoi controllare completamente la tua configurazione OAuth in base ai criteri IT desiderati con un client OAuth personalizzato.L’opzione per l’utilizzo di un client OAuth personalizzato evita di essere vincolati ai cicli di rilascio di Tableau e alla pianificazione della rotazione del client OAuth di Tableau.Per informazioni su come configurare un client OAuth personalizzato, consulta [Configurare OAuth personalizzato per un sito](https://help.tableau.com/current/server/it-it/config_oauth_google.htm#custom).

## Effettuare la connessione e impostare l’origine dati

**Nota:** per utilizzare le credenziali dell’account di servizio per una nuova origine dati Google BigQuery, la connessione deve essere creata in Tableau Desktop.

1. Avvia Tableau e in Connetti, seleziona Google BigQuery.
    
    Scegli una delle seguenti due opzioni per continuare.
    
    Opzione 1:
    
    1. In Autenticazione seleziona **Accesso con OAuth**.
    2. Fai clic su **Accedi**.
    3. Inserisci la tua password per continuare.
    4. Seleziona **Accetta** per consentire a Tableau di accedere ai dati di Google BigQuery.Ti verrà richiesto di chiudere il browser.
    
    ![Finestra di autenticazione di Google BigQuery con l’opzione Accesso con OAuth selezionata per il menu a discesa Autenticazione.](/tableau/current/it-it/pro/desktop/it-it/Img/example_googlebigqueryoauth.png)
    
    Opzione 2:
    
    > [!TIP]
    > 
    > **Suggerimento:** se utilizzi Tableau Server o Tableau Cloud per la pubblicazione, devi iniziare eseguendo l’accesso al prodotto che stai utilizzando, quindi aggiungere le credenziali di Google BigQuery salvate nelle impostazioni dell’account.Ciò impedisce un errore di credenziali non valide.
    
    1. In Autenticazione seleziona **Accedi tramite account servizio (file JSON)**.
    2. Immetti il percorso del file o utilizza il pulsante **Sfoglia** per cercarlo.
    3. Fai clic su **Accedi**.
    4. Inserisci la tua password per continuare.
    5. Seleziona **Accetta** per consentire a Tableau di accedere ai dati di Google BigQuery.Ti verrà richiesto di chiudere il browser.

![Finestra di autenticazione di Google BigQuery con l’opzione Accedi tramite account servizio selezionata per il menu a discesa Autenticazione.](/tableau/current/it-it/pro/desktop/it-it/Img/example_googlebigquery2.1.png)

4. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. (Facoltativo) Dall’elenco a discesa Progetto di fatturazione seleziona un progetto di fatturazione.Se non selezioni un progetto di fatturazione, nel campo viene visualizzato `EmptyProject` dopo aver selezionato i campi rimanenti.
    3. Dall’elenco a discesa Progetto seleziona un progetto.In alternativa, seleziona publicdata per connetterti ai dati di esempio in BigQuery.
    4. Dall’elenco a discesa Insieme di dati seleziona un insieme di dati.
    5. In Tabella, seleziona una tabella.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).
        
        **Nota:** a partire dalla versione 2026.2 di Tableau, puoi connetterti a colonne spaziali.Per maggiori informazioni, consulta [Connettersi ai dati spaziali in un database](https://help.tableau.com/current/pro/desktop/it-it/maps_spatial_sql.htm).

Note:  
\- Google BigQuery ha modificato il supporto da BigQuery Legacy SQL (BQL) a SQL standard.Le cartelle di lavoro verranno aggiornate al supporto standard SQL quando le aprirai in Tableau.  
\- A causa dei grandi volumi di dati di BigQuery, Tableau consiglia la connessione live.  
\- La funzione Radianti() non è supportata in Google BigQuery.

## Utilizzare gli attributi di personalizzazione per migliorare le prestazioni delle query

**Nota**: gli attributi di personalizzazione non sono attualmente supportati in Tableau Prep Builder.

È possibile utilizzare gli attributi di personalizzazione per migliorare le prestazioni di insiemi di risultati di grandi dimensioni restituiti da BigQuery a Tableau Cloud, Tableau Server e Tableau Desktop.

Puoi includere gli attributi di personalizzazione nella tua cartella di lavoro pubblicata o nell’origine dati, purché tu specifichi gli attributi prima di pubblicare la cartella di lavoro o l’origine dati su Tableau Cloud o su Tableau Server.

### Usare attributi di personalizzazione Google BigQuery

Gli attributi di personalizzazione accettano i valori interi e influiscono sia sulle query live che sugli aggiornamenti di estrazione per la connessione specificata.

Gli attributi seguenti offrono il supporto migliore per incrementare le prestazioni di insiemi di risultati di grandi dimensioni:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-tasks</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Numero di attività in background parallele da utilizzare durante il recupero dei dati tramite HTTP.Il valore predefinito è 10.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-large-fetch-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Numero di righe da recuperare in ogni batch per le query di spool.Il valore predefinito è 50000.</p></td></tr></tbody></table>

Sono inoltre disponibili i seguenti attributi, utilizzati per le query di piccole dimensioni:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-rows</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Numero di righe da recuperare in ogni batch per le query non di spool.Il valore predefinito è 10000.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-response-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Numero di righe restituite nelle query non di batch non di spool.Il valore predefinito è 10000.</td></tr></tbody></table>

Questa impostazione di funzionalità accetta i valori Yes o No e può essere utile durante i test:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CAP_BIGQUERY_FORCE_SPOOL_JOB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Forza tutte le query per utilizzare l’approccio tabella temp.Il valore predefinito è "No". Imposta il valore su "Sì" per attivare l’attributo.</td></tr></tbody></table>

#### Come Tableau restituisce le righe da Google BigQuery

Tableau utilizza due approcci per restituire le righe da BigQuery: l’approccio predefinito non di spool o l’approccio della tabella temporanea (spool):

- Al primo tentativo, le query vengono eseguite utilizzando la query predefinita non di spool, che utilizza l’impostazione bq-fetch-rows.
- Se il set risultante è troppo grande, l’API BigQuery restituisce un errore e il connettore Tableau BigQuery tenta di rieseguire la query salvando i risultati in una tabella temporanea BigQuery.Il connettore BigQuery legge quindi da quella tabella temporanea, che è un processo di spool che utilizza l’impostazione bq-large-fetch-rows.

### Come specificare gli attributi

È possibile specificare gli attributi in uno dei due modi seguenti: in un file di personalizzazione origine dati di Tableau `.tdc` oppure nella cartella di lavoro o nell’origine dati XML.

#### Specificare gli attributi in un file `.tdc`

Per specificare gli attributi di personalizzazione durante un’operazione di pubblicazione della cartella di lavoro dell’origine dati da Tableau Desktop, esegui la procedura seguente:

1. Crea un file XML contenente gli attributi di personalizzazione.
2. Salva il file con un’estensione `.tdc` , ad esempio `BigQueryCustomization.tdc`
3. Salva il file nella cartella `My Tableau Repository\Datasources`.

Gli attributi di personalizzazione nei file `.tdc` sono letti e inclusi da Tableau Desktop quando l’origine dati o la cartella di lavoro vengono pubblicate su Tableau Cloud o Tableau Server.

Importante: i file TDC possono essere utilizzati per personalizzare la funzionalità di una connessione o per diagnosticare e risolvere problemi relativi alla connessione ai dati.Tableau non è in grado di verificare in dettaglio ogni potenziale modifica che potresti apportare a questi file.La creazione e l'utilizzo dei file TDC richiedono modifiche manuali ed è fondamentale sottoporli ad accurati test prima di distribuirli in un ambiente di produzione.

##### Esempio di un file con estensione .tdc con impostazioni consigliate per estrazioni di grandi dimensioni

<connection-customization class='bigquery' enabled='true' version='8.0' >

  <vendor name='bigquery' />

  <driver name='bigquery' />

  <customizations>

    <customization name='bq-fetch-tasks' value='10' />

    <customization name='bq-large-fetch-rows' value='10000' />

  </customizations>

</connection-customization>

#### Incorporare manualmente nel file XML gli attributi della cartella di lavoro o del file di origine dati

È possibile incorporare manualmente gli attributi di personalizzazione nel tag “connection” del file workbook.twb o del file .tds dell’origine dati.Gli attributi di personalizzazione BigQuery sono in grassetto nell’esempio seguente in modo da facilitarne la visualizzazione.

##### Esempio di attributi incorporati manualmente

`<connection CATALOG='publicdata' EXECCATALOG='some-project-123' REDIRECT_URI='some-url:2.0:oob' SCOPE='https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email' authentication='yes' bq-fetch-tasks='10' bq-large-fetch-rows='10000'bq_schema='samples' class='bigquery' connection-dialect='google-bql' connection-protocol='native-api' login_title='Sign in to Google BigQuery' odbc-connect-string-extras='' project='publicdata' schema='samples' server='googleapis.com/bigquery' server-oauth='' table='wikipedia' username=''>`

## Verificare se la cartella di lavoro utilizza SQL standard o SQL legacy

Nel 2016, Google ha aggiornato le API BigQuery per supportare SQL standard, oltre a SQL BigQuery (ora chiamata SQL legacy).A partire da Tableau 10.1, il connettore di Google BigQuery è stato aggiornato per supportare SQL standard, risultando ancora compatibile con SQL legacy.SQL Standard consente agli utenti del connettore BigQuery di utilizzare espressioni Level of Detail, di ottenere una convalida dei metadati più rapida e di selezionare un progetto di fatturazione con la connessione.

Adesso, al momento di creare una cartella di lavoro, Tableau supporta SQL standard per impostazione predefinita.Tableau supporta inoltre SQL legacy utilizzando l’opzione Usa SQL legacy nel riquadro Dati.Ad esempio, quando apri una cartella di lavoro creata utilizzando una versione precedente di Tableau Desktop, se questa utilizza SQL legacy, verrà selezionata l’opzione Usa SQL legacy.

È possibile configurare l’opzione Usa SQL legacy per i motivi seguenti:

- Disponi di una cartella di lavoro esistente che desideri aggiornare per utilizzare SQL standard al fine di scrivere espressioni Level of Detail o per sfruttare gli altri miglioramenti.In questo caso, verifica che l’opzione Usa SQL legacy non sia selezionata.
- Stai creando una cartella di lavoro che deve connettersi a una vista SQL legacy.Non è possibile combinare SQL legacy con SQL standard, pertanto devi selezionare l’opzione Usa SQL legacy per consentire il funzionamento della cartella di lavoro.

In Google BigQuery le viste sono scritte in SQL standard o SQL legacy.È possibile creare un join delle viste scritte in SQL standard con altre viste scritte in SQL standard oppure un join delle viste scritte in SQL legacy con altre viste scritte in SQL legacy ed è inoltre possibile creare il join con una tabella delle viste scritte in entrambe le versioni di SQL.Non è tuttavia possibile creare un join delle viste scritte in SQL standard e delle viste scritte in SQL legacy in una cartella di lavoro.Quando crei un join delle viste, devi impostare la casella di controllo Usa SQL legacy affinché corrisponda al tipo di SQL utilizzato nella vista a cui ti connetti.

Nota:Tableau Desktop offre supporto limitato per i dati nidificati quando utilizzi SQL legacy o SQL standard.Se ad esempio una tabella contiene dati nidificati e utilizzi SQL legacy o SQL standard nella pagina dell’origine dati, la funzione Aggiorna adesso non darà alcun risultato.

Per maggiori informazioni sulla migrazione da SQL legacy a SQL standard, consulta [Migrating from legacy SQL](https://cloud.google.com/bigquery/sql-reference/migrating-from-legacy-sql) nel sito Web di Google Cloud Platform.

## Utilizza BigQuery BI Engine per analizzare i dati

Puoi utilizzare BigQuery BI Engine per eseguire servizi di analisi veloci e a bassa latenza e analisi interattive con rapporti e dashboard supportati da BigQuery.Per maggiori informazioni, incluse le istruzioni su come integrare BigQuery BI Engine con Tableau, consulta [Analizzare i dati di BigQuery con BI Engine e Tableau Desktop](https://docs.cloud.google.com/bigquery/docs/analyze-data-tableau?hl=en) (in inglese) nella documentazione di Google.

## Risoluzione dei problemi relativi a Google BigQuery

### Connessioni a più account

Quando utilizzi il Web authoring o la pubblicazione sul Web, non è possibile usare più account di Google BigQuery nella stessa cartella di lavoro.In Tableau Desktop è possibile disporre di più connessioni ad account Google BigQuery.

Durante la pubblicazione dei flussi, le credenziali che utilizzi per connetterti a Google BigQuery nella fase di input devono corrispondere alle credenziali impostate nella scheda Impostazioni nella pagina Impostazioni account personale per Google BigQuery in Tableau Server o Tableau Cloud.Se selezioni credenziali diverse o non selezioni le credenziali nell’impostazione di autenticazione durante la pubblicazione del flusso, il flusso ha esito negativo con un errore di autenticazione finché non modifichi la connessione per il flusso in Tableau Server o Tableau Cloud in modo che corrisponda a tali credenziali.

### Web authoring con Internet Explorer 11 ed Edge

In Internet Explorer 11 ed Edge non è possibile accedere a un server utilizzando una connessione non protetta (http).Utilizza una connessione protetta (https) o cambia browser.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Impostare Oauth per Google](https://help.tableau.com/current/server/it-it/config_oauth_google.htm): configura le connessioni Oauth per Tableau Server.
- [Connessioni Oauth](https://help.tableau.com/current/online/it-it/protected_auth.htm): configura le connessioni Oauth per Tableau Cloud.
- [Google BigQuery & Tableau: Best Practices](https://www.tableau.com/learn/whitepapers/google-bigquery-tableau-best-practices) - Leggi il libro bianco di Tableau (sono necessari la registrazione o l’accesso)