---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09f595dca172ef0a6d142594d8a9d636dbd0da80cd6076d7e0b8094d56ae8cd6
title: Monitorare le esportazioni dei dati con il log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 354d0ed8250407b6328eef82c991030ab93a008a3fc9c3dbae77517f7fd03357
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Monitorare le esportazioni dei dati con il log attività

Il monitoraggio dell’utilizzo dei dati della tua azienda è una parte importante dell’attività di un amministratore. Utilizzando il log attività puoi possibile visualizzare le esportazioni dei dati in tempo reale per garantire la conformità e la sicurezza dei dati.

In questo argomento viene spiegato in che modo gli amministratori possono utilizzare diversi tipi di eventi per vedere quali utenti hanno esportato i dati, tra cui:

- **Download dei contenuti pubblicati:** si riferisce al download di cartelle di lavoro, origini dati e flussi pubblicati sul sito Tableau Cloud.
- **Accesso o esportazione dei dati dai contenuti pubblicati:** si riferisce all’esportazione di dati da viste o dashboard pubblicate, ad esempio il download di un’immagine della vista in formato .png o l’esportazione dei dati come file con valori separati da virgole (CSV).

## Prerequisiti

Per monitorare le esportazioni dei dati, i dati del log attività devono essere in un formato strutturato e interrogabile. Prima di continuare, assicurati che siano soddisfatti questi prerequisiti:

- **Configurazione del log attività:** configura il log attività in modo che i file di log vengano scritti nel bucket AWS S3.
- **Importazione dei dati:** importa i file di log generati dal log attività in uno strumento di monitoraggio, come Splunk o Amazon EventBridge. In alternativa, puoi importarli in un data warehouse cloud come Snowflake o Google BigQuery. L’obiettivo è ottenere dati in un formato che consenta di analizzarli o eseguire query facilmente.

**Nota:** il processo di importazione dei dati del log attività in un archivio dati non viene illustrato in questo argomento. Per istruzioni dettagliate, consulta [Impostare il log attività](https://help.tableau.com/current/online/it-it/activity_log_setup.htm) e la documentazione relativa alla piattaforma dati scelta.

## Motivi per cui monitorare le esportazioni dei dati

Puoi utilizzare il log attività per monitorare le esportazioni dei dati per i seguenti scenari:

- **Maggiore sicurezza e conformità:** consente di identificare se le informazioni sensibili sono state esportate senza autorizzazione. Questo è utile per garantire il rispetto delle politiche di sicurezza interne e dei requisiti di conformità alle normative esterne, come GxP, GDPR o HIPAA.
- **Governance dei dati:** sapere chi esporta i dati è utile per controllare le tue risorse di dati. Una maggiore visibilità ti consente di individuare casi di replica, uso improprio o diffusione involontaria dei dati. Questo è utile a garantire il rispetto dei criteri di governance dei dati.
- **Comprendere il comportamento degli utenti:** l’analisi dei modelli di esportazione dei dati può fornire indicazioni utili sul modo in cui gli utenti interagiscono con i dati. Questo è utile per decidere i criteri di accesso ai dati, identificare le aree in cui richiedere ulteriore formazione o individuare soluzioni per facilitare il reperimento dei dati.

## Comprendere gli eventi di esportazione nel log attività

Dopo aver chiarito i motivi per cui il monitoraggio delle esportazioni di dati è importante, passiamo a esaminare come vengono indicate le azioni degli utenti nel log attività. Questa sezione consente di identificare azioni specifiche eseguite dagli utenti su un sito e gli eventi del log attività corrispondenti.

A seconda di come sono stati esportati i dati, potrebbe essere necessario un filtro endpoint per il tipo di evento.

### Menu delle azioni di download

Questa tabella mostra in che modo le azioni di download eseguite nei menu dei contenuti di Tableau Cloud vengono visualizzate nel log attività.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interazione dell’utente</th><th>Nome dell’evento nel log attività</th><th>Nome dell’endpoint (endpointName)</th></tr><tr><td>Scarica cartella di lavoro</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>Non applicabile</td></tr><tr><td>Scarica origine dati</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>Non applicabile</td></tr><tr><td>Scarica flusso</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>Non applicabile</td></tr></tbody></table>

**Esempio**

Per vedere quali utenti hanno esportato una cartella di lavoro:

1. Apri lo strumento di monitoraggio che hai configurato, come Splunk o Amazon EventBridge.
2. Filtra per `endpointName = hist_download_workbook`.

![Un menu a discesa mostra le opzioni per modificare, condividere, scaricare e spostare una cartella di lavoro.](/tableau/current/it-it/online/it-it/Img/export_from_action_menu.png)

### Esportazione da viste

Questa tabella mostra in che modo le azioni di esportazione eseguite sulle viste vengono visualizzate nel log attività. Per maggiori informazioni sui formati di esportazione specifici, consulta [Scaricare viste e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/export.htm) nella Guida di Tableau Desktop e Web authoring.

**Nota:** il log attività non registra le esportazioni (ad esempio PNG, CSV o PDF) avviate utilizzando l’API REST di Tableau.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interazione dell’utente</th><th>Nome dell’evento nel log attività</th><th>Nome dell’endpoint (endpointName)</th></tr><tr><td>Esporta i dati di riepilogo</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>Non applicabile</td></tr><tr><td>Esporta i dati sottostanti</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>Non applicabile</td></tr><tr><td>Esporta cartella di lavoro*</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>Non applicabile</td></tr><tr><td>Esporta nell’immagine</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Esporta in tabella a campi incrociati*</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Esporta in CSV*</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Esporta in PDF*</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Esporta in PowerPoint*</td><td><a href="https://help.tableau.com/current/online/it-it/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*Per questo formato di download viene visualizzata una finestra di dialogo di conferma. Se gli utenti confermano, nei log viene registrato un endpoint `getSessionTempFile`. Se gli utenti chiudono la finestra di dialogo senza confermare, non viene registrato alcun valore.

**Esempio**

Per trovare gli utenti che hanno esportato in formato CSV:

1. Apri lo strumento di monitoraggio che hai configurato, come Splunk o Amazon EventBridge.
2. Filtra in base a questi valori:
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Un menu a discesa include le opzioni per il formato di file, come immagine, dati o PDF.](/tableau/current/it-it/online/it-it/Img/export_from_view.png)