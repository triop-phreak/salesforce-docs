---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 077a8e660915264316dddcfbb4b9a5b72727fedbdfc02c70be3c93a15c083893
title: Aggiornare le informazioni sulla connessione di Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e39540f118c33f0eb5f80ed89e6a9e2737d70d285581774b0e870e394da2df85
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Aggiornare le informazioni sulla connessione di Bridge

In questo argomento viene descritto come il proprietario di un’origine dati può aggiornare le informazioni di connessione per un’origine dati che si connette a dati in una rete privata.

**Nota:** per maggiori dettagli sulle informazioni di connessione per le connessioni virtuali, consulta [Creare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm).

## Incorporare o aggiornare le credenziali del database

Affinché le query live e gli aggiornamenti pianificati vengano eseguiti come previsto, le origini dati che richiedono l’autenticazione utente devono disporre delle credenziali del database incorporate nell’origine dati.

Puoi incorporare le credenziali del database per l’origine dati in uno dei due modi seguenti: 1) al momento della pubblicazione da Tableau Desktop o 2) dopo la pubblicazione dalla scheda Connessione dell’origine dati in Tableau Cloud. La procedura seguente descrive come incorporare le credenziali del database in Tableau Cloud. Per maggiori informazioni sull’incorporamento delle credenziali del database in Tableau Desktop, consulta [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm).

1. Accedi a Tableau Cloud e passa all’origine dati.
2. Nella pagina Origine dati, fai clic sulla scheda Connessioni.
3. Seleziona la casella di controllo accanto alla connessione, fai clic sul menu Azioni e seleziona Modifica connessione.
4. Nella finestra di dialogo Modifica connessione immetti le credenziali database necessarie per l’accesso ai dati, quindi fai clic su Salva.

### Incorporare o aggiornare le credenziali del database per pianificazioni legacy di Bridge

Se utilizzi le pianificazioni **legacy di Bridge** per aggiornare le origini dati, devi incorporare le credenziali del database nelle informazioni di connessione nel client Bridge. Questa attività deve essere eseguita anche se le credenziali del database sono state incorporate al momento della pubblicazione in Tableau Desktop.

1. Apri l’area di notifica della barra delle applicazioni di Windows e fai clic sull’icona Bridge per aprire il client.
2. Seleziona l’origine dati, quindi fai clic sull’icona **Modifica** (![](/tableau/current/it-it/online/it-it/Img/to_sync_edit_icon.png)) visualizzata.
3. Nella finestra di dialogo immetti le credenziali del database necessarie per l’accesso ai dati, quindi fai clic su **Salva**.

## Modificare il percorso del file per un’origine dati

In alcuni casi, potrebbe essere necessario aggiornare il percorso del file a cui fa riferimento il client nelle seguenti circostanze:

- **Il percorso del file di origine è cambiato**
- **L’origine dati è stata pubblicata da un’unità mappata:** se un client utilizzato per eseguire l’aggiornamento è in modalità Servizio e l’origine dati è stata pubblicata da un’unità mappata, è necessario aggiornare il percorso del file a cui il client fa riferimento in modo da utilizzare il percorso UNC completo. Anche l’account di servizio Windows in cui è in esecuzione il client deve avere accesso al percorso UNC del file. È consigliabile che anche i client in esecuzione in modalità Applicazione facciano riferimento al percorso UNC per le origini dati basate su file.

Se utilizzi pianificazioni di aggiornamento di Bridge, puoi modificare il percorso del file dell’origine dati in modo che utilizzi il percorso UNC (Universal Naming Convention) completo eseguendo le seguenti operazioni:

1. Scarica l’origine dati da Tableau Cloud.
2. Avvia Tableau Desktop.
3. Apri la cartella di lavoro o l’origine dati pubblicata.
4. Passa alla scheda Origine dati.
5. Fai clic con il pulsante destro del mouse sul nome dell’origine dati, quindi seleziona Modifica connessione.
6. Nella finestra dello strumento di navigazione file e nel campo del percorso file digita il percorso UNC del file. Ad esempio: \\\\nome\_server\\originedati.xls.
7. Seleziona Server > Pubblica origine dati e pubblica l’origine dati.

Per verificare che il percorso UNC sia riconosciuto per l’origine dati in Tableau Desktop, fai clic con il pulsante destro del mouse sull’origine dati e seleziona Proprietà.

### Modificare il percorso del file per Bridge (legacy)

Se viene utilizzata la pianificazione **Bridge legacy** per l’aggiornamento, con l’origine dati viene salvato il percorso del file.

Puoi utilizzare la procedura seguente per modificare il percorso del file per l’origine dati.

1. Apri l’area di notifica della barra delle applicazioni di Windows e fai clic sull’icona Bridge per aprire il client.
2. Seleziona l’origine dati, quindi fai clic sull’icona **Modifica** (![](/tableau/current/it-it/online/it-it/Img/to_sync_edit_icon.png)) visualizzata.
    
    ![Dati della libreria con le icone Modifica e Calendario.](/tableau/current/it-it/online/it-it/Img/bridge_client_editpath.png)
3. Nella finestra di dialogo immetti le informazioni sul percorso e quindi fai clic su Salva.
    
    ![Finestra di dialogo contenente un campo di immissione del percorso del file e le opzioni per salvare o annullare.](/tableau/current/it-it/online/it-it/Img/bridge_client_filepath.png)

## Utilizzare file .tdc per connessioni JDBC o ODBC generiche

È possibile utilizzare la procedura descritta di seguito per garantire che Bridge utilizzi anche le personalizzazioni per le connessioni JDBC o ODBC generiche abilitate tramite un file TDC (Tableau Datasource Customization).

Fase 1. Personalizzare la connessione JDBC o ODBC generica

Se non hai già familiarità con il tipo di personalizzazioni che puoi apportare alle connessioni JDBC e ODBC e con la creazione di un file TDC, consulta [Personalizzare e ottimizzare una connessione](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm) nella Guida di Tableau.

Fase 2. Salvare il file TDC in Repository personale di Tableau Bridge

Per consentire a Bridge di utilizzare le personalizzazioni specificate per le connessioni ODBC o JDBC generiche, è necessario salvare il file TDC nella posizione specificata dalla procedura seguente. Per aggiornare connessioni JDBC o ODBC tramite i pool Bridge, questa operazione deve essere eseguita per tutti i client nel pool.

1. Sul computer in cui è installato il client, accedi alla cartella Datasources in Repository personale di Tableau Bridge.
    
    Il percorso predefinito della cartella è
    
    - Windows: `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux: `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. Inserisci il file TDC (.tdc) nella cartella Datasources.
3. Chiudi e riavvia il client per rendere effettive le modifiche. La modalità di riavvio del client varia a seconda che utilizzi la modalità Applicazione o Servizio.
    
    - Per la modalità Applicazione: dal menu del client seleziona Esci.
    - Per la modalità Servizio: dal menu a discesa Modalità seleziona Applicazione, quindi dal menu del client seleziona Esci.
4. Ripeti le fasi 1-3 per tutti i client nel pool.

**Note:**

- Per ulteriori informazioni sulla creazione e la personalizzazione di un file TDC, consulta l’argomento della guida di Tableau Desktop [Personalizzare e ottimizzare una connessione.](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm)
- Dopo aver salvato il file TDC nella posizione richiesta, le personalizzazioni vengono applicate a tutte le connessioni JDBC o ODBC generiche agli stessi dati sottostanti.
- Per convalidare l’utilizzo del file TDC, puoi verificare che nei file log del client (ad esempio, C:\\Users\\rbianchi\\Documents\\Repository personale di Tableau Bridge\\Logs) sia presente una delle seguenti voci:
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` oppure `Applying customization for genericodbc`

## Cambiare il tipo di connessione

Un’origine dati può usare uno dei due tipi di connessione: live o estrazione. Il tipo di connessione determina la frequenza con cui i contenuti possono essere aggiornati per riflettere le modifiche nei dati sottostanti. A seconda dei dati a cui si esegue la connessione, alcune origini dati possono avere connessioni live o di estrazione, mentre altre origini dati possono avere solo connessioni di estrazione. Per maggiori informazioni, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

Per cambiare il tipo di connessione di un’origine dati incorporata di una cartella di lavoro, consulta [Modifica dell’origine dati](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source).

## Ripristinare le connessioni

In alcuni casi, un imprevisto può interrompere il normale funzionamento di una o più connessioni. Quando questo accade, viene visualizzato un avviso nel client, di solito contenente informazioni relative alla causa del problema. Tuttavia, se l’avviso non è in grado di fornire informazioni sulla risoluzione dei problemi e il client è in esecuzione in modalità Servizio, puoi utilizzare l’opzione Ripristina per tentare di reimpostare le connessioni.

1. Apri l’area di notifica della barra delle applicazioni di Windows e fai clic con il pulsante destro del mouse sull’icona di Bridge.
2. Dal menu a discesa seleziona Ripristina. Questa opzione esegue l’arresto e il riavvio del servizio, il che può essere sufficiente per risolvere il problema.