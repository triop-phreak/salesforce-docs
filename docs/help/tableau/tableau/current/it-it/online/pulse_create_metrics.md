---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a8da966e9a3d5f897f447edf74ae7a0b80218b6b6b96031d00eea0a39f2407
title: Creare metriche con Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1fa63311447cc404cf83ad81db415a74507371ee57134092c79d0eb35d034fb
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare metriche con Tableau Pulse

Tableau Pulse fornisce informazioni dettagliate sui tuoi dati in base alle metriche definite da te.Dopo aver creato una metrica, puoi aggiungere membri della tua organizzazione come follower, che riceveranno un’e-mail periodica o riepiloghi sui dati in Slack.Questo riepilogo permette di identificare tendenze, outlier e altre modifiche, mantenendo i follower aggiornati sui dati pertinenti per il loro lavoro.Per saperne di più sui dati, questi utenti possono indagare una metrica in Tableau Cloud e sapere in che modo i diversi fattori contribuiscono alle modifiche dei dati.Queste informazioni dettagliate forniscono loro le informazioni di cui hanno bisogno per prendere decisioni basate sui dati senza richiedere complesse analisi in Tableau.

![Home page di Pulse](/tableau/current/it-it/online/it-it/Img/pulse_home.png)

## Definizioni di metrica e metriche

Dietro ogni metrica in Tableau Pulse c’è una definizione di metrica.Gli utenti Viewer interagiscono con le metriche.Le definizioni di metrica specificano i metadati principali per tali metriche.

![Relazione padre-figlio tra definizioni e metriche](/tableau/current/it-it/online/it-it/Img/pulse_metric_definition_diagram.png)

**Definizioni di metrica:** l’insieme dei metadati che opera come unica fonte di verità per tutte le metriche basate su di esso.Definito da un utente con ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare).La tabella seguente fornisce un esempio dei metadati acquisiti da una definizione di metrica.

<table class="table--plain"><caption>Definizione di metrica Vendite in Supermercato</caption><tbody><tr><th>Campo della definizione</th><th>Valore di esempio</th></tr><tr><td>Nome</td><td>Vendite in Supermercato</td></tr><tr><td>Misura e aggregazione</td><td>Somma di Vendite</td></tr><tr><td>Dimensione temporale</td><td>Data ordine</td></tr><tr><td>Rispetto a</td><td>Anno precedente</td></tr><tr><td>Filtri della metrica regolabili</td><td>Regione, Categoria</td></tr><tr><td>Formato numero</td><td>Valuta</td></tr><tr><td>Misura dell'obiettivo dell’origine dati</td><td>Obiettivo di vendita</td></tr><tr><td>Granularità della misura dell'obiettivo</td><td>Ogni giorno</td></tr><tr><td>L’aumento del valore è</td><td>Favorevole</td></tr></tbody></table>

**Metriche:** gli oggetti interattivi che si trovano di fronte a una definizione.Viene creata quando gli utenti modificano i filtri o le opzioni temporali, pertanto possono esserci molte metriche basate su una definizione.Gli utenti seguono ed esplorano le metriche per ottenere informazioni dettagliate.Le tabelle seguenti forniscono un esempio delle opzioni configurate per le metriche.Queste opzioni vengono applicate al valore principale specificato dalla definizione di metrica.

<table class="table--plain"><caption>Metrica per Vendite in Supermercato - Tecnologia</caption><tbody><tr><th>Opzione della metrica</th><th>Valore di esempio</th></tr><tr><td>Periodo di tempo</td><td>Da inizio trimestre</td></tr><tr><td>Filtri</td><td>Categoria: Tecnologia</td></tr><tr><td>Obiettivo manuale</td><td>80%</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Metrica per Vendite in Supermercato - Forniture per ufficio</p></caption><tbody><tr><th>Opzione della metrica</th><th>Valore di esempio</th></tr><tr><td>Periodo di tempo</td><td>Da inizio anno</td></tr><tr><td>Filtri</td><td>Categoria: Forniture per ufficio</td></tr><tr><td>Obiettivo manuale</td><td>200%</td></tr></tbody></table>

Per iniziare a utilizzare Tableau Pulse, crea una definizione di metrica che acquisisca il valore fondamentale che desideri monitorare.Al livello più elementare, questo valore è una misura aggregata monitorata in base a una dimensione temporale.La definizione specifica anche opzioni come le dimensioni in base alle quali gli utenti Viewer possono applicare filtri, il modo in cui il valore è formattato e i tipi di informazioni dettagliate visualizzati.

Quando crei questa definizione, Tableau crea automaticamente una metrica iniziale e ti invia alla pagina di tale metrica.Alla metrica iniziale creata per una definizione non sono applicati filtri, ma ogni volta che i filtri dei parametri o le opzioni temporali vengono modificati in un modo nuovo da te o da un altro membro della tua organizzazione, Tableau Pulse crea una metrica aggiuntiva.

Le persone nella tua organizzazione seguono le metriche, non le definizioni delle metriche.Seguendo le singole metriche, ottengono informazioni dettagliate specifiche per le dimensioni che sono importanti per loro.La definizione esiste per consentire di gestire i dati per le metriche da un unico oggetto principale.Se un campo nell’origine dati cambia, puoi aggiornare la definizione per riflettere questa modifica e anche tutte le metriche basate su tale definizione rifletteranno la modifica.

Supponiamo che tu sia un membro di un’organizzazione di vendita e che l’organizzazione debba tenere traccia delle metriche per diversi territori e linee di prodotti.In Tableau Pulse puoi creare una definizione di metrica che includa il valore principale della somma delle vendite giornaliere con filtri della metrica regolabili per regione e linea di prodotti.Puoi quindi creare metriche per ciascuna regione e linea di prodotti.Infine, puoi aggiungere i membri della tua organizzazione come follower alle metriche che riguardano la regione in cui operano e i prodotti che vendono.

## Cosa rende diverso Tableau Pulse

Tableau Pulse offre un modo semplificato per creare definizioni di metriche, consentendo con poche selezioni di generare una definizione che normalmente richiederebbe calcoli complessi per essere creata nella tradizionale modalità di authoring di Tableau.I membri della tua organizzazione utilizzano la definizione di metrica come punto di partenza per rendere le metriche pertinenti per le loro esigenze, suddividendo i dati in base a diverse dimensioni o opzioni temporali.Poiché le informazioni dettagliate su queste metriche vengono inviate direttamente ai follower, i tuoi colleghi ottengono i dati di cui hanno bisogno nel loro flusso di lavoro.

Con Tableau Pulse, gli utenti hanno a disposizione un sistema semplice e self-service per partecipare all’esplorazione guidata dei dati.Possono porre domande suggerite per sapere in che modo le diverse dimensioni influiscono sui dati.Questa esplorazione guidata integra l’analisi in formato più libero resa possibile dalla tradizionale esperienza di authoring delle visualizzazioni di Tableau, consentendo anche agli utenti che non hanno familiarità con le analisi in Tableau di comprendere i propri dati.

![Domande e risposte sui dati delle metriche](/tableau/current/it-it/online/it-it/Img/pulse_qa.png)

Tieni presente che, sebbene alcune parti di Tableau Pulse siano simili ad altre funzionalità di Tableau, Tableau Pulse combina metriche e informazioni dettagliate in un’esperienza semplificata.Nel febbraio 2024, con il rilascio di Tableau Pulse, Chiedilo ai dati e la funzionalità legacy Metriche di Tableau sono stati ritirati.Come Chiedilo ai dati, Tableau Pulse ti consente di porre domande sui dati, in modo da scoprire il come e il perché dietro i numeri che vedi.Anche Tableau Pulse ti consente di creare e tenere traccia delle metriche, come la funzionalità legacy Metriche, ma le metriche di Tableau Pulse non sono indipendenti.Queste metriche sono la fonte delle informazioni dettagliate sui dati.

## Requisiti dell’origine dati per le definizioni di metrica

Puoi creare una definizione di metrica connettendoti a un’origine dati pubblicata.Per informazioni su come strutturare un’origine dati di questo tipo, consulta [Configurare i dati per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_data_source_requirements.htm).

## Configurare la definizione di base

Dopo esserti assicurato che l’origine dati funzioni con Tableau Pulse, sei pronto per iniziare a creare la tua definizione.L’editor delle definizioni è ottimizzato per gli schermi più grandi, quindi è consigliabile creare la definizione utilizzando un computer desktop o portatile anziché un dispositivo mobile.

Per creare definizioni di metriche, è necessario un ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) in Tableau Cloud.Se disponi del ruolo sul sito Viewer, puoi seguire le metriche e scoprire informazioni dettagliate, ma non puoi creare definizioni di metriche.

1. Nella home page di Tableau Pulse seleziona Nuova definizione di metrica.
2. Seleziona un’origine dati a cui connetterti, quindi seleziona Connetti.
3. Per Nome, inserisci un nome che non sia utilizzato da altre definizioni di metrica.
    
    Questo nome viene visualizzato in tutte le metriche basate sulla definizione, quindi scegli un nome che sia facilmente comprensibile per gli altri.
4. Per Descrizione (facoltativo), inserisci brevi dettagli per aiutare gli altri utenti a capire il significato dei dati.
    
    La descrizione viene visualizzata nella pagina della definizione.Nella pagina Esplorazione delle informazioni dettagliate per ogni metrica, la descrizione viene mostrata quando gli utenti selezionano l’icona delle informazioni.
5. Per Collegamenti (facoltativo), aggiungi fino a cinque collegamenti.Questi collegamenti verranno visualizzati nella pagina di esplorazione delle informazioni dettagliate delle metriche.I collegamenti devono iniziare con `https://`.
6. Per Tag, aggiungi fino a 10 tag.Puoi riutilizzare i tag esistenti per altri contenuti di Tableau o creare nuovi tag.Questi tag vengono visualizzati nella definizione di metrica e in tutte le metriche basate sulla definizione.Nella home page di Tableau Pulse, gli utenti possono ordinare le metriche seguite e filtrare le definizioni di metrica in base ai tag.

### Definire il valore della metrica

1. Per Misura, seleziona il campo da monitorare.
    
    Puoi selezionare una misura o una dimensione, ma le dimensioni devono essere aggregate come conteggio o conteggio (valori univoci) perché producano una misura che possa essere monitorata.
2. Per Aggregazione, seleziona il modo in cui Tableau Pulse deve aggregare il campo da monitorare.
    
    Se hai bisogno di un’aggregazione più complessa, consulta [Creare una definizione avanzata](#advanced).
3. Per Temporalità, seleziona Nel tempo o Ultimo punto nel tempo.
    
    L’impostazione Temporalità controlla se il valore della metrica e il valore per i punti in un grafico della metrica sono cumulativi nel periodo o un valore di snapshot per la data più recente.Ad esempio, una metrica con un periodo di tempo mensile e una temporalità nel tempo il 15 del mese mostra un valore cumulativo per i giorni 1-15.La stessa metrica con una temporalità ultimo punto nel tempo mostrerebbe un valore che acquisisce i dati così come sono il 15.
    
    Questa impostazione influisce anche sulle opzioni disponibili per l’impostazione Mostra i valori sparkline fino a oggi come.Per le metriche con una temporalità ultimo punto nel tempo il grafico è sempre non cumulativo.Oltre al fatto che il grafico complessivo non è cumulativo, per una temporalità ultimo punto nel tempo, ogni punto del grafico della metrica mostra il valore per l’ultima data del periodo coperto da tale punto.Quindi, per un grafico in cui ogni punto rappresenta una settimana di dati, il valore è relativo all’ultima data di quella settimana.
4. Per Mostra i valori sparkline fino a oggi come, seleziona se desideri che i punti sul grafico della metrica vengano visualizzati come totale corrente o come valori non cumulativi.
    
    Questa impostazione si applica al grafico sparkline, al grafico a linee della panoramica e alle informazioni dettagliate applicabili.Per le metriche rappresentate da somme, il valore attuale mostrato nella parte superiore della metrica sarà sempre il totale corrente per il periodo che stai monitorando.
5. Per Filtri definizione (facoltativo), seleziona i valori per limitare i dati della metrica.
    
    I filtri della definizione influenzano i dati per tutte le metriche basate sulla definizione e il Viewer non può modificarli.I campi aggiunti come filtri della definizione modificano il significato della definizione.Ad esempio, un filtro della definizione potrebbe escludere gli ordini con resi per definire le vendite nette.Se desideri semplicemente utilizzare un campo per segmentare i dati, aggiungi un filtro della metrica regolabile, disponibile nella sezione Opzioni.Per maggiori informazioni, consulta [Definire le opzioni della metrica](#options).
6. Per Dimensione temporale, seleziona il campo per definire la serie temporale.Nel marzo 2025, le impostazioni avanzate dell’ora sono state spostate nella fase Ora.Per configurare queste opzioni, consulta [Configurare le impostazioni dell’ora](#time-settings).

#### Come funzionano i calendari fiscali con le metriche

Se la dimensione temporale è configurata per l’utilizzo di un calendario fiscale, Tableau Pulse utilizza tale calendario.Le metriche basate su una definizione con un calendario fiscale mostrano gli anni fiscali e i trimestri fiscali nei grafici e nelle informazioni dettagliate.Quando si crea una definizione, il mese di inizio fiscale viene elencato nel campo della dimensione temporale, se impostato.Non puoi modificare il calendario fiscale in Tableau Pulse.Per cambiarlo, modifica l’origine dati utilizzata dalla definizione.Per maggiori informazioni, consulta [Date fiscali](https://help.tableau.com/current/pro/desktop/it-it/dates_fiscal.htm).

#### Creare una definizione avanzata

Se preferisci la flessibilità di lavorare nel tradizionale ambiente di authoring delle visualizzazioni di Tableau o se hai bisogno di creare campi calcolati, utilizza l’editor per le analisi avanzate.L’utilizzo dell’editor analisi avanzate è facoltativo.

1. Nel pannello della definizione seleziona Crea definizione avanzata.
2. Aggiungi campi agli spazi della misura, della dimensione temporale e dei filtri.
    
    Solo i campi, inclusi i campi calcolati, che aggiungi a questi spazi vengono salvati dall’editor.Le modifiche al formato dei numeri, le regolazioni alla granularità o i calcoli tabella eseguiti nell’editor avanzato non vengono trasferiti.Utilizza invece le impostazioni delle definizioni per impostare una [granularità temporale minima](#minimum-time) o [modificare il formato dei numeri](#number-format).
3. Seleziona Applica.
    
    I campi aggiunti nell’editor sostituiscono i campi equivalenti nel pannello della definizione.Per modificare questi campi, riapri l’editor.I campi configurati nell’editor per le analisi avanzate non possono essere modificati nel pannello della definizione.

### Definire le opzioni della metrica

1. Per Filtri della metrica regolabili, aggiungi almeno un’opzione.
    
    Queste opzioni di filtro vengono visualizzate nelle metriche e consentono agli utenti di definire l’ambito dei dati in base alle proprie esigenze.I filtri creano metriche aggiuntive da una definizione.I primi 20 campi aggiunti come filtri della metrica regolabili determinano anche le dimensioni utilizzate per generare informazioni dettagliate sui dati.Se aggiungi più di 20 campi, tali opzioni verranno comunque visualizzate come filtri, ma non verranno utilizzate per generare informazioni dettagliate né saranno disponibili come opzioni di scomposizione.
2. Per Formato numero, puoi specificare le unità personalizzate da visualizzare per il valore oppure impostare il valore in modo che venga visualizzato come valuta o come percentuale.
3. Per Posizioni decimali, seleziona il numero di posizioni decimali da visualizzare per i valori delle metriche.Per impostazione predefinita, Tableau Pulse determina automaticamente il numero di posizioni decimali da visualizzare.Man mano che i numeri crescono, Tableau Pulse mostra un numero inferiore di posizioni decimali.

## Configurare le impostazioni dell’ora

Le impostazioni dell’ora, facoltative, consentono di regolare le serie temporali e i confronti per le metriche in modo che si adattino ai tuoi dati.

### Impostare un offset data

Un offset data modifica il punto finale della serie temporale di una metrica da oggi a un giorno nel passato.Un offset è utile se i dati nell’origine dati vengono aggiornati in ritardo.Altrimenti, se non esistono dati per il punto finale nella serie temporale, una metrica mostra un valore null.

Esistono due tipi di offset: fisso e dinamico.Un offset fisso sposta la fine della serie temporale un numero di giorni specifico.Una metrica con un offset fisso di 2 giorni visualizza il periodo di tempo “2 giorni fa” invece di “Oggi”.

Una data con offset dinamico si adegua automaticamente per visualizzare la data più recente invece di “Oggi”.Quindi se l'origine dati non si aggiorna per vari giorni, l'offset aumenta per continuare a visualizzare la data più recente con dati.

1. Per l'Offset data, seleziona Fisso o Dinamico.
2. Per un offset fisso, immetti il numero di giorni di cui spostare la serie temporale.

#### Scrivere campi calcolati che funzionano con gli offset dinamici

Se la misura per una definizione di metrica utilizza un calcolo per aggregare più campi, i campi che hanno un valore null per una data appariranno come null nel valore aggregato per quella data.Un offset dinamico salta le date che hanno un valore null per trovare la data più recente con dati.

Per assicurarti che Tableau Pulse non salti le date che contengono dati, utilizza un'istruzione IF nel calcolo per identificare le date che contengono almeno un campo non null e quindi applica la funzione ZN (zero if null).La funzione ZN trasforma i valori null in zeri in modo da poterli aggregare con gli altri campi che contengono dati e l'offset dinamico identifica quindi quella data come se contenesse dati.Per maggiori informazioni su queste funzioni, consulta [Funzioni numeriche (ZN)](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_number.htm#zn) e [Funzioni logiche (IF)](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_logical.htm#if).

### Impostare la granularità minima

La granularità minima controlla le opzioni temporali disponibili quando gli utenti filtrano le metriche.In questo modo, gli utenti non possono selezionare opzioni prive di dati.

1. Per Granularità temporale minima, seleziona una granularità maggiore se unità più piccole come il giorno o la settimana non hanno senso in base ai tuoi dati.

### Personalizzare il confronto

1. Per Confronto temporale > Primario, seleziona Periodo precedente per eseguire il confronto con il giorno, la settimana, il mese, il trimestre o l’anno precedente, oppure seleziona Anno precedente per eseguire il confronto con lo stesso intervallo di tempo di un anno prima.Il confronto temporale principale viene visualizzato nei riepiloghi, nelle informazioni dettagliate e nella scheda Panoramica delle metriche.
2. Per Confronto temporale > Secondario, se non desideri visualizzare un confronto secondario per le metriche, seleziona Nessuno.Il confronto secondario viene visualizzato in aggiunta al confronto primario nella pagina di esplorazione delle informazioni dettagliate delle metriche.

#### Impostare un confronto giornaliero personalizzato

Un confronto giornaliero personalizzato ti consente di sostituire il confronto standard per le metriche il cui intervallo di tempo è “Oggi” o “Ieri”.Un confronto personalizzato richiede due campi dell’origine dati: il confronto giornaliero personalizzato e la data di riferimento.La data di riferimento definisce le date per cui deve essere visualizzato un confronto personalizzato e il confronto giornaliero personalizzato fornisce le date alternative.I campi per la data di riferimento e il confronto giornaliero personalizzato devono appartenere alla stessa tabella dell’origine dati.

Utilizza questa impostazione per confrontare eventi che non cadono sempre nella stessa data ogni anno,ad esempio per confrontare il Black Friday di quest’anno con il Black Friday di un anno fa.Senza un confronto personalizzato, il confronto per l’anno precedente di una metrica con i dati del 28 novembre 2025 verrebbe eseguito a fronte dei dati del 28 novembre 2024.Con un confronto personalizzato, puoi specificare che per la data di riferimento del 28 novembre 2025 deve essere eseguito il confronto giornaliero con il 29 novembre 2024.In questo modo, Tableau Pulse confronta i dati di vendita per lo stesso evento.

1. Per Confronto giornaliero personalizzato, seleziona un campo data.Questo campo contiene le date alternative per il confronto giornaliero.
2. Per Data di riferimento, seleziona un campo data.Questo campo determina per quali date mostrare un confronto personalizzato.Puoi riutilizzare la dimensione temporale della definizione di base, purché appartenga alla stessa tabella di dati del confronto giornaliero personalizzato.

### Impostare un calendario personalizzato

Il calendario deve essere definito nell’origine dati e tutti i campi del calendario devono provenire dalla stessa tabella.Per maggiori informazioni, consulta [Requisiti dell’origine dati per le definizioni di metrica](#ds-requirement-calendar).

1. In Calendario, seleziona Imposta calendario.
2. Seleziona i campi dell’origine dati che definiscono il calendario personalizzato.

- Giorno dell’anno (tipo di dati: numero)
- Settimana dell’anno (tipo di dati: numero)
- Mese dell’anno (tipo di dati: numero)
- Nome del mese (tipo di dati: stringa)
- Trimestre (tipo di dati: numero)
- Anno (tipo di dati: numero)
- Data di riferimento (tipo di dati: data)

4. Seleziona Applica.

## Configurare gli obiettivi e le soglie origine dati

La configurazione di un obiettivo o di una soglia origine dati è facoltativa.Per informazioni sulla strutturazione dell'origine dati per gli obiettivi o le soglie, consulta [Requisiti dell’origine dati per le definizioni di metrica](#ds-requirement-goals).

Un obiettivo o una soglia origine dati utilizza un campo dell'origine dati per mostrare i valori di obiettivo o soglia dinamici nelle metriche.Per gli obiettivi, Tableau Pulse mostra i progressi di una metrica verso quel valore obiettivo.Se le informazioni dettagliate di Ritmo verso l’obiettivo sono attivate, puoi anche verificare se si prevede che la metrica raggiunga l’obiettivo entro la fine del periodo.Per le soglie, Tableau Pulse mostra la distanza della metrica dal valore di soglia.

Gli obiettivi o le soglie origine dati vengono visualizzati per tutte le metriche in base a una definizione.Il valore obiettivo o soglia viene filtrato in base ai filtri applicati se sono disponibili dati obiettivo per il livello di granularità applicato.Se non esistono dati per valori o dimensioni specifici, Tableau Pulse visualizza il valore obiettivo o soglia per un livello di dettaglio superiore che contenga dati obiettivo.Tale valore obiettivo di livello superiore potrebbe non rappresentare un obiettivo rilevante per la metrica filtrata, quindi assicurati che la tua origine dati contenga dati obiettivo con la granularità appropriata.

1. Nella fase Obiettivo e soglia seleziona il Tipo.Puoi configurare un obiettivo o una soglia, ma non entrambi.
2. Per Misura, seleziona il campo dell’origine dati da utilizzare per il valore dell’obiettivo o della soglia.
3. Gli obiettivi o le soglie origine dati ereditano i filtri di definizione dalla definizione di base, a meno che tali filtri non siano stati impostati nell'editor avanzato.Se i filtri di definizione non sono stati ereditati, aggiungi eventuali filtri pertinenti.
4. Per Aggregazione, seleziona la modalità di aggregazione dei dati per periodi di tempo maggiori della granularità dell’obiettivo stesso.
5. Per Dimensione temporale, seleziona il campo da utilizzare per la serie temporale.
6. Per Granularità minima, seleziona il livello di dettaglio rappresentato da ciascuna riga della misura.Le metriche con intervalli di tempo inferiori a questa granularità non visualizzano obiettivi o soglie.
7. Se stai impostando una soglia, per l'intervallo sfavorevole, seleziona se al di sopra o al di sotto della soglia è sfavorevole.L'intervallo sfavorevole è ombreggiato in rosso sul grafico delle metriche.Quando il valore aggregato della metrica rientra in questo intervallo, i follower ricevono un avviso.Per maggiori informazioni, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).
8. Per modificare l’etichetta dell’obiettivo o della soglia, in Etichetta obiettivo personalizzata immetti un nome.Questa etichetta personalizzata viene visualizzata nell’indicatore di avanzamento dell’obiettivo, nel grafico e nelle informazioni dettagliate.

### Obiettivi e soglie avanzati

Per configurare un obiettivo o una soglia origine dati che utilizzi campi calcolati, crea un obiettivo o una soglia avanzata.L'editor analisi avanzate ti consente di utilizzare l’ambiente familiare di creazione di visualizzazioni Tableau per creare calcoli che definiscono il tuo obiettivo o la tua soglia.

Con l'editor avanzato, puoi scrivere calcoli utilizzando i campi della tua origine dati oppure puoi scrivere calcoli che definiscono valori numerici statici per obiettivi o soglie.Questi valori statici vengono visualizzati per tutte le metriche in base alla definizione.Se definisci valori statici, puoi utilizzare le funzioni logiche per definire il modo in cui i valori corrispondono a condizioni diverse.Utilizza ad esempio le istruzioni if per definire gli obiettivi o le soglie visualizzate per valori di filtro specifici.Per maggiori informazioni sulla scrittura di calcoli logici, consulta [Funzioni logiche](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_logical.htm).

### Sostituzioni manuali di obiettivi e soglie

Un obiettivo o una soglia manuale è un singolo numero che chiunque abbia l'autorizzazione può impostare per singole metriche.Se un utente imposta un obiettivo o una soglia manuale per una metrica, quel valore sostituisce l'obiettivo o la soglia origine dati.Se la sostituzione manuale viene rimossa, l'obiettivo o la soglia origine dati vengono nuovamente visualizzati.Per saperne di più sugli obiettivi e sulle soglie manuali, consulta [Impostare obiettivi e soglie manuali con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_goals.htm).

## Configurare le informazioni dettagliate

Nella scheda Informazioni dettagliate, i campi in Dimensioni informazioni dettagliate sono gli stessi che hai aggiunto come filtri di metrica regolabili.Tableau Pulse utilizza queste dimensioni durante il monitoraggio dei dati per visualizzare informazioni dettagliate pertinenti, come mostrato nell’anteprima delle informazioni dettagliate.

### Aggiungere collegamenti a dimensione

Una pagina della metrica mostra un grafico di scomposizione per ogni dimensione delle informazioni dettagliate.I collegamenti a dimensione che aggiungi vengono visualizzati in questo grafico di scomposizione e nei grafici a barre relativi alle informazioni dettagliate sulle metriche.Gli utenti Viewer possono esplorare i collegamenti a dimensione facendo clic sulle barre nel grafico.

1. In Collegamenti a dimensione, seleziona Aggiungi collegamento.
2. Per Dimensione, seleziona la dimensione per la quale aggiungere il collegamento.Puoi selezionare solo le dimensioni che hai aggiunto come filtri di metrica regolabili nella fase Definizione di base.Questo perché i filtri di metrica regolabili determinano le dimensioni delle informazioni dettagliate per le metriche.
3. Nel campo Testo, immetti l’etichetta che verrà visualizzata nel grafico per questo collegamento.Questo testo è identico per tutti i membri della dimensione, quindi scegli un’etichetta significativa per ogni membro.
4. Nel campo Collegamento, immetti un URL che inizia con `https://`.Puoi inserire in questo URL fino a tre dimensioni sotto forma di variabili per rendere dinamico il collegamento.
5. Seleziona Applica per aggiungere il collegamento.Puoi aggiungere fino a 20 collegamenti a dimensione.

### Impostare il sentiment

1. Per L’aumento del valore è, seleziona se la modifica è neutra, favorevole o sfavorevole.Questa opzione controlla il colore del valore di modifica: blu per neutro, verde per favorevole e rosso per sfavorevole.Influisce anche sul testo utilizzato nelle informazioni dettagliate che fanno riferimento alla modifica.

### Attivare o disattivare i tipi di informazioni dettagliate

Puoi selezionare le informazioni dettagliate da mostrare per le metriche attivandole o disattivandole.Per una panoramica dei tipi di informazioni dettagliate e della piattaforma per tali informazioni, consulta [Piattaforma per le informazioni dettagliate e tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm).

1. In Tipi di informazioni dettagliate, seleziona Attiva o selezionare il menu …, quindi seleziona Disattiva per modificare i tipi di informazioni dettagliate visualizzati.Passa il puntatore del mouse sull’icona delle informazioni per una descrizione di ciascun tipo.

#### Metriche correlate

Quando queste informazioni dettagliate sono attivate, dovrai selezionare fino a cinque definizioni di metrica che possono essere prese in considerazione per stabilire la correlazione con la metrica che stai definendo.Le informazioni dettagliate sulle metriche correlate vengono visualizzate solo per le metriche designate come candidate per la correlazione se il coefficiente di correlazione tra due metriche è pari o superiore a 0,7.Inoltre, la correlazione deve essere riscontrata nel periodo coperto dalla metrica o su cui stai chiedendo informazioni, nel caso di Tableau Agent in Pulse.

1. Seleziona Aggiungi candidati.
2. Nella finestra di dialogo Gestisci candidati correlazione seleziona le definizioni di metrica che desideri vengano monitorate da Tableau Pulse per verificare la presenza di correlazioni.Prova a selezionare definizioni di metrica di interesse che non abbiano già una relazione causale evidente.
3. Seleziona Applica quando hai finito.

#### Outlier a livello di record

Quando queste informazioni dettagliate sono attivate, richiedono una configurazione aggiuntiva.

1. Per Identificatore del record, seleziona un campo nei tuoi dati che disponga di un valore univoco per ogni record, ad esempio ID ordine.
2. Per Nome identificatore del record (facoltativo), seleziona un campo nei tuoi dati che disponga di un nome che corrisponde all'identificatore del record, ad esempio Nome ordine.
3. Per Singolare e Plurale (facoltativo), aggiungi i nomi dei record così come dovrebbero apparire nel testo delle informazioni dettagliate, ad esempio Ordine e Ordini.

## Configurare la governance

Le impostazioni di governance per una definizione di metrica sono facoltative.

### Certificare la definizione

Le metriche basate su definizioni certificate mostrano un badge che le caratterizza come attendibili e consigliate.Certifica una metrica per indicare agli altri utenti che possono basare con fiducia le proprie decisioni aziendali sui dati di tale metrica.

1. In Approvazione, attiva l’interruttore Definizione certificata.

Per certificare una definizione di metrica, devi disporre della funzionalità di autorizzazione Crea definizioni di metrica per l’origine dati a cui è connessa la definizione.La certificazione di una definizione di metrica è un’azione distinta dalla certificazione di un’origine dati e la certificazione dell’origine dati non viene visualizzata nelle metriche.Per informazioni sulle origini dati certificate, consulta [Utilizzare la certificazione per aiutare gli utenti a trovare dati attendibili](https://help.tableau.com/current/online/it-it/datasource_certified.htm).

### Limitare la modifica per le definizioni e gli obiettivi e le soglie manuali

Per impostazione predefinita, qualsiasi utente con il ruolo sul sito corretto può modificare o eliminare una definizione di metrica.Tutti gli utenti possono impostare, modificare o eliminare obiettivi o soglie manuali per le metriche basate su tale definizione.È possibile limitare queste azioni a utenti e gruppi specifici.Gli amministratori di Tableau dispongono sempre dell'autorizzazione per la modifica perché il loro ruolo sul sito consente loro di farlo.

Gli utenti con il ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) possono creare definizioni di metriche.Se concedi a un Viewer l’accesso per la modifica di una definizione, tale utente non sarà in grado di modificare la definizione perché il ruolo sul sito non lo consente.La capacità di modificare obiettivi e soglie manuali non è limitata dal ruolo sul sito.

1. In Modifica definizione o Modifica obiettivi e soglie manuali seleziona Chiunque può modificare.
2. Seleziona l'interruttore Limita la modifica.
3. Inserisci gli utenti e i gruppi da aggiungere come editor.
4. Seleziona Aggiungi.
5. Chiudi la finestra di dialogo Gestisci Editor di definizioni o Gestisci Editor di obiettivi.

### Salvare la definizione di metrica

1. Verifica che le anteprime delle metriche e delle informazioni dettagliate appaiano come previsto, quindi seleziona Salva definizione.

Tableau Pulse crea la definizione insieme alla metrica iniziale basata su tale definizione, a cui non sono applicati filtri della metrica regolabili.Puoi trovare la definizione nella scheda Esplora le metriche nella home page di Tableau Pulse.

## Creare le metriche

Dopo aver creato la definizione, verrai indirizzato alla metrica iniziale per la definizione.Questa pagina è la pagina di esplorazione delle informazioni dettagliate per la metrica.In questa pagina puoi visualizzare informazioni dettagliate basate sulle dimensioni selezionate e puoi creare altre metriche regolando i filtri.

1. In una metrica per la definizione seleziona Filtro.Le etichette dei filtri diventano interattive.
2. Seleziona i pulsanti per modificare le opzioni temporali e di filtro.
3. Seleziona il pulsante con il segno di spunta.Se non esiste ancora una metrica con la combinazione di filtri specificata, Tableau Pulse ne crea una.

Per informazioni sul modo in cui gli utenti Viewer interagiscono con queste metriche, consulta [Esplorare le metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm).

### Perché il grafico di una metrica è incompleto?

Quando crei metriche con periodi di tempo diversi, possono emergere problemi relativi ai dati.Se mancano dati per il periodo a cui il grafico si riferisce, il valore della metrica o l’intervallo previsto potrebbe apparire incompleto.

#### Il valore della metrica è incompleto o mancante

Se il valore della metrica è incompleto, potrebbe trattarsi di un problema relativo ai dati o di una normale conseguenza del periodo di tempo a cui il grafico si riferisce.Per una metrica da inizio periodo, all’inizio del periodo il grafico mostra solo un singolo punto di dati.Se invece desideri visualizzare i dati degli ultimi 7, 30 o 90 giorni, usa un filtro per mostrare una finestra temporale progressiva.Se non sono presenti dati per il periodo corrente ma sono presenti dati per periodi precedenti, è possibile che l’origine dati a cui è connessa la metrica venga aggiornata in ritardo.Per tenere conto di questo ritardo, puoi impostare un offset data.

#### L’intervallo previsto è incompleto

L’intervallo previsto viene visualizzato per i punti del grafico che contengono dati.Nei grafici non cumulativi, per i punti che non contengono dati mancano sia il valore della metrica che l’intervallo previsto.Per le metriche che mostrano un totale corrente, se sono presenti dati per almeno due punti nel periodo, il grafico mostra una linea cumulativa per il valore della metrica, ma per i punti che non contengono dati il grafico non visualizza alcun intervallo previsto.

Per le metriche con un intervallo di tempo da inizio trimestre, il trimestre potrebbe iniziare a metà settimana.Se la prima settimana del trimestre è una settimana parziale, per tale settimana non viene mostrato l’intervallo previsto.

## Gestire i follower

Per informazioni sull’aggiunta e la rimozione di follower dalle metriche, consulta [Seguire le metriche e gestire i follower in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_manage_followers.htm).

## Modificare una definizione di metrica

Se l’origine dati cambia e le metriche basate su di essa smettono di funzionare, modifica la definizione della metrica per tenere conto di tali modifiche.Qualsiasi modifica apportata alla definizione influenzerà tutte le metriche basate su di essa.

1. Apri una metrica per la definizione che desideri modificare.
2. Dal menu Azioni seleziona Modifica definizione.
    
    ![Pulsante Modifica definizione](/tableau/current/it-it/online/it-it/Img/pulse_edit_definition.png)

### Come la modifica di una definizione influisce su metriche e obiettivi

Quando modifichi una definizione, le modifiche potrebbero influire sulle metriche basate sulla definizione e sugli obiettivi basati su tali metriche.

<table class="table--plain"><tbody><tr><th>Campo modificato</th><th>Funzionalità interessata</th><th>Impatto</th></tr><tr><td>Filtri di definizione, filtri della metrica regolabili</td><td>Metriche</td><td>Se rimuovi un filtro della metrica regolabile o aggiungi un filtro di definizione che esclude il valore utilizzato in un filtro della metrica, le metriche che utilizzano quel filtro non vengono eliminate.Gli attuali follower di una metrica interessata possono modificare il filtro e aggiungere altri follower.Tuttavia, gli utenti che non sono già follower non possono seguire questa metrica da soli.<p>Per fare in modo che gli utenti non visualizzino più le metriche basate sui filtri eliminati, rimuovi i follower da tali metriche.In alternativa, se desideri eliminare tutte le metriche per una definizione, elimina la definizione.</p></td></tr></tbody></table>

## Clonare una definizione di metrica

Se devi creare più definizioni di metrica simili, clona una definizione esistente.Quando cloni una definizione di metrica, viene copiata tutta la configurazione della definizione originale, ad eccezione della fase di governance.Poiché non è possibile avere due definizioni di metrica identiche in Tableau Pulse, devi modificare la definizione clonata prima di salvarla.

1. Su una pagina di definizione di metrica, seleziona Clona definizione.Puoi anche selezionare Clona definizione dal menu delle azioni (⋯) sulla pagina di esplorazione delle informazioni dettagliate di una metrica.
2. Nella fase Definizione di base per la definizione clonata, modifica almeno uno dei filtri di misura, aggregazione, dimensione temporale o regolabile della metrica.
3. Esamina le altre fasi e apporta le modifiche necessarie.
4. Seleziona Salva.Una definizione clonata non persiste finché non la salvi.

## Eliminare una definizione di metrica

L’eliminazione di una definizione di metrica elimina anche tutte le metriche basate su di essa.

1. Nella home page di Tableau Pulse seleziona la scheda Nuova metrica.
2. Nella definizione di metrica che desideri eliminare seleziona il menu Azioni (...), quindi seleziona Elimina.

## Aggiungere metriche alle dashboard e creare metriche dalle dashboard

Per informazioni sull'oggetto dashboard delle metriche di Pulse e suggerimenti per le metriche basate sui dati della dashboard, consulta [Lavorare con metriche e dashboard di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_dashboard.htm).

## Incorporare le metriche

Puoi utilizzare l’API di incorporamento per incorporare le metriche di Tableau Pulse nelle pagine Web.Per maggiori informazioni, consulta [Incorporare Tableau Pulse](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_pulse.html).