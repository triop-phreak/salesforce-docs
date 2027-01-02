---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72a718de299cf668a59c1650f3713997a55179304900ee8601e07bec6977b742
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f08e974d988a8e521efbd15ed9181100b7f3a1678667919cfc2a37c86ee1250a
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Azure Data Lake Storage Gen2

Questo articolo descrive come eseguire la connessione ad Azure Data Lake Storage Gen2 e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, rivedi gli elementi nell’elenco seguente.

- Ottieni le credenziali dell’account per Azure Active Directory tramite OAuth.
- Ottieni l’URL per l’endpoint di archiviazione di Azure.
- Tableau supporta solo OAuth per l’autenticazione. Per consentire l’autenticazione, devi inserire "connectors.tableau.com" nell’elenco consentiti.

**Nota:** questo connettore utilizza solo il tenant predefinito per l’account Azure. Per utilizzare risorse di Azure Data Lake Storage Gen2 con Tableau, devono essere associate al tenant predefinito.

## Raccomandazione

### Configurare un client OAuth personalizzato per utilizzare i criteri IT dell’azienda

Puoi controllare completamente la tua configurazione OAuth in base ai criteri IT desiderati con un client OAuth personalizzato. L’opzione per l’utilizzo di un client OAuth personalizzato evita di essere vincolati ai cicli di rilascio di Tableau e alla pianificazione della rotazione del client OAuth di Tableau. Per informazioni su come configurare un client OAuth personalizzato, consulta [Configurare OAuth personalizzato per un sito](https://help.tableau.com/current/server/it-it/config_oauth_azure_ad.htm#custom).

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Azure Data Lake Storage Gen2. Per un elenco completo delle connessioni dati, seleziona Altro in A un server.
2. Se la scheda Tableau si apre nel browser predefinito, procedi come segue:
    
    1. Accedi ad Azure Data Lake Storage Gen2 utilizzando il tuo account Azure. Scegline uno dall’elenco o seleziona Usa un altro account per immettere l’indirizzo e-mail o il numero di telefono.
    2. Seleziona Accetta per permettere a Tableau di accedere ai dati di Azure Data Lake Storage Gen2.
    3. Chiudi la finestra del browser quando ti viene richiesto.
3. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. Nella scheda Sfoglia immetti l’endpoint di archiviazione di Azure per l’account Azure.
        
        **Nota:** per l’account di archiviazione deve essere abilitato "Data Lake Storage Gen2".
    2. Passa al file che desideri utilizzare e selezionalo.
    
    Oppure
    
    - Nella scheda URL del file immetti l’URL del file.

### Informazioni sugli account di archiviazione di Azure

Quando si usa Tableau con Azure Data Lake Storage Gen2, l’account di archiviazione utilizzato deve essere impostato con almeno una delle opzioni seguenti:

- Autorizzazione di lettura concessa in modo esplicito per i file a cui desideri accedere (Lettura/Esecuzione per le cartelle)
- Ruolo Lettore dei dati dei BLOB di archiviazione o Proprietario dei dati dei BLOB di archiviazione assegnato all’account

Per altre informazioni sulla configurazione di un account di archiviazione, consulta [Create a storage account to use with Azure Data Lake Storage Gen2](https://docs.microsoft.com/en-us/azure/storage/blobs/create-data-lake-storage-account) nel sito Microsoft.

A un account di archiviazione di Azure possono essere associati più endpoint con vari servizi. In Tableau, ti connetterai all’endpoint di archiviazione abilitato per "Data Lake Storage Gen2".

Quando l’account di archiviazione è configurato, devi abilitare queste opzioni CORS per il servizio BLOB al fine di consentire l’accesso corretto da Tableau:

Origini consentite impostato su “\*” Metodi consentiti impostato su “GET, OPTIONS”

Intestazioni consentite impostato su “\*”

A un account di archiviazione di Azure possono essere associati più endpoint con vari servizi. In Tableau, ti connetterai all’endpoint di archiviazione abilitato per "Data Lake Storage Gen2".

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.