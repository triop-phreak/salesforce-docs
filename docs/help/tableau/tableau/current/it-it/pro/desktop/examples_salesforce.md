---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26eb88d7586a703831506f9c1314a2e4cd50bc42e9c2640834facc16005a8946
title: Salesforce CRM
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e808ac3e9dd06e63a00be5e4d2f1edc941dcdeea2b8afa97c25691c1abbe1d72
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Salesforce CRM

Questo articolo descrive come connettere Tableau ai dati di Salesforce.com e impostare un’origine dati.

**Note**:  
\- Con Tableau Desktop, viene utilizzato OAuth per tutti gli accessi.L’accesso con nome utente e password non è un’opzione disponibile.  
\- Tableau Prep Builder supporta la connessione ai dati di Salesforce.com.Tuttavia, non tutte le opzioni del connettore descritte in questo articolo sono supportate.Per informazioni sugli elementi supportati da Tableau Prep Builder, consulta [Connettersi ai dati di Salesforce](https://help.tableau.com/current/prep/it-it/prep_connect.htm#salesforce_data) nella Guida di Tableau Prep Builder.  
\- Durante l’utilizzo del connettore Salesforce CRM, Tableau Desktop, Tableau Server e Tableau Cloud sono limitati alle estrazioni.  

## Prima di connetterti

Prima di iniziare, raccogli queste informazioni di connessione:

- Credenziali per l'accesso al dominio Salesforce (Salesforce.com o un dominio personalizzato) tramite OAuth

## Raccomandazione

### Configurare un client OAuth personalizzato per utilizzare i criteri IT dell’azienda

Puoi controllare completamente la tua configurazione OAuth in base ai criteri IT desiderati con un client OAuth personalizzato.L’opzione per l’utilizzo di un client OAuth personalizzato evita di essere vincolati ai cicli di rilascio di Tableau e alla pianificazione della rotazione del client OAuth di Tableau.Per informazioni su come configurare un client OAuth personalizzato, consulta [Configurare OAuth personalizzato per un sito](https://help.tableau.com/current/server/it-it/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site).

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti \> A un server fai clic su Altro... e seleziona Salesforce.Quindi procedi come segue:
    
    1. Verifica che l'URL dell'istanza sia corretto.L’impostazione predefinita è login.salesforce.com.
    2. Fai clic su Accedi.Verrai reindirizzato automaticamente all'URL specificato sopra.
    3. Immetti le credenziali di accesso per Salesforce.com.
    4. Seleziona Accedi.
    5. Nella finestra di dialogo Consenti accesso, seleziona Consenti.
        
        Se la connessione non riesce, verifica che le informazioni di autenticazione siano corrette.Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server o potrebbe non disporre dell’autorizzazione ad accedere ai dati.Contatta l’amministratore di rete o l’amministratore di Salesforce.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Seleziona una connessione standard o crea una connessione personalizzata.
        
        In Connessione standard, puoi selezionare da un elenco di query predefinite che rappresentano gli oggetti utilizzati di solito e trascinare quella selezionata sull’canvas.In alternativa, in Tabella, seleziona una tabella singola che include eventuali oggetti personalizzati creati dall’azienda e trascinala sull’canvas.
    3. Seleziona la scheda foglio per avviare l’analisi.

### Connessione a una sandbox o a un dominio personalizzato

Puoi anche scegliere di connetterti a un dominio diverso, ad esempio a una sandbox, per provare nuove funzionalità o a un'installazione personalizzata non ospitata nel dominio Salesforce principale.

1. Fai clic su Accedi come indicato sopra per andare alla pagina login.salesforce.com.
2. Fai clic su Usa dominio personalizzato.
3. Inserisci il nuovo sandbox o il nuovo dominio personalizzato, nel formato `[domain]--[sandbox name].sandbox`.Ad esempio: `mycustomdomain4--qa.sandbox`.

### Utilizzare un sottoinsieme di colonne

A partire dalla versione 2020.1 di Tableau Desktop, è possibile utilizzare un sottoinsieme di colonne.

Se vuoi selezionare un sottoinsieme di colonne con cui lavorare, fai doppio clic su Nuovo SQL personalizzato e utilizza questa sintassi:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Ad esempio, per lavorare con tre colonne della tabella Org (AccountRep, Department e CostCode) potresti digitare:

`SELECT AccountRep, Department, CostCode from Org`

Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

### Aggiornare i dati Salesforce

Dopo aver fatto clic sulla scheda foglio, Tableau importa i dati creando un’estrazione.

**Nota:**l’estrazione iniziale può richiedere più o meno tempo a seconda della quantità di dati inclusi.

Dopo l’estrazione iniziale, puoi eseguire un aggiornamento completo o incrementale dell’estrazione.Gli aggiornamenti incrementali dei dati di Salesforce includono qualsiasi oggetto di Salesforce aggiunto o modificato dopo l’ultimo aggiornamento incrementale.I risultati restituiti sono limitati ai 30 giorni precedenti.

Per aggiornare, seleziona Dati\> \[nome origine dati\] > Estrazione\> Aggiorna (incrementale) | Aggiorna (completo).

**Nota:** l’opzione di aggiornamento incrementale non supporta SQL personalizzato.

## Utilizzare gli acceleratori

Puoi utilizzare un acceleratore per creare rapidamente progettazioni di dashboard informative realizzate appositamente per le principali metriche di business su Tableau Desktop e Tableau Cloud. Per ulteriori informazioni, consulta [Utilizzare gli acceleratori per visualizzare rapidamente i dati](https://help.tableau.com/current/pro/desktop/it-it/accelerators.htm).

## Usare join in Salesforce

Quando imposti l’origine dati nella pagina Origine dati, quando trascini una tabella sull’canvas, l’elenco delle tabelle da cui puoi selezionare per creare un join viene filtrato.Puoi creare join su qualsiasi campo stringa e su campi che sono riferimenti limitati tra tabelle.Sono supportati solo i join a sinistra e interni.Puoi anche aggiungere join in un secondo momento.Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.htm).

Tieni presente che le connessioni Salesforce non supportano join non di uguaglianza e devono utilizzare l’operatore di uguaglianza (=).

### Limiti del join tra database con Salesforce

Salesforce supporta anche la combinazione di tabelle da database diversi tramite un join tra database.Per maggiori informazioni, consulta la sezione "Combinare le tabelle da database diversi" nella sezione [Creare un join dei dati](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.htm).

Quando si include una connessione Salesforce in un’origine dati multi-connessione, l’origine dati non supporta le funzionalità seguenti:

- Connessioni live
- Filtri di estrazione
- Aggiornamenti incrementali dell’estrazione
- Visualizzazione dei dati nella griglia di dati

## Risolvere i problemi delle connessione di Salesforce

Tableau sfrutta le diverse API force.com per connettersi ai dati di Salesforce.com, Force.com e Database.com.Questi servizi hanno alcune limitazioni sul tipo e sulla quantità di dati a cui è possibile accedere in un determinato momento.In caso di problemi di connessione, l’elenco di limitazioni comuni seguente potrebbe esserti di aiuto.

### Configurazione del profilo utente e dell’account aziendale

Per connettere Tableau ai dati di Salesforce, è necessario abilitare tutti i seguenti elementi nell’account dell’azienda e nel tuo profilo utente:

- OAuth per l’accesso
- API REST per ottenere i metadati
- API BULK per scaricare oggetti
- API REST scaricare oggetti non supportati dall’API BULK
- API SOAP replica per il recupero delle modifiche nei dati

Per ottimizzare le prestazioni e garantire che le API siano disponibili per tutti i clienti, Salesforce.com bilancia il carico limitando il numero di richieste API simultanee e il numero totale di richieste API complessive.Se durante la connessione con Tableau si raggiungono questi limiti, si visualizza un errore.Per maggiori informazioni su questi limiti, consulta la documentazione per sviluppatori di Salesforce.com.

Nota: alcune edizioni di Salesforce potrebbero non consentire l’accesso alle API.Contatta l’amministratore di Salesforce per verificare che il tuo l’account disponga dell’accesso al suddetto elenco di API.

### Errori durante l’estrazione

Quando ti connetti a Salesforce con Tableau, i dati vengono estratti automaticamente in un file di estrazione dati Tableau.In alcuni casi, non è possibile estrarre alcuni campi a causa dei limiti dei caratteri.Nello specifico, i campi di testo con più di 4096 caratteri e i campi calcolati non sono inclusi nell’estrazione.Se nei tuoi dati sono presenti campi calcolati, sarà necessario ricrearli in Tableau dopo aver creato l’estrazione.

Inoltre, l’API Force.com limita le query a 10.000 caratteri totali.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- Leggi il white paper di Tableau: [5 modi per ottenere il massimo dai tuoi dati Salesforce](https://www.tableau.com/learn/whitepapers/5-ways-maximize-your-salesforce-data) (registrazione o accesso necessario).