---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc498e1632f0d8b8a019bd15b978197ff4102c18342894cef1385a15e73472dc
title: Utilizzo di origini dati incorporate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bb46281e27f5f35dbacd38dc84ee4b19f723cf5c61d8d9420afcf55f6095398
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Utilizzare origini dati incorporate

Tableau Bridge supporta le origini dati incorporate e le origini dati pubblicate. Con il supporto per le origini dati incorporate, i contenuti esistenti che richiedono Bridge possono essere migrati così come sono, invece di convertire le origini dati incorporate in origini dati pubblicate.

**Nota**: per le connessioni di aggiornamento delle estrazioni Bridge che contengono origini dati incorporate, è possibile combinare dati provenienti da più origini. Vedi [Scenari con più connessioni](https://help.tableau.com/current/online/it-it/to_bridge_manage.htm).

## Considerazioni

- Bridge può supportare fino a 16 query live per client. Con il supporto per le origini dati incorporate, viene eseguito un conteggio aggiuntivo rispetto alla quota aggiornata.
- Per informazioni su come Tableau Bridge può influire sulla capacità del sito, consulta [Capacità del sito Bridge](https://help.tableau.com/current/online/it-it/to_bridge_site_capacity.htm).
- Quando i dati sono incorporati nella cartella di lavoro, sono esclusivi della cartella di lavoro: gli altri utenti di Tableau Desktop non possono connettersi ai dati. È possibile impostare le pianificazioni di aggiornamento dell’estrazione con la stessa procedura utilizzata per le origini dati pubblicate.
- Ogni origine dati incorporata dispone di una connessione distinta ai dati. Le prestazioni potrebbero essere compromesse in caso di connessione a copie duplicate dei dati, ad esempio quando ci si connette ai dati originali e ogni cartella di lavoro dispone di una propria pianificazione di aggiornamento.
- I processi pianificati esistenti verranno instradati a Bridge una volta configurati i mapping del pool e l’elenco consentiti della rete privata per l’origine dati. Questo perché il tipo di rete per le origini dati incorporate è determinato dai mapping del pool e dall’elenco consentiti della rete privata.
- Un’origine dati pubblicata in genere è l’opzione migliore per le attività di aggiornamento delle estrazioni di lunga durata. Per maggiori informazioni, consulta [Ottimizzare le prestazioni di aggiornamento di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_eds_performance.htm).
- Le estrazioni incorporate aggiornate tramite Tableau Bridge utilizzano query live. L’estrazione viene scritta nel server Tableau Cloud anziché nel computer client Tableau Bridge. Pertanto, tieni in considerazione il timeout delle query live quando prevedi di utilizzare estrazioni incorporate nella tua organizzazione. Consulta [Limiti di timeout](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm#timeout).

### Limitazioni

- Le pianificazioni legacy di Bridge non sono supportate.
- Il pool predefinito non supporta le origini dati incorporate. Devi utilizzare un pool che è stato configurato. Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).
- Le connessioni live per i dati di file (come .csv e .xlsx) non sono supportate da Bridge quando la connessione è un’origine dati incorporata.
- Gli aggiornamenti delle estrazioni per file di origini dati incorporate sono supportati nel client Windows di Bridge. Devi utilizzare un pool configurato per le origini dati incorporate e il percorso del file deve utilizzare il formato UNC. Tableau consiglia di limitare la dimensione dei file a 5 GB.
- I dati dei file non sono supportati su Bridge per Linux per contenitori.
- Le cartelle di lavoro pubblicate con l'API REST di Tableau o con strumenti che utilizzano l’API (come Content Migration Tool) non supportano gli aggiornamenti dei dati tramite Tableau Bridge se le origini dati sono incorporate.
    - Questa limitazione vale anche per le cartelle di lavoro caricate manualmente utilizzando l’opzione “Carica” direttamente dall’interfaccia Web di Tableau Cloud.
    - Per i file Excel o flat che puntano a un percorso UNC, la pubblicazione con l’API REST genererà un [errore `FAKEPATH`](https://help.salesforce.com/s/articleView?id=005232592&type=1). Ciò si verifica perché il processo di pubblicazione basato su API non è in grado di risolvere correttamente il percorso del file locale o di rete per il client Bridge.
    - Soluzione alternativa: per garantire che le origini dati Excel incorporate possano essere aggiornate correttamente con Tableau Bridge, è necessario pubblicare la cartella di lavoro direttamente da Tableau Desktop. In alternativa, è consigliabile pubblicare l’origine dati separatamente in Tableau Cloud e quindi connettere la cartella di lavoro all’origine dati pubblicata.

### Origine dati incorporata con connessione live

1. Configura i mapping del pool per l’origine dati. Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).
2. Da Tableau Desktop imposta la connessione all’origine dati su Live.
3. Dal foglio di lavoro fai clic su Server > Pubblica cartella di lavoro.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_wb.png)

5. Per visualizzare le origini dati incorporate nella cartella di lavoro, fai clic su Origini dati.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_ds.png)

7. Fai clic su Pubblica.

Dopo la pubblicazione della cartella di lavoro, viene eseguito il rendering della cartella di lavoro con le origini dati incluse nella cartella di lavoro.

### Origine dati incorporata con connessione di estrazione

1. Configura i mapping del pool per l’origine dati. Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).
2. Da Tableau Desktop imposta la connessione all’origine dati su Estrazione.
3. Fai clic sul foglio di lavoro e nel modulo Salva estrazione con nome, specifica un nome per l’origine dati di estrazione.
4. Dal foglio di lavoro fai clic su Server > Pubblica cartella di lavoro.

![](/tableau/current/it-it/online/it-it/Img/bridge_EDS_extract2.png)

6. (Facoltativo) Nel menu Gestisci origini dati scegli di consentire l’accesso all’aggiornamento.

![](/tableau/current/it-it/online/it-it/Img/bridge_EDS_extract_access.png)

8. Fai clic su Pubblica.

Dopo la pubblicazione della cartella di lavoro, viene eseguito il rendering della cartella di lavoro con le origini dati incluse nella cartella di lavoro.

### Modifica dell’origine dati

Facoltativamente, dopo aver pubblicato la cartella di lavoro, puoi modificare il tipo di connessione da Live a Estrazione dalla scheda Origini dati o dalla cartella di lavoro. Puoi anche modificare il tipo di connessione da Estrazione a Live dalla cartella di lavoro.

Per modificare il tipo di connessione da Live a Estrazione dalla scheda Origini dati:

1. Accedi alla scheda Origini dati.
2. Dal menu Azioni seleziona Estrazione.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_extract.png)

Per modificare il tipo di connessione da Live a Estrazione dalla cartella di lavoro:

1. Vai alla scheda Vista.
2. Fai clic su Modifica cartella di lavoro.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_edit_workbook.png)

4. Fai clic sulla scheda Origine dati nell’angolo inferiore sinistro, quindi fai clic su Estrazione nell’angolo superiore destro.
5. Fai clic su Crea estrazione.

Quando l’origine dati di una cartella di lavoro viene modificata in Estrazione, viene creato automaticamente un processo.

Per cambiare il tipo di connessione da Estrazione a Live, modifica la connessione dalla cartella di lavoro. Non modificare l’origine dati da Estrazione a Live dalla scheda Origine dati.

1. Vai alla scheda Vista.
2. Fai clic su Modifica cartella di lavoro.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_edit_workbook.png)

4. Fai clic sulla scheda Origine dati nell’angolo inferiore sinistro, quindi fai clic su Live nell’angolo superiore destro.
5. Fai clic su Pubblica e aggiorna la pagina della cartella di lavoro.

### Visualizzazione dei processi di aggiornamento

È possibile visualizzare diversi tipi di attività nella pagina Processi.

Per le origini dati incorporate che utilizzano Bridge, il tipo di attività è Aggiornamento/creazione dell’estrazione. Per le origini dati pubblicate che utilizzano il client Bridge, il tipo di attività è Aggiornamento di Bridge.

![](/tableau/current/it-it/online/it-it/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Nota**: quando si modifica il tipo di connessione della cartella di lavoro pubblicata da Live a Estrazione, viene creato un processo pianificato. Tuttavia, il tipo di attività non indica che è stato utilizzato il client Bridge per l’origine dati per l’aggiornamento del processo pianificato o durante l’esecuzione di Aggiorna ora. Il tipo di attività è elencato come Aggiornamento/creazione dell’estrazione.

### Aggiornamento di un’estrazione

È possibile aggiornare le estrazioni di dati ospitati con la maggior parte dei provider di dati cloud direttamente in Tableau Cloud.

1. Accedi al sito Tableau Cloud su cui è stata pubblicata l’origine dati.
2. Nella pagina Origini dati, seleziona l’icona Altre azioni (…) accanto all’origine dati che desideri aggiornare, quindi seleziona Aggiorna estrazione o Aggiorna estrazioni dal menu.

![](/tableau/current/it-it/online/it-it/Img/bridge_edsextract_refresh.png)

4. Selezionando Aggiorna estrazione, l’aggiornamento viene pianificato, ma non è eseguito immediatamente. Per eseguire l’aggiornamento, passa alla scheda Aggiornamenti delle estrazioni, seleziona l’icona Altre azioni (…) accanto all’origine dati, quindi fai clic su Esegui ora.

## Altri articoli in questa sezione