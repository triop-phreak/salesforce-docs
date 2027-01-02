---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f321d10f2adc7a0754417e4e2d155c754b77af3af752c8ea6775008bd0d045b8
title: Passare espressioni con le estensioni di analisi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c35c2371c21f9d0ff3439c1f83858ecacf8b0f15b84c69f4fb19772646b0dc5
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Passare espressioni con le estensioni di analisi

A partire dalla versione 2021.2, puoi creare più connessioni a estensioni di analisi per qualsiasi sito.Le versioni precedenti alla 2021.2 sono limitate a una singola estensione di analisi per qualsiasi sito.

Dopo aver creato una connessione a un’estensione di analisi, puoi comunicare con il servizio esterno tramite i campi calcolati.Ogni campo calcolato utilizza le [Funzioni SCRIPT per le espressioni](#SCRIPT), operando come un calcolo tabella.

**Importante:** a partire dalla versione 2026.3.0, le nuove connessioni Rserve utilizzano per impostazione predefinita HTTP anziché TCP.Puoi comunque configurare connessioni Rserve su TCP e, sebbene al momento non sia prevista alcuna data di deprecazione per le connessioni TCP, queste _verranno_ prima o poi deprecate.

Una volta deprecate, tutte le connessioni a Rserve richiederanno HTTP.Ti consigliamo di eseguire la migrazione delle connessioni Rserve su TCP esistenti a HTTP prima della deprecazione.Se esegui questa operazione ora, non dovrai apportare ulteriori modifiche una volta che Rserve su TCP sarà completamente deprecato.Per informazioni dettagliate su come eseguire il passaggio di una connessione Rserve esistente da TCP a HTTP, consulta Eseguire la migrazione delle connessioni Rserve da TCP a HTTP nella documentazione di [Tableau Cloud](https://help.tableau.com/current/online/it-it/rserve_tcp_to_http.htm) o Tableau Server ([Windows](https://help.tableau.com/current/server/it-it/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/rserve_tcp_to_http.htm)).

## Configurare un’estensione di analisi

Tableau supporta le connessioni alle estensioni di analisi tramite un insieme di funzioni SCRIPT.Prima di poter passare qualsiasi funzione SCRIPT all’estensione di analisi, è necessario configurare la connessione al servizio.

1. In Tableau Desktop fai clic sul menu Guida, quindi seleziona Impostazioni e prestazioni > Gestisci connessione estensione di analisi.Seleziona l’estensione di analisi a cui eseguire la connessione.Le connessioni MATLAB sono gestite dall’API delle estensioni di analisi.
    
    ![Una finestra di dialogo dei possibili tipi di connessione, tra cui tabpy, Einstein Discovery, Rserve e API estensioni di analisi](/tableau/current/it-it/pro/desktop/it-it/Img/external_analytics_01.png)
2. Seleziona e configura il servizio di analisi.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Se utilizzi <span class="uicontrol">Einstein Discovery</span>, seleziona Abilita.Verrà aperto il browser predefinito, consentendoti di autorizzare la connessione a Salesforce.Dopo la connessione, passa alla sezione <a href="#Einstein" class="xref">Einstein Discovery</a> di questo argomento della Guida per continuare.</td><td>Per tutti gli altri servizi (Tabpy, Matlab e Rserve), verrà visualizzata una delle seguenti finestre di dialogo.Tieni presente che a partire dalla versione 2026.3.0 le connessioni Rserve utilizzano HTTP per impostazione predefinita, ma ti offrono l’opzione di utilizzare il protocollo TCP precedente.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/external_analytics_05.png" alt="Finestra di dialogo con un messaggio per la connessione a Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/external_analytics_04.png" alt="Modulo Gestisci connessioni estensioni di analisi."></td></tr></tbody></table>
3. Immetti o seleziona un nome server utilizzando un dominio o un indirizzo IP.
    
    Se il server utilizza la crittografia SSL, seleziona l’opzione Richiedi SSL.Tableau leggerà i certificati installati nell’archivio chiavi del sistema operativo per stabilire la connessione sicura.
    
    Nota: Tableau supporta solo certificati con codifica PEM durante la connessione a TabPy o Rserve.
4. Specifica una porta.
    - La porta 6311 è la porta predefinita per i server Rserve senza crittografia.
    - La porta 4912 è la porta predefinita per i server Rserve con crittografia SSL.
    - La porta 9004 è la porta predefinita per TabPy.
5. Fai clic su Verifica connessione.
6. Fai clic su Salva.

Se non è possibile stabilire una connessione, viene visualizzato un messaggio di errore.Fai clic su Mostra dettagli nel messaggio per visualizzare le informazioni diagnostiche restituite dal server.

### Configurare le estensioni di analisi in Web authoring

Quando utilizzi il Web authoring di Tableau Cloud, seleziona Analisi \> Estensione di analisi > Gestisci connessione....

Seleziona il tipo di connessione che desideri stabilire, quindi compila le informazioni di connessione richieste.

![finestra di dialogo di connessione per tabpy](/tableau/current/it-it/pro/desktop/it-it/Img/analytics-extensions-edit-connection.png)

- Per Tableau Server, consulta "Configurare la connessione con le estensioni di analisi" ([Windows](https://help.tableau.com/current/server/it-it/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/config_r_tabpy.htm)).

### Usare le estensioni di analisi nel Web authoring

Per utilizzare un'estensione di analisi, seleziona Analisi \> Estensione di analisi > Esplora funzioni personalizzate..., quindi scegli l'estensione di analisi che desideri utilizzare per la cartella di lavoro.È possibile utilizzare una sola estensione di analisi per ogni cartella di lavoro.

![Finestra di dialogo Connessioni estensioni di analisi che mostra la scelta della connessione tabpy](/tableau/current/it-it/pro/desktop/it-it/Img/analytics-extensions-choose-connection.png)

## Funzioni SCRIPT per le espressioni

È disponibile una serie di quattro funzioni SCRIPT che consentono di passare espressioni alle estensioni di analisi e ottenere un risultato.Le funzioni sono:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Per maggiori informazioni e esempi, consulta [Funzioni SCRIPT\_](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_tablecalculation.htm#SCRIPTfunc).

Poiché la connessione a un’estensione di analisi implica un sovraccarico della rete, spesso la soluzione più efficiente è passare tutti i dati contemporaneamente anziché come singoli valori quando possibile.Se ad esempio hai impostato l’indirizzamento alla Cella (ad esempio, facendo clic sul campo nella vista e scegliendo Calcola lungo > Cella), Tableau eseguirà una chiamata separata per riga (creata da ogni indicatore nella visualizzazione) all’estensione di analisi.A seconda delle dimensioni dei dati, questo può comportare un numero molto elevato di singole chiamate.

**Nota**: le chiamate prevedono la restituzione di una singola colonna con lo stesso numero di righe inviate alla funzione.

Il modo più semplice per garantire che vengano effettuate chiamate efficienti all’estensione di analisi è accedere a Modifica calcolo tabella e selezionare Dimensioni specifiche, quindi selezionare la casella accanto a ciascuna dimensione per inserire tale dimensione nell’indirizzamento.In tal modo, verrà generata una singola chiamata dell’estensione di analisi per l’intera visualizzazione.Qualsiasi dimensione lasciata deselezionata verrà partizionata, generando una chiamata separata per ogni membro nella visualizzazione.Se sono presenti molti indicatori nella visualizzazione, può essere vantaggioso selezionare Sospendi l’aggiornamento automatico durante la selezione delle dimensioni per evitare esecuzioni frequenti del calcolo prima che venga elaborato correttamente.

![](/tableau/current/it-it/pro/desktop/it-it/Img/r_extentions_IMG.png)

## Eseguire direttamente query sui modelli di analisi esterni

Una serie di quattro funzioni può eseguire direttamente query su un modello distribuito nell’estensione di analisi.Questo consente di evitare di scrivere lunghi calcoli in una funzione di script.Collettivamente, sono denominate funzioni `MODEL_EXTENSION` e, proprio come per le funzioni Script menzionate in precedenza, esistono quattro iterazioni:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

Le quattro funzioni differiscono solo per i valori che restituiscono.Una funzione `MODEL_EXTENSION_BOOL` restituisce ad esempio un valore booleano.Per utilizzare le funzioni MODEL\_EXTENSION, è necessario disporre di un modello distribuito nel servizio di analisi esterno e il servizio di analisi esterno deve consentire query dirette di tale modello.

Nota: attualmente solo i modelli TabPy supportano le funzioni MODEL\_EXTENSION.

### Parti della funzione MODEL\_EXTENSION

![](/tableau/current/it-it/pro/desktop/it-it/Img/r_extentions_IMG_4.png)

**A.**Il modello che stai richiamando.Il nome del modello deve corrispondere al modello distribuito.  
**B.**Gli input del modello.Contatta l’amministratore per sapere quali input sono previsti dal modello che stai utilizzando.  
**C.**I valori passati da Tableau al modello.

Per maggiori informazioni e esempi, consulta [Funzioni di calcolo tabella](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_tablecalculation.htm).

Poiché queste funzioni SCRIPT sono calcoli tabella, vengono applicati i concetti di indirizzamento e partizionamento.Per una spiegazione di questi concetti, consulta [Nozioni fondamentali: indirizzamento e partizionamento](https://help.tableau.com/current/pro/desktop/it-it/calculations_tablecalculations.htm#Basics).Tableau esegue una chiamata a un’estensione di analisi per ogni partizione.Ciò significa che per ogni dimensione in cui viene partizionato il calcolo, verrà effettuata una chiamata per ogni membro della dimensione presente nella visualizzazione.Per questo motivo, è consigliabile inserire le dimensioni nell’indirizzamento, a meno che non sia necessario il partizionamento.

## TabPy

Python è un linguaggio di programmazione di alto livello ampiamente utilizzato per la programmazione generica.Inviando i comandi Python a un’estensione di analisi, è possibile eseguire operazioni come l’intercettazione di varianze dei clienti o l’esecuzione di analisi del sentimento.

Tableau Python Server (TabPy) fa parte dell’intervallo in espansione delle opzioni di estendibilità di Tableau.Per installare TabPy, visita la [pagina GitHub](https://github.com/tableau/TabPy).Per saperne di più sulle possibilità di Python in Tableau, consulta [Creazione di analisi avanzata con TabPy](https://www.tableau.com/it-it/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916).

### Funzionalità Esplora funzioni personalizzate per i modelli distribuiti

I modelli distribuiti possono contenere informazioni sullo schema che includono una descrizione, il tipo di argomenti accettati, l’output e documentazione simile.Esplora funzioni personalizzate può leggere tale schema e fornire documentazione precisa a chiunque utilizzi il modello.

Ad esempio, un modello distribuito `translateToEnglish` potrebbe apparire così:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

La funzionalità Esplora funzioni personalizzate visualizza tali informazioni e mostra all'utente esattamente a cosa serve il modello e cosa deve essere aggiornato per importare i dati.

![Funzionalità Esplora funzioni personalizzate che mostra la descrizione, gli input, gli output e la sintassi di un modello distribuito](/tableau/current/it-it/pro/desktop/it-it/Img/custom_function_explorer.png)

#### Utilizzare la funzionalità Esplora funzioni personalizzate

Potrebbe essere necessario eseguire alcuni o tutti questi passaggi indicati, a seconda della configurazione corrente:

1. Distribuisci un server TabPy.Consulta la [documentazione di TabPy su GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) per maggiori dettagli.
    - **Nota**: Esplora funzioni personalizzate richiede TabPy versione 2.12.2 o successiva.Per aggiornare la versione di TabPy, fai riferimento alla [documentazione GitHub](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Avvia un server TabPy con un modello distribuito.
3. In Tableau, attiva la connessione all'estensione di analisi.
    - Nel menu Tableau Desktop: Guida menu > Impostazioni e prestazioni > Gestisci connessione estensione di analisi…
    - Sul Web: menu Analisi > Estensioni di analisi > Esplora funzioni personalizzate
4. Specifica un valore in **Nome host** e in **Porta**.

Una volta aperta una cartella di lavoro con una connessione dati e le estensioni di analisi connesse a un'istanza di TabPy in esecuzione, puoi utilizzare la funzionalità Esplora funzioni personalizzate:

1. In un foglio di lavoro con l'origine dati già connessa, vai al menu Analisi > Esplora funzioni personalizzate delle estensioni di analisi (sul Web, Analisi > Estensioni di analisi > Esplora funzioni personalizzate...).
2. Seleziona l'elemento desiderato e fai clic sul pulsante Copia negli Appunti.

- Nell'elenco vengono visualizzati solo i modelli con il parametro `is_public=True`.Questo parametro è False per impostazione predefinita.Modelli dove `is_public=False` è ancora disponibile per l'uso come calcoli dell'estensione del modello, ma non viene visualizzato nella funzionalità Esplora funzioni personalizzate.
- Se la funzionalità Esplora funzioni personalizzate appare vuota o non presenta un modello distribuito che si desidera utilizzare, verifica se `is_public` è impostato su True per il modello distribuito.Consulta la [documentazione di TabPy su GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) per maggiori dettagli.
- Se un modello distribuito non ha uno schema, la funzionalità Esplora funzioni personalizzate è meno utile ma dispone comunque dell'opzione **Copia negli Appunti**.

4. Crea un nuovo calcolo e, per la funzione, incolla la sintassi copiata negli Appunti.
5. Sostituisci qualsiasi segnaposto **InputField** con il campo nell'origine dati che desideri utilizzare nel modello.
    - Tieni presente che, come per tutti i calcoli di tabella, sarà necessario aggregare l'input.Per le stringhe, MIN, MAX e ATTR sono possibili aggregazioni.

Einstein Discovery

Einstein Discovery è un potente strumento di analisi di Salesforce che utilizza l’apprendimento automatico per fornire informazioni e previsioni.Einstein Discovery richiede la licenza per Einstein Analytics Plus, Tableau CRM Plus o Einstein Predictions, disponibile a un costo aggiuntivo.Per informazioni correlate, consulta [Requisiti per l’accesso](https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_predictions.htm#Requirem).

Per maggiori informazioni su Einstein Discovery, consulta [Getting Started with Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) e [Explain, Predict, and Take Action with Einstein Discovery](https://help.tableau.com/current/pro/desktop/it-it/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) nella Guida di Salesforce.Puoi anche espandere le tue conoscenze con il percorso [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Nota**: Einstein Discovery in Tableau è basato su [salesforce.com](https://www.salesforce.com/).Consulta il tuo contratto con [salesforce.com](https://www.salesforce.com/) per i termini applicabili.

### Integrare i modelli di Einstein Discovery in Tableau

Con Tableau connesso all’estensione di analisi Einstein Discovery, puoi incorporare le previsioni direttamente nei campi calcolati e nelle estensioni delle tabelle di Tableau.In Salesforce utilizza Model Manager per generare automaticamente uno script di calcolo tabella di Tableau e quindi incollalo in un campo calcolato da utilizzare in una cartella di lavoro di Tableau.Lo script di calcolo tabella accede ai modelli predittivi distribuiti in Salesforce chiamando l’ID della previsione e passando i dati necessari per il modello.

**Nota**: puoi facoltativamente includere parametri aggiuntivi nello script che è stato generato da Model Manager per l’utilizzo con i calcoli tabella o le estensioni delle tabelle di Tableau.Per ulteriori informazioni, consulta [Aggiungere parametri facoltativi allo script generato da Model Manager](#OptionalParams).

#### Incorporare una previsione in un calcolo

1. Apri l’account Salesforce per Einstein Discovery e passa a Model Manager.Seleziona un modello da integrare in Tableau.Nella scheda del modello seleziona Modifica impostazioni > Crea calcolo tabella Tableau.
    
    ![Impostazioni di previsione per un modello denominato “Massimizza la consegna puntuale” con un menu di scelta rapida espanso per visualizzare l’opzione Crea calcolo tabella Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_calcscript_modelmgr.png)
    
    Model Manager genera uno script contenente l’ID della definizione di previsione che desideri utilizzare, i campi (variabili) utilizzati nel modello e i campi di origine corrispondenti in Tableau.
    
    ![Finestra di calcolo tabella Tableau con un frammento di codice.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_calcscript.png)
2. Fai clic su Copia negli Appunti.
3. In una cartella di lavoro di Tableau seleziona Analisi > Crea campo calcolato, quindi incolla lo script generato nell’editor di calcolo.
    
    Sostituisci i nomi dei campi all’interno di ogni funzione ATTR o SUM con il nome del campo corrispondente nei dati di Tableau, quindi salva il campo calcolato.
    
    ![Frammento di codice che visualizza uno script che definisce un modello predittivo per una consegna puntuale.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_calcfieldscript.png)
    
    Il calcolo può essere utilizzato proprio come qualsiasi altro calcolo di Tableau.Per maggiori informazioni, consulta le [Funzioni SCRIPT per le espressioni](#SCRIPT) riportate di seguito.
    
    Quando lo script viene eseguito, invia una richiesta di previsione (con i dati di input) alla definizione di previsione in Salesforce.Einstein Discovery restituisce i risultati a Tableau, dove vengono visualizzati nel foglio di lavoro o nella dashboard.

#### Incorporare una previsione in un’estensione delle tabelle di Tableau

Lo script generato da Model Manager può essere utilizzato anche per creare un’estensione delle tabelle di Tableau.Per utilizzare uno script generato da Model Manager per un’estensione delle tabelle, rimuovi la parte SCRIPT\_REAL dello script e includi solo il corpo della richiesta contenuto tra le parentesi graffe.

#### Aggiungere parametri facoltativi allo script generato da Model Manager

È possibile includere facoltativamente parametri aggiuntivi nello script che è stato generato da Model Manager.Questi parametri sono completamente opzionali; lo script funzionerà con o senza di loro.Questi parametri facoltativi possono essere utilizzati con un campo calcolato o con un’estensione delle tabelle.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Parametri facoltativi</th><th><p>Sintassi</p></th><th>Descrizione</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Specifica il numero di predittori principali da restituire nella risposta.</p><p>Impostato su un numero intero.</p><p>Può essere utilizzato solo con i modelli di regressione e classificazione binaria.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Specifica il numero massimo di miglioramenti da restituire nella risposta.</p><p>Impostato su un numero intero.</p><p>Può essere utilizzato solo con i modelli di regressione e classificazione binaria.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Scegli se mostrare le probabilità per un modello di classificazione multiclasse.</p><p>Impostato su vero o falso.</p><p>Può essere utilizzato solo con i modelli di classificazione multiclasse.</p></td></tr></tbody></table>

Il seguente script di esempio mostra come utilizzare questi parametri facoltativi in uno script per un campo calcolato.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Esempio di funzione SCRIPT\_REAL con script per il modello di previsione Einstein Discovery aggiunto a un calcolo di Tableau come estensione di analisi, che mostra l’uso di parametri facoltativi](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_optionalparams.png)

Il prossimo esempio mostra l’uso di questo script con un’estensione di tabella.Per un’estensione di tabella, includi solo lo script tra parentesi graffe.Non includere la funzione SCRIPT\_REAL e gli attributi al di fuori delle parentesi graffe.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Esempio di script per il modello di previsione di Einstein Discovery aggiunto a un’estensione delle tabelle di Tableau che mostra l’uso di parametri facoltativi](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R è un linguaggio di programmazione software open source e un ambiente software per l’elaborazione statistica e grafica.

**Importante:** a partire dalla versione 2026.3.0, le nuove connessioni Rserve utilizzano per impostazione predefinita HTTP anziché TCP.Puoi comunque configurare connessioni Rserve su TCP e, sebbene al momento non sia prevista alcuna data di deprecazione per le connessioni TCP, queste _verranno_ prima o poi deprecate.

Una volta deprecate, tutte le connessioni a Rserve richiederanno HTTP.Ti consigliamo di eseguire la migrazione delle connessioni Rserve su TCP esistenti a HTTP prima della deprecazione.Se esegui questa operazione ora, non dovrai apportare ulteriori modifiche una volta che Rserve su TCP sarà completamente deprecato.Per informazioni dettagliate su come eseguire il passaggio di una connessione Rserve esistente da TCP a HTTP, consulta Eseguire la migrazione delle connessioni Rserve da TCP a HTTP nella documentazione di [Tableau Cloud](https://help.tableau.com/current/online/it-it/rserve_tcp_to_http.htm) o Tableau Server ([Windows](https://help.tableau.com/current/server/it-it/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/rserve_tcp_to_http.htm)).

### Implementazione di connessioni a Rserve

Tableau Desktop può connettersi a R tramite testo semplice o traffico crittografato SSL.Per informazioni sul tipo da utilizzare, rivolgersi all’amministratore di sistema.

### Catena di certificati intermedi per l’estensione di analisi Rserve

**Nota:** gli utenti non devono utilizzare Tableau Server per connettere Tableau Desktop a Rserve.

È necessario installare una catena di certificati completa sui computer Tableau Desktop (Windows e Mac) che si connettono a una connessione esterna Rserve tramite Tableau Server. Questo requisito è dovuto al modo in cui Rserve gestisce l’handshake sulle connessioni sicure.

L’importazione di un certificato radice in Tableau Desktop non è sufficiente: è necessario importare l’intera catena di certificati nel computer client.

## MATLAB

MATLAB è un linguaggio di alto livello che si connette tramite l’API delle estensioni di analisi e consente di eseguire attività intense a livello di calcolo a una velocità superiore rispetto ai tradizionali linguaggi di programmazione come C, C++ e Fortran.Puoi utilizzare MATLAB in un’ampia gamma di applicazioni, tra cui l’elaborazione di segnali e immagini, comunicazioni, progettazione del controllo, test e misura, modellazione finanziaria e analisi e biologia computazionale.Per informazioni su come configurare il server MATLAB per l’utilizzo con Tableau, contatta il [supporto di MATLAB](mailto:EISupport_Tableau@mathworks.com).

Per saperne di più sulle possibilità di MATLAB in Tableau, consulta [Utilizzare i tuoi modelli e algoritmi MATLAB all’interno di Tableau](https://www.tableau.com/it-it/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016).

## Condividere una cartella di lavoro che richiede una connessione a un’estensione di analisi

Potrebbe essere necessario inviare una cartella di lavoro contenente funzionalità di estensioni di analisi ad altri utenti che potrebbero utilizzare copie diverse di Tableau Desktop in altri computer.In alternativa, gli utenti possono scaricare una cartella di lavoro da Tableau Server che contiene funzionalità dell’estensione di analisi.Se condividi la cartella di lavoro con un altro utente, questo deve configurare le connessioni all’estensione di analisi nel proprio computer.

## Pubblicare una cartella di lavoro che richiede una connessione a un’estensione di analisi

- Per Tableau Server, consulta "Configurare la connessione con le estensioni di analisi" ([Windows](https://help.tableau.com/current/server/it-it/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/config_r_tabpy.htm)).

Dopo aver eseguito correttamente la pubblicazione, devi selezionare quale delle estensioni di analisi configurate associare alla cartella di lavoro.

![Messaggio di avviso visualizzato quando non è stato scelto alcun connettore per la cartella di lavoro.](/tableau/current/it-it/pro/desktop/it-it/Img/R_extentions_IMG_2_500x430.png)

## Altri articoli in questa sezione