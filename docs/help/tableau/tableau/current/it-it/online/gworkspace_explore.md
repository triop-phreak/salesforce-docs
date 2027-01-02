---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e59bc9998f0c198a05d86d26c92c42cb6ebaacf159c64eecb47df2917d4974f
title: Accedere ai contenuti di Tableau in Google Workspace
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/gworkspace_explore.md
canonical_url: https://help.tableau.com/current/online/it-it/gworkspace_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1401afd86529d462564a27375472d76de14c098e3e84d81f8216537df1a2880
description: Access Tableau content in Google Workspace using the Tableau add-on.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Accedere ai contenuti di Tableau in Google Workspace

L’add-on Tableau per Google Workspace fornisce accesso sicuro ai contenuti di Tableau da Documenti Google, Presentazioni Google e Fogli Google. Puoi incorporare viste di Tableau e metriche di Pulse come immagini nei documenti e nelle presentazioni, importare dati live da Tableau Cloud in Fogli Google ed esportare i dati da Fogli Google in Tableau Cloud per l’analisi.

Affinché l’add-on Tableau sia disponibile in Google Workspace, l’amministratore di Google Workspace deve aggiungere tale add-on a un elenco consentiti. Per informazioni sull’installazione dell’add-on Tableau come amministratore, consulta [Configurare l’add-on Tableau per Google Workspace](https://help.tableau.com/current/online/it-it/gworkspace_set_up.htm).

## Requisiti minimi

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Funzionalità</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Versione minima di Tableau Server</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Incorporare immagini di Tableau in Documenti Google e Presentazioni Google</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Supportata</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2023.1 o versioni successive</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilizzare viste personalizzate con Fogli Google</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Supportata</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2024.3 o versioni successive (API REST 3.24)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Importare dati in Fogli Google</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Supportata</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2026.1 o versioni successive. Il pulsante Importa viene visualizzato solo quando viene stabilita una connessione con Tableau Cloud o Tableau Server versione 2026.1 o successiva.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pubblicare in Tableau Cloud da Fogli Google</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Supportata</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Non supportata in Tableau Server.</td></tr></tbody></table>

**Requisiti per la versione di Tableau Server**: l’add-on Tableau richiede Tableau Server 2024.3 o versione successiva per le funzioni primarie.

**Le funzionalità specifiche di Fogli Google presentano dipendenze di versione superiori:**

**Importazione dati**: questa funzionalità utilizza l’API VDS ed è compatibile solo con Tableau Server 2026.1 o versioni successive.

**Pubblica su Tableau Cloud**: questa funzionalità si basa sull’API Esplora in Tableau, disponibile solo in Tableau Cloud e non supportata in Tableau Server.

## Utilizzare l’add-on Tableau in Documenti Google e Presentazioni Google

Utilizza l’add-on Tableau per incorporare viste di Tableau e metriche di Pulse come snapshot delle immagini direttamente in Documenti Google e Presentazioni Google. Puoi individuare le risorse utilizzando un URL diretto o esplorando il tuo sito Tableau. Se i dati sottostanti vengono aggiornati, puoi aggiornare queste immagini alla versione corrente.

### Inserire immagini di Tableau

1. Apri un documento Google o una presentazione Google e fai clic sull’icona di Tableau nel pannello laterale destro.
2. Seleziona il sito Tableau dal menu a discesa.
3. Utilizza una di queste tecniche per trovare i contenuti di Tableau che desideri incorporare:
    
    - URL: inserisci il collegamento diretto a una metrica di Pulse o a una vista di Tableau per generare un’anteprima all’interno dell’add-on.
    - Viste di ricerca: immetti il nome di una vista per eseguire la ricerca nel sito e seleziona il risultato appropriato per un’anteprima.
    - Cerca metriche di Pulse: cerca una metrica di Pulse specifica per visualizzarne in anteprima la linea di tendenza corrente prima di incorporarla.
4. Visualizza l’anteprima dei contenuti, quindi seleziona la scheda della presentazione o del documento in cui desideri inserire l’immagine.
5. Seleziona Inserisci. L’immagine viene aggiunta al documento.  
      
    ![Add-on Tableau in Google Workspace per incorporare immagini di Tableau.](/tableau/current/it-it/online/it-it/Img/gworkspace_embedimages.png)

### Aggiornare immagini di Tableau

Le immagini incorporate da Tableau sono snapshot statici. Puoi aggiornare queste immagini per assicurarti che rappresentino i dati più recenti man mano che l’origine sottostante cambia.

1. Per aggiornare tutte le immagini Tableau nel file, seleziona Tutte.
2. Per aggiornare solo alcune immagini, seleziona Alcune.
3. Seleziona le caselle accanto alle immagini che desideri aggiornare e fai clic su Aggiorna.

L’add-on Tableau registra il risultato di ogni aggiornamento come commento nel file, fornendo un audit trail. Tale audit trail identifica l’utente che ha avviato l’aggiornamento, quando si è verificato e lo stato di ciascuna immagine. Se le tue immagini non vengono aggiornate correttamente, consulta la sezione Risoluzione dei problemi per le soluzioni ai problemi comuni.

### Visualizzare smart chip e collegamenti di anteprima (solo Tableau Cloud)

Quando incolli un URL che rimanda a una vista di Tableau o a una metrica di Pulse in un documento Google o in una presentazione Google, l’URL si espande automaticamente in un’anteprima avanzata che include un’immagine di anteprima e i metadati relativi alla vista o alla metrica.

In Documenti Google, gli URL vengono visualizzati come smart chip, anteprime interattive in linea su cui puoi passare il puntatore per visualizzare maggiori dettagli.

In Presentazioni Google, gli URL vengono visualizzati come collegamenti di anteprima. In Presentazioni Google viene richiesto di sostituire l’URL con un titolo. Si tratta di una sostituzione una tantum: se il titolo della vista o il valore della metrica cambia in un secondo momento, il titolo del collegamento non si aggiorna automaticamente.

## Utilizzare l’add-on Tableau in Fogli Google

L’integrazione per Fogli Google supporta il flusso di dati bidirezionale: consente di estrarre informazioni dalle viste di Tableau o dalle origini dati pubblicate nei fogli di calcolo e consente anche la pubblicazione di dati di Fogli Google in Tableau Cloud.  
  
![Estensione add-on Tableau in Fogli Google per importare ed esportare dati.](/tableau/current/it-it/online/it-it/Img/gworkspace_import.png)

### Importare dati da Tableau

Puoi importare dati da un’origine dati pubblicata di Tableau o da un foglio di lavoro o una vista specifica. L’esperienza varia a seconda di quale scegli: le origini dati pubblicate offrono un generatore di query completo con controlli di aggregazione e selezione dei campi, mentre le importazioni di fogli di lavoro e viste inseriscono i dati così come sono senza filtri aggiuntivi.

1. Apri un foglio Google e fai clic sull’icona di Tableau nel pannello laterale destro.
2. Seleziona il sito Tableau dal menu a discesa.
3. Seleziona un tipo di origine dati.

#### Importare da un foglio di lavoro o da una vista

1. Cerca una vista in base al nome o incolla un URL di Tableau direttamente nel campo URL.
2. Seleziona un risultato per visualizzare un’anteprima dei dati.
3. Specifica le righe da importare.

Le importazioni sono limitate a 5 milioni di celle. Se i dati selezionati superano questa quantità, verranno troncati a 5 milioni di celle.  
  
![Menu a discesa Righe da importare nell’estensione dell’add-on Tableau-su Google Workspace.](/tableau/current/it-it/online/it-it/Img/gworkspace_rowstoimport.png)  

1. Seleziona la freccia a discesa sotto Righe da importare e specifica quali righe importare.
    
    - Adatta automaticamente alla capacità: importa le righe finché l’importazione non raggiunge il limite di 5 milioni di celle.
    - Prime N righe: importa le righe a partire dalla prima, in base al numero immesso nel campo Numero di righe.
    - Ultime N righe: importa le righe a partire dall’ultima, in base al numero immesso nel campo Numero di righe.
2. Seleziona Importa dati da Tableau. I dati completi di tale foglio vengono scritti sotto forma di tabella nel tuo foglio. La selezione e l’aggregazione dei campi non sono disponibili per l’importazione di fogli di lavoro e viste.

**Nota:** se selezioni una dashboard, solo il primo foglio è disponibile per l’importazione. Per importare un foglio specifico all’interno di una dashboard, passa direttamente a quel foglio di lavoro invece di selezionare la dashboard.

#### Importare da un’origine dati pubblicata

1. Assicurati che l’origine dati pubblicata che desideri importare sia contrassegnata con “GoogleSheets”. Solo le origini dati con questo tag verranno visualizzate nell’elenco a discesa.  
    Per altre informazioni sull’assegnazione di tag alle origini dati, consulta [Utilizzare i tag](https://help.tableau.com/current/pro/desktop/it-it/tags.htm).
2. Seleziona la freccia a discesa per visualizzare le origini dati disponibili per l’importazione.  
      
    ![Elenco a discesa Importa da un’origine dati di Tableau nell’add-on Tableau per Google Workspace.](/tableau/current/it-it/online/it-it/Img/gworkspace_importdatasource.png)
3. Seleziona l’origine dati da importare e seleziona Crea nuova query.
4. Seleziona i campi che desideri importare utilizzando il selettore campi.
5. Utilizza Seleziona tutto o Deseleziona tutto per gestire rapidamente la selezione.
6. Seleziona Disaggrega dati se sono necessari dati non aggregati a livello di riga (facoltativo).  
    
    **Nota**: la disaggregazione di un’origine dati di grandi dimensioni può richiedere tempo o causare un timeout. Dopo aver applicato un’aggregazione, la disaggregazione a livello di campo non è più disponibile.
7. Modifica le caratteristiche e l’aggregazione dei campi (facoltativo).
8. Seleziona Configura importazione.
9. Controlla l’anteprima dell’importazione e seleziona Importa dati da Tableau.

**Nota:** attualmente, quando importi dati da un’origine dati pubblicata con un numero elevato di campi, potrebbe essere visualizzato questo avviso: “L’elenco è stato troncato per rispettare il limite della scheda dell’add-on di Google”. I pannelli di Google Workspace possono visualizzare solo un numero limitato di elementi alla volta. Se l’origine dati contiene un numero elevato di dimensioni e misure (in genere 50 o più), non è possibile visualizzare l’elenco completo. Per risolvere questo problema, crea una versione ridotta dell’origine dati pubblicata che includa solo i campi necessari per le importazioni di Fogli Google.

#### Importare da un URL

1. Incolla un URL di Tableau nella casella di ricerca e seleziona Cerca.
2. Visualizza l’anteprima del contenuto e quindi seleziona Importa dati da Tableau.
3. Seleziona OK.

### Aggiornare i dati di Tableau

1. Seleziona Aggiorna dati dal menu dell’add-on Tableau.
2. Seleziona le caselle relative ai dati che desideri aggiornare.
3. Seleziona il comportamento di aggiornamento. Puoi scegliere di inserire i dati aggiornati in un nuovo foglio o di sovrascrivere quelli esistenti.  
      
    ![Opzioni di aggiornamento dei dati nell’add-on Tableau per Google Workspace.](/tableau/current/it-it/online/it-it/Img/gworkspace_datarefresh.png)
4. Seleziona Aggiorna dati.

L’add-on Tableau registra il risultato di ogni aggiornamento come commento nel file, fornendo un audit trail. Tale audit trail identifica l’utente che ha avviato l’aggiornamento, quando si è verificato e lo stato di ciascun aggiornamento. Se i dati non vengono aggiornati correttamente, consulta la sezione Risoluzione dei problemi per le soluzioni ai problemi comuni.

### Configurare l’importazione dei dati

Le importazioni sono limitate a 5 milioni di celle. Se i dati selezionati superano questa quantità, verranno troncati a 5 milioni di celle.

Se lavori con insiemi di dati di grandi dimensioni, prendi in considerazione questi approcci per rimanere entro il limite:

- Filtra i dati in Tableau prima dell’importazione applicando filtri a livello di origine dati per ridurre il numero di righe.
- Seleziona un numero minore di campi nell’editor di query.
- Utilizza l’aggregazione invece dei dati a livello di riga per ridurre il numero di celle.

#### Aggregazione dei dati

Per impostazione predefinita, l’add-on Tableau applica le aggregazioni ai campi delle misure (come SUM o AVG) in base alle selezioni effettuate nel selettore campi. Se ti servono dati a livello di riga, seleziona la disaggregazione prima di finalizzare le selezioni dei campi.

#### Aggiornamento dei dati in blocchi

Per gestire volumi di dati significativi, l’add-on Tableau è progettato per aggiornare i dati in segmenti incrementali anziché tramite un’unica richiesta di grandi dimensioni. Questo metodo di suddivisione in blocchi previene i timeout delle API e garantisce il recapito affidabile di insiemi di dati estesi. Puoi monitorare lo stato di avanzamento di questa operazione tramite l’indicatore mostrato nei commenti del foglio di lavoro.

**Nota**: le singole query sono soggette ai limiti di timeout di Google. Se l’esecuzione di una query richiede più di 30 secondi, viene visualizzata una notifica e il processo continua in background.

### Esportare i dati di Fogli Google in Tableau Cloud

Puoi pubblicare dati da un foglio Google sul tuo sito Tableau Cloud. L’add-on Tableau utilizza l’API Esplora in Tableau per aprire una sessione di Web authoring di Tableau Cloud precaricata con i dati del foglio.

1. Apri un foglio Google e seleziona l’add-on Tableau dal pannello laterale destro.
2. Seleziona il tuo sito Tableau Cloud dal menu a discesa.
3. Seleziona Esporta dati e scegli i fogli che desideri pubblicare.
4. Seleziona Esporta in Tableau Cloud.  
      
    ![Finestra di dialogo Esporta dati per l’add-on Tableau per Google Workspace.](/tableau/current/it-it/online/it-it/Img/gworkspace_export.png)

In questo modo l’esperienza Web authoring di Tableau viene avviata utilizzando i dati di Fogli Google come origine dati pubblicata da Tableau.

1. Seleziona Pubblica per esportare l’origine dati nel sito Tableau Cloud.

Nota: le tabelle pivot, le celle unite e le immagini di Fogli Google non sono compatibili con Tableau Cloud. Se il foglio contiene contenuti incompatibili, non potrai esportarlo finché non rimuovi tali contenuti.

### Condividere contenuti di Tableau

Quando condividi un documento, una presentazione o un foglio Google che include contenuti di Tableau, le immagini o i dati di Tableau vengono condivisi come parte del documento, proprio come qualsiasi altro contenuto. Tuttavia, le autorizzazioni di Tableau non vengono condivise insieme al documento. Ogni utente che desideri aggiornare le immagini di Tableau o reimportare i dati deve disporre delle autorizzazioni appropriate per l’origine dati o la vista pertinente.

L’attività di aggiornamento in Documenti Google e Presentazioni Google viene registrata sotto forma di commenti nel documento. In ogni commento vengono registrati l’utente che lo ha attivato, il timestamp e lo stato di ogni aggiornamento dell’immagine. In questo modo viene creato un audit trail che consente di sapere quando i dati sono stati aggiornati per l’ultima volta e chi li ha aggiornati.

## Risolvere i problemi relativi alle connessioni dati

Non riesco a visualizzare tutti i miei dati

Se non vengono visualizzati tutti i dati, la query potrebbe aver superato il limite di 5 milioni di celle. Per recuperare correttamente l’intero insieme di dati, prova a ridurre la quantità di dati importati utilizzando i seguenti metodi:

- Applica filtri di Tableau per limitare il volume di dati importati.
- Diminuisci il numero di campi selezionati per l’importazione.
- Utilizza l’aggregazione per condensare le informazioni prima di iniziare il processo di importazione.

L’importazione sta impiegando molto tempo o sembra bloccata

Le importazioni di grandi dimensioni vengono importate in blocchi e questo può richiedere tempo nel caso di insiemi di dati di grandi dimensioni. Se l’aggiornamento è in esecuzione in background, puoi tenere traccia dello stato dell’aggiornamento nella sezione dei commenti del file.

Non riesco ad aggiornare i miei dati

Se stai provando ad aggiornare contenuti di Tableau condivisi con te, assicurati di disporre delle autorizzazioni appropriate per accedere ai dati in Tableau. Le autorizzazioni per i dati di Tableau sottostanti sono sempre valide, indipendentemente dal fatto che il documento Google sia stato condiviso.

Non riesco a trovare la mia origine dati pubblicata nell’add-on Tableau

Le origini dati pubblicate devono essere contrassegnate con “GoogleSheets” in Tableau per essere visualizzate nell’elenco delle origini dati dell’add-on.

Riesco a visualizzare un solo foglio di dati quando connetto la mia dashboard

L’app può recuperare i dati solo dal primo foglio di dati all’interno di una dashboard. Per importare dati da un foglio specifico all’interno di una dashboard, è consigliabile passare a tale foglio di lavoro all’interno della cartella di lavoro ed eseguire l’importazione da tale posizione.

Non riesco a trovare le mie viste personalizzate

Per accedere a una vista personalizzata, è necessario selezionare la funzionalità Importa da un URL.

Non riesco a visualizzare i miei smart chip o collegamenti di anteprima

Gli smart chip (Documenti Google) e i collegamenti di anteprima (Presentazioni Google) sono disponibili solo per Tableau Cloud. Non sono supportati per Tableau Server a causa di una limitazione della piattaforma Google Workspace che richiede un elenco consentiti di URL globali. Se utilizzi Tableau Cloud e non visualizzi ancora contenuti intelligenti, assicurati di incollare un URL di Tableau supportato.

Non riesco a modificare l’aggregazione dei miei campi

Dopo aver selezionato il pulsante di disaggregazione, il rendering dell’importazione verrà eseguito al livello di dettaglio della riga. Per aggregare i dati a livello di riga, deseleziona il pulsante di disaggregazione prima di finalizzare le selezioni dei campi ed eseguire l’importazione.

Non riesco a pubblicare i miei dati di Fogli Google

L’opzione per pubblicare dati da Fogli Google in Tableau è disponibile solo in Tableau Cloud. Questo funzionalità non è disponibile per Tableau Server.

Non riesco a importare la mia vista personalizzata di Tableau

Il supporto per le viste personalizzate richiede l’API REST di Tableau Server 3.23 o versione successiva.

Mancano campi nell’origine dati pubblicata

Attualmente, quando importi dati da un’origine dati pubblicata con un numero elevato di campi, i dati potrebbero essere troncati per adattarsi al limite della scheda dell’add-on per Google. I pannelli di Google Workspace possono visualizzare solo un numero limitato di elementi alla volta. Se l’origine dati contiene un numero elevato di dimensioni e misure (in genere 50 o più), non è possibile visualizzare l’elenco completo.

Per risolvere questo problema, crea una versione ridotta dell’origine dati pubblicata che includa solo i campi necessari per le importazioni di Fogli Google.

Non riesco a esportare uno dei miei fogli Google

Le tabelle pivot, le celle unite e le immagini di Fogli Google non sono compatibili con Tableau Cloud. Se il foglio contiene contenuti incompatibili, risulterà disattivato nella finestra di dialogo di esportazione e non sarà possibile esportarlo. Rimuovi eventuali tabelle pivot, celle unite o immagini dal foglio Google e riprova.