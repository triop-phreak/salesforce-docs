---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8018248fd068cc56c12f57f0f1bfe23c28b1ac84605b8a894f96859acdc21ab2
title: Analizzare i dati con la cartella di lavoro delle prestazioni campione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/perf_analyze_sample_workbook.md
canonical_url: https://help.tableau.com/current/server/it-it/perf_analyze_sample_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bb7a1f41133a7fb08a6edaf4f10085cc3762695facd0940bed8d8a9ce1de375
description: Analyze server data using the sample performance workbook for Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Analizzare i dati con la cartella di lavoro delle prestazioni campione

**Importante:** prima di leggere questo argomento, devi completare i passaggi descritti in [Raccogliere i dati con Windows Performance Monitor](https://help.tableau.com/current/server/it-it/perf_collect_perfmon.htm) e [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm).

Per iniziare ad analizzare i dati raccolti con Windows Performance Monitor (PerfMon) e con il repository di Tableau Server, puoi scaricare e utilizzare la cartella di lavoro delle prestazioni di esempio fornita da Tableau. La cartella di lavoro di esempio contiene fogli di lavoro per alcuni degli indicatori di prestazioni più importanti, inclusi l’utilizzo della CPU e della memoria per processo, l’attività del disco, la visualizzazione dei tempi di caricamento e altro ancora. Dopo aver scaricato la cartella di lavoro, utilizzala come punto di partenza per l’esplorazione dei dati ed estendila in base alle tue esigenze.

## Scaricare la cartella di lavoro delle prestazioni di esempio

1. Nella cartella di lavoro incorporata in basso, fai clic sul pulsante Scarica nell’angolo inferiore destro della cartella di lavoro.
2. Passa alla directory in cui è stata scaricata la directory di lavoro e fai doppio clic sulla directory per aprirla in Tableau Desktop.

## Modificare le connessioni al repository di Tableau Server

Dopo aver aperto la cartella di lavoro, è necessario modificare le connessioni dati in modo che puntino al repository PostgreSQL per l’installazione di Tableau Server.

Nella cartella di lavoro di esempio sono incluse le seguenti connessioni all’origine dati:

- **Attività in background**: una connessione al repository di Tableau Server che unisce la tabella `_background_tasks` e la tabella `_sites`.
- **Eventi cronologici**: una connessione al repository di Tableau Server che unisce le tabelle `historical_events`, `hist_users` e `historical_event_types`.
- **Utilizzo delle risorse**: una connessione ai dati raccolti da PerfMon.
- **Sessioni e tempi di caricamento**: una connessione al repository di Tableau Server che unisce le tabelle `_users`, `_http_requests`, `_sessions` e `_sites`.

1. Da uno qualsiasi dei fogli della cartella di lavoro, fai clic con il pulsante destro del mouse sull’origine dati **Attività in background** nel riquadro **Dati** e quindi scegli **Modifica origine dati**. Potrebbe essere necessario fare clic con il pulsante destro del mouse su una dashboard e scegliere Scopri tutti i fogli.
    
    ![La finestra di dialogo Connessione PostgreSQL mostra i campi in cui puoi inserire l’indirizzo del server, il nome utente e la password.](/tableau/current/it-it/server/it-it/Img/perf_repo_connection_workbook.png)
2. Sostituisci l’indirizzo server con il nome host o l’indirizzo IP del server.
3. Immetti la password impostata per l’utente `readonly`.
4. Fai clic su **OK**.
5. Ripeti i passaggi precedenti per l’origine dati **Sessioni e tempi di caricamento**.

## Modificare la connessione ai dati PerfMon

1. Fai clic sulla scheda **Origine dati**.
2. Nell’elenco Origine dati seleziona **Utilizzo delle risorse**.
    
    ![Seleziona Utilizzo delle risorse nell’elenco a discesa.](/tableau/current/it-it/server/it-it/Img/perf_ds_resource_usage.png)
3. Nel menu, fai clic su **Dati** > **Utilizzo delle risorse** > **Modifica connessione**.
4. Passa alla directory in cui sono stati archiviati i dati di PerfMon.
5. Seleziona il file e fai clic su **Apri**.

## Sostituire riferimenti ai campi PerfMon

Poiché i dati raccolti da PerfMon includono riferimenti a nomi host specifici, dovrai sostituire anche i riferimenti nella cartella di lavoro con nomi di campi specifici. Ad esempio, quando fai clic sul foglio di lavoro della **CPU** , potresti notare che accanto alla maggior parte dei campi è presente un segno esclamativo rosso. Questo indica che il campo manca nella nuova origine dati.

![Accanto ai riferimenti alle origini dati interrotti viene visualizzato un punto esclamativo rosso.](/tableau/current/it-it/server/it-it/Img/perf_broken_ds_reference.png)

Per eseguire il mapping dei campi dei dati nei campi della cartella di lavoro, effettua la procedura seguente:

1. Passa al foglio di lavoro della **CPU** o a uno qualsiasi dei fogli di lavoro che utilizzano l’origine dati Utilizzo delle risorse.
2. Fai clic con il pulsante destro del mouse su un campo nell’elenco **Misurazioni** che riporta un segno esclamativo rosso.
3. Seleziona **Sostituisci riferimenti**.
4. Fai clic sul campo corrispondente nella finestra di dialogo.
    
    Ad esempio, puoi sostituire i riferimenti a **\\\\SERVER\_PERSONALE\\DiscoLogico(C:)\\Lunghezza corrente coda del disco**.

## Aggiornare i calcoli

La cartella di lavoro di esempio include calcoli che aggregano l’utilizzo del processore per più processi. Per visualizzare i dati per tutti i processi nel server, è necessario modificare i calcoli in modo da includere istanze aggiuntive dei processi server.

Ad esempio, il calcolo VizQL Server CPU % include un riferimento a un processo:

\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\]

Se, tuttavia, il server esegue più di un processo Server VizQL, è necessario aggregare il processo aggiuntivo nel calcolo. È ad esempio possibile immettere quanto segue:

_\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\] + \[\\\\YOUR-SERVER\\Process(vizqlserver#1)\\% Processor Time\]_

## Rimuovere il filtro data dall’estrazione

Per limitare la quantità di dati in bundle nella cartella di lavoro delle prestazioni di esempio (e ridurre le dimensioni del download), la cartella di lavoro include un filtro data nell’estrazione inclusa. Le visualizzazioni grafici della cartella di lavoro risulteranno vuote finché non viene rimosso il filtro data.

1. Fai clic sulla scheda Origine dati.
2. In alto a destra, fai clic su Modifica.
    
    ![Fai clic su Modifica accanto ai pulsanti di opzione Connessione.](/tableau/current/it-it/server/it-it/Img/perf_edit_extract.png)
3. Seleziona il filtro origine dati.
4. Fai clic su Rimuovi.
    
    ![Fai clic sul pulsante Rimuovi.](/tableau/current/it-it/server/it-it/Img/perf_remove_date_filter.png)

## Pubblicare in Tableau Server

In via opzionale, al termine dell’aggiornamento della cartella di lavoro delle prestazioni, è possibile pubblicarla in Tableau Server in modo che le viste della cartella di lavoro risultino accessibili dall’interfaccia di Tableau Server.