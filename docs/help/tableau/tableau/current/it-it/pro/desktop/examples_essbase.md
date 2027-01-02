---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 538a9b25fa0cd94ef791c93eb25b9ca75601c8a6a5cc788a29b4363f4ea6313b
title: Oracle Essbase
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_essbase.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_essbase.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 188e7c1eaff501d3630d74a5abcbfc334072843d06643fdc456b377c236bf59c
description: Connect Tableau to an Oracle Essbase database, set up the data source, and build views.
products:
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Oracle Essbase

In questo articolo viene descritto come connettere Tableau a un database Oracle Essbase.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Nome utente e password

Utilizza questo connettore con Tableau Desktop su un computer Windows.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Oracle Essbase. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database.
    2. Immetti il nome utente e la password per accedere al server, quindi seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Cerca o seleziona un’applicazione.
    3. Cerca o seleziona un database dall’applicazione.
    4. Seleziona la scheda foglio per avviare l’analisi.

## Impostare la dimensione account

In alcuni casi, la dimensione account per la tua origine dati può essere visualizzata nell’area Dimensioni del riquadro Dati. Questo problema può verificarsi se nel cubo è presente un errore e un altro campo viene identificato come dimensione account oppure se non è impostata alcuna dimensione account. La dimensione account definisce i campi che sono inclusi come misurazioni. Per correggere questo errore, fai clic con il pulsante destro del mouse sul campo e quindi seleziona Imposta come dimensione account dal menu di scelta rapida.

![Menu a discesa con l’opzione “Imposta come dimensione account” selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/example_essbase2.png)

## Creare viste con Oracle Essbase

Quando Tableau è connesso a un’origine dati Oracle Essbase, è importante conoscere tre importanti funzionalità:

### Generazioni e livelli

In Tableau è possibile lavorare con le generazioni o i livelli di una dimensione. Le generazioni di una dimensione sono tutti membri che si trovano a una distanza uguale rispetto alla radice della dimensione. I livelli sono tutti membri che rappresentano una distanza uguale rispetto alle foglie della dimensione. Per le dimensioni bilanciate, in genere ti conviene utilizzare le generazioni. Tuttavia, se la dimensione è irregolare, potrebbe essere più comodo navigare con i livelli.

Per impostazione predefinita, nel riquadro Dati vengono elencate le generazioni di ogni dimensione. Quando trascini una dimensione in uno spazio, tutte le generazioni che sono antenate della generazione selezionata (tutte le generazioni a un livello superiore della gerarchia) vengono inserite automaticamente nel posizionamento.

Se invece preferisci utilizzare i livelli di una dimensione, fai clic con il pulsante destro del mouse sul nome della dimensione e quindi seleziona Gerarchia > Livelli.

Se utilizzi la stessa dimensione in più fogli lavoro, è possibile utilizzare contemporaneamente i livelli in un foglio di lavoro e le generazioni in un altro. È inoltre possibile combinare le generazioni e i livelli di dimensioni diverse nello stesso foglio di lavoro.

### Membri condivisi

I membri condivisi sono i membri di dimensione che vengono visualizzati in più posizioni di una gerarchia. Ad esempio, Coca Cola Light potrebbe far parte della generazione di prodotti. Tuttavia, può essere condivisa sia dal ramo cola dietetica che dal ramo cola della gerarchia di prodotti superiore. Nel database, tuttavia, i dati relativi alla Coca Light sono memorizzati una volta sola.

Per impostazione predefinita, Tableau include i membri condivisi in tutte le generazioni (o livelli) di una dimensione. Questo significa che un membro condiviso può apparire più volte in una tabella. Se scegli di escludere i membri condivisi, questi verranno visualizzati una sola volta in una tabella. Per impostazione predefinita, i membri condivisi sono inclusi per tutte le dimensioni. Per escludere i membri condivisi per una determinata gerarchia di dimensione, fai clic con il pulsante destro del mouse sul nome della dimensione nel riquadro Dati e seleziona dal menu la voce Includi membri condivisi.

![Menu di scelta rapida con l’opzione “Includi membri condivisi” selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/sharedmembers1.png)

Nella figura seguente viene illustrata una parte di una vista dati in cui i membri condivisi sono inclusi (sinistra) ed esclusi (destra). Nota che le bevande dietetiche sono membri condivisi.

<table class="table--plain"><tbody><tr><td><p><b>Include membri condivisi</b></p><p>Le bevande dietetiche sono elencate sia nella gerarchia Bevande dietetiche che nelle rispettive gerarchie delle bevande.</p></td><td><p><b>Non include membri condivisi</b></p><p>Le bevande dietetiche sono elencate solo una volta nelle rispettive gerarchie delle bevande.</p></td></tr><tr><td colspan="2"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/buildmanual_multidimensional_essbase1.png" alt="Due grafici a barre che illustrano le vendite di varie bibite gassate. I prodotti in entrambe le tabelle sono identici, fatta eccezione per l’aggiunta di tre bevande dietetiche in una delle tabelle."></td></tr></tbody></table>

### Impostazione del membro predefinito

Tutte le origini dati multidimensionali sono dotate di membri predefiniti che vengono impostati quando l’origine dati viene creata per la prima volta. Se ti trovi a dover creare costantemente filtri per la ricerca sempre degli stessi dati specifici, potrebbe risultarti utile modificare il membro predefinito. Se, ad esempio, sei il manager regionale dell’area occidentale di una società e vuoi esaminare solo i numeri della regione, puoi impostare il membro predefinito nella regione occidentale.

Per modificare il membro predefinito in Tableau, fai clic con il pulsante destro del mouse su una gerarchia di dimensioni e seleziona Imposta membro predefinito.

![Menu a discesa con opzioni per impostare un membro predefinito, descrivere, creare un insieme e rinominare i membri.](/tableau/current/it-it/pro/desktop/it-it/Img/default_member1.png)

Nella finestra di dialogo successiva, scegli una delle seguenti opzioni:

- Membro predefinito definito nel cubo: utilizza il membro predefinito che è stato specificato al momento della creazione del cubo. Questa è l’impostazione predefinita di Tableau.
- (Tutti) i membri della gerarchia: utilizza TUTTI i membri della gerarchia selezionata come membro predefinito.
- Seleziona membro: imposta come membro predefinito il membro selezionato nella metà inferiore della finestra di dialogo.

Il membro predefinito determina la modalità di visualizzazione del cubo e pertanto è molto più efficace dell’applicazione dei filtri. Tutti i campi verranno calcolati in base al membro predefinito selezionato. Inoltre, queste impostazioni predefinite del membro verranno salvate con la connessione.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.