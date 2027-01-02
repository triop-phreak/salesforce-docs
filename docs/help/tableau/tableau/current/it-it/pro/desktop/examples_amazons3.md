---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8b61bdb0aa16ec10e0ab79f060d3074897927ef04f088c81483bc8ada6a83af
title: Amazon S3
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42dadf1a625493d96b254022baa2a094816a262f27d89c2f09b54cf474a5baf2
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Amazon S3

Questo articolo descrive come connettere Tableau al connettore senza driver Amazon S3 e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli le seguenti informazioni di connessione:

- La regione AWS del bucket S3.
- Il nome del bucket S3.
- La chiave di accesso IAM di AWS per il bucket S3 (ID chiave e chiave di accesso segreta).

### Autorizzazioni

Assicurati che il tuo utente IAM di AWS disponga delle autorizzazioni di lettura per il bucket S3.

### Suggerimenti

Questi suggerimenti possono contribuire a migliorare le prestazioni:

- Il client è in esecuzione in un ambiente AWS (ad esempio, Tableau Server installato in un’istanza EC2 o utilizzando Tableau Cloud).
- L’accesso alla stessa regione offre prestazioni migliori rispetto a quando si supportano i bucket tra regioni. Potrebbero essere previsti costi aggiuntivi per i bucket tra regioni a causa delle tariffe per l’uscita dei dati.

### Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in **Connetti**, seleziona **Amazon S3** dall’elenco di **Connettori** **aggiuntivi**.
2. Seleziona **Installa e riavvia Tableau** per installare il connettore.
3. Dopo il riavvio di Tableau, vai a **Connetti**, quindi seleziona **Amazon S3** dall’elenco dei connettori installati.
4. Inserisci la regione del bucket, il nome del bucket, l’ID della chiave di accesso e la chiave di accesso segreta.
5. Seleziona **Accedi**.
6. Nei contenuti del bucket seleziona un file a cui connetterti.
7. Seleziona **Connetti**.

### Impostare l’origine dati

Per impostare un’origine dati, completa le seguenti fasi.

1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina.
2. Inserisci un nome di origine dati univoco da utilizzare in Tableau.
3. Trascina nel canvas dal riquadro di sinistra uno o più file a cui desideri connetterti.
4. Per avviare l’analisi, seleziona la scheda Foglio 1.

### Unificare i dati

Puoi unificare i file dal bucket S3. Per maggiori informazioni sull’unificazione, consulta [Unificare i dati](https://help.tableau.com/current/pro/desktop/it-it/union.htm).

**Unificazioni con caratteri jolly**

Per eseguire un’unificazione con caratteri jolly con file nelle sottocartelle, la cartella radice o il bucket deve contenere almeno un file incluso nell’unificazione corrispondente alla struttura dei file nelle sottocartelle. Questo file è il primo file a cui ti connetti durante la creazione dell’unificazione.

L’unificazione con caratteri jolly funziona per i file CSV, ma non è supportata per i file Excel.

### Problemi noti e limitazioni

Nelle sezioni seguenti sono descritti i problemi noti e le limitazioni che possono influire sul corretto utilizzo del connettore Amazon S3.

**Nota:** questo connettore non è attualmente supportato nelle connessioni virtuali o nel Web authoring di Tableau Prep.

**Problemi noti e limitazioni dell’autenticazione**

- È supportata solo l’autenticazione con chiave segreta/chiave di accesso dell’utente IAM di Amazon senza token di sessione.

**Problemi noti e limitazioni della pubblicazione**

- Le cartelle di lavoro e le origini dati devono essere pubblicate utilizzando l’opzione di autenticazione “Password incorporata”. L’opzione “Avvisa utente” non è attualmente supportata.

**Problemi noti e limitazioni dell’unificazione**

- Solo Tableau Desktop supporta un’unificazione con caratteri jolly.
- Il Web authoring supporta solo l’unificazione manuale definita dall’utente (trascinamento dei file).
- L’unificazione con caratteri jolly non supporta i file Excel.

**Problemi noti e limitazioni per il tipo di file**

- Al momento sono supportati i file Parquet,.csv, .gz compressi ed Excel.
- Per impostazione predefinita, tutti i dati vengono importati in formato stringa.
- È supportata solo la codifica UTF-8.
- Non puoi unificare o creare un join di più tipi di file in un’unica connessione (ad esempio, Parquet e.csv insieme).
- Al momento sono supportati solo i file.csv delimitati da virgole.
- La dimensione massima di un file è 15 GB.
- L’insieme di risultati cumulativo di un join o di un’unificazione non può superare i 15 GB.
- I file Excel attualmente non possono avere una dimensione superiore a circa 100 MB, a causa di problemi di prestazioni del parser di file Excel nel connettore.

**Ulteriori problemi noti e imitazioni per i file Parquet**

- I file parquet devono essere nel formato descritto nella [documentazione dell’API Hyper](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet).
- Le colonne nidificate e quindi i tipi nidificati MAP e LIST non sono supportati.
- I tipi BSON, UUID ed ENUM non sono supportati.
- Il tipo fisico FIXED\_LEN\_BYTE\_ARRAY senza alcun tipo logico o convertito non è supportato.
- Il tipo DECIMAL è supportato solo fino a 8 byte (18 cifre decimali). Prendi in considerazione l’utilizzo di double se hai bisogno di più di 18 cifre decimali.
- I tipi TIME\_MILLIS e TIME\_NANOS non sono supportati. Prendi in considerazione l’utilizzo di TIME\_MICROS.
- La codifica BIT\_PACKED deprecata non è supportata. Nessun file Parquet recente dovrebbe utilizzare questa codifica, poiché è deprecata da oltre cinque anni.
- La codifica DELTA\_LENGTH\_BYTE\_ARRAY e la recente codifica BYTE\_STREAM\_SPLIT non sono supportate, poiché non sono scritte da alcuna libreria.
- Le compressioni supportate sono SNAPPY, GZIP, ZSTD e LZ4\_RAW.

**Connessione ai dati nelle regioni in Cina**

A partire dalla versione 2.1.4 del connettore Amazon S3, è possibile connettersi ai dati nelle regioni AWS in Cina con le seguenti limitazioni:

- Tableau Desktop, Tableau Server e Tableau Cloud possono connettersi ai file Excel senza limitazioni.
- I file CSV e Parquet non sono accessibili in Tableau Desktop e Tableau Cloud.
- Tableau Server può essere configurato per l’accesso ai file CSV e Parquet utilizzando il seguente comando tsm:
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://www.tableau.com/it-it/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - White paper di Tableau (registrazione o accesso obbligatorio)
- [Explore Big Data Analytics with Amazon Redshift](https://www.tableau.com/it-it/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Webinar su richiesta di Tableau (registrazione o accesso obbligatorio)