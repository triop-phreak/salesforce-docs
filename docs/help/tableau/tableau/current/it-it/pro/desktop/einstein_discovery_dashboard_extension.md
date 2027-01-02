---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38407e2dddeb181a3f49ae2875674a1a961816b125dfad1e5ae6b82bb5bd5b98
title: Esplorare le previsioni in Tableau con l’estensione di dashboard Einstein Discovery
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/einstein_discovery_dashboard_extension.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_dashboard_extension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2efd7e40c20903641c49ed15ef7df0aa3bc4157e64037c795becbc21f03fa010
description: Surface real-time Einstein Discovery predictions in dashboards with the dashboard extension.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esplorare le previsioni in Tableau con l’estensione di dashboard Einstein Discovery

Utilizza l’estensione di dashboard Einstein Discovery per rendere disponibili previsioni in tempo reale in Tableau. L’estensione di dashboard genera previsioni in modo interattivo, su richiesta, utilizzando un modello predittivo di Einstein Discovery sui dati di origine in una cartella di lavoro di Tableau.

![Un esempio di dashboard con previsioni di Einstein Discovery](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashext_intro.gif)

Fai clic sugli indicatori nella dashboard per visualizzare previsioni dinamiche, driver principali e possibili modi per migliorare le previsioni in base a un modello predittivo di Einstein Discovery  
  

Gli autori di dashboard possono configurare l’estensione di dashboard per eseguire previsioni sui dati aggregati in un foglio di lavoro, come illustrato nell’immagine precedente, oppure utilizzare parametri per consentire agli utenti delle dashboard di esplorare scenari di simulazione basati su un singolo insieme di valori di input.

Per informazioni su come aggiungere l’estensione di dashboard Einstein Discovery, consulta [Aggiungere e configurare l’estensione di dashboard Einstein Discovery](#Add) in questo argomento. Vedi anche [Requisiti per l’accesso](https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_predictions.htm#Requirem).  
  

![Aggiungere e configurare l’estensione di dashboard Einstein Discovery.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashext_intro_parameters.gif)

Seleziona gli input nei parametri per vedere in che modo tali valori potrebbero influire sulle previsioni

Per maggiori informazioni su Einstein Discovery, consulta [Introduction to Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about.htm&type=5) e [Enhanced Analytics with Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about_analytics.htm&type=5) nella Guida di Salesforce. Puoi anche espandere le tue conoscenze con il percorso [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Nota**: Einstein Discovery in Tableau è basato su [salesforce.com](https://www.salesforce.com/). Consulta il tuo contratto con [salesforce.com](https://www.salesforce.com/) per i termini applicabili.

## Utilizzare l’estensione di dashboard Einstein Discovery

Per esplorare le previsioni in una dashboard che utilizza l’estensione di dashboard Einstein Discovery, seleziona diversi indicatori o valori di parametro nella vista. Le previsioni vengono aggiornate in base ai dati nella selezione.

Potrebbe essere necessario accedere all’account dell’organizzazione Salesforce che ha accesso alla definizione di previsione utilizzata dall’estensione di dashboard.

In Tableau Desktop dovrai accedere al tuo account Salesforce ogni volta che utilizzi l’estensione di dashboard Einstein Discovery. Se Salesforce ti disconnette automaticamente dalla sessione, potrebbe essere necessario ricaricare l’estensione di dashboard (fai clic sulla freccia a discesa dell’oggetto Estensione e quindi seleziona **Ricarica**).

In Tableau Cloud e Tableau Server è necessario accedere una sola volta se le credenziali vengono salvate con le impostazioni dell’account Tableau.

Per maggiori informazioni, consulta [Utilizzare le estensioni delle dashboard](https://help.tableau.com/current/online/it-it/dashboard_extensions.htm) nella Guida di Tableau.

### Come leggere le previsioni di Einstein Discovery

L’estensione di dashboard contiene tre sezioni:

- **Previsione**: il risultato previsto
- **Predittori principali**: condizioni che influiscono sul risultato previsto
- **Come migliorare**: azioni consigliate da intraprendere per migliorare il risultato previsto

  
![Grafico a barre che mostra il numero di ordini in base al livello di servizio del trasportatore, con le previsioni di Einstein Discovery per i dati evidenziate.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_explained_lg.png)

  

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><thead><tr><th>Sezione</th><th>Descrizione</th><th>Esempio</th></tr></thead><tbody><tr><td><p><b>Previsione</b></p><p>La previsione riflette l’obiettivo del caso di utilizzo.</p></td><td><p>L’obiettivo è massimizzare o ridurre al minimo il risultato. Ad esempio, l’obiettivo può essere quello di ridurre al minimo i tempi di spedizione o massimizzare i ricavi medi di vendita per ogni spedizione.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/EDpredictions_outcome.png" alt="Previsione di Einstein Discovery che mostra una probabilità di consegna puntuale del 74% per 165 righe selezionate in una visualizzazione."></p></td></tr><tr><td><p><b>Predittori principali</b></p><p>Condizioni che influenzano in modo più significativo il risultato previsto, in ordine di grandezza decrescente.</p></td><td><p>Una <b>condizione </b>è un valore di dati associato a un campo.</p><p>Un <b>predittore</b> è costituito da una o due condizioni. Se vengono visualizzate due condizioni, queste vengono unite tramite <i>and </i>per rappresentare l’intersezione di tali condizioni.</p><p>Verde (freccia verso l’alto) indica che il predittore migliora il risultato previsto.</p><p>Rosso (freccia verso il basso) indica che il predittore peggiora il risultato previsto.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/EDpredictions_tp.png" alt="Elenco dei migliori predittori fornito da Einstein Discovery."></p></td></tr><tr><td><p><b>Come migliorare</b></p><p>Azioni consigliate che l’utente può intraprendere per migliorare il risultato previsto.</p></td><td><p>I miglioramenti sono associati a fattori su cui gli utenti possono avere il controllo, come il metodo di spedizione o il livello di iscrizione di un abbonato.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/EDpredictions_actions.png" alt="Elenco di azioni suggerite sotto l’intestazione “Come migliorare”."></p></td></tr></tbody></table>

  

## Aggiungere e configurare l’estensione di dashboard Einstein Discovery

Per configurare e utilizzare l’estensione di dashboard Einstein Discovery in Tableau, saranno necessari:

- Accesso a un’organizzazione Salesforce e a Tableau Desktop, Tableau Server o Tableau Cloud.
- Una definizione di previsione di Einstein Discovery distribuita in Salesforce.
- Dati di origine in Tableau con campi che corrispondono ai campi del modello richiesti dalla definizione di previsione di Einstein Discovery.
- Un foglio di lavoro in Tableau contenente i dati di origine per la previsione.
- Ulteriori fogli di lavoro che possono essere utilizzati come filtri nella dashboard.
- L’estensione di dashboard Einstein Discovery in una dashboard.

Per configurare e utilizzare le previsioni di Einstein Discovery in Tableau, tu e chiunque visualizza le previsioni in una cartella di lavoro di Tableau avrete bisogno di determinate licenze, accessi e autorizzazioni in Salesforce e Tableau. Per maggiori informazioni, consulta [Requisiti per l’accesso](https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_predictions.htm#Requirem).

### Preparare il modello e la cartella di lavoro

1. Crea e distribuisci la definizione di previsione di Einstein Discovery che desideri utilizzare. Puoi anche utilizzare una definizione di previsione creata e distribuita da un altro utente. Per maggiori informazioni, consulta [Build, Deploy, and Manage Models](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) nella Guida di Salesforce.
2. Crea una cartella di lavoro di Tableau che utilizza un’origine dati con campi che possono essere mappati a tutti i campi del modello richiesti dalla definizione di previsione di Einstein Discovery.
3. Crea un foglio di lavoro contenente i dati di origine per l’estensione di dashboard.  
      
    Questi dati di origine devono includere tutti i campi richiesti dalla definizione di previsione di Einstein Discovery per prevedere un risultato. Inoltre, i dati di origine devono corrispondere alla granularità prevista dalla definizione di previsione di Einstein Discovery. Ad esempio, se la definizione di previsione prevede le vendite per singolo ordine, i dati di Tableau devono includere campi al livello di dettaglio dei singoli ordini.  
      
    - I **fogli di lavoro** supportano previsioni per più righe di dati (previsioni in blocco). Il foglio di lavoro può contenere i campi necessari negli spazi Righe o Colonne o nelle proprietà della scheda Indicatori. Il foglio di lavoro non sarà visibile nella dashboard: sarà sufficiente una semplice vista. Ad esempio, è possibile creare una tabella di testo.  
          
        ![Tabella che mostra i dati di origine per la consegna del prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_sourcedata_texttable.png)  
          
        Oppure un grafico a barre di base.  
          
        ![Grafico vuoto con un asse orizzontale etichettato “Quantità del contratto annuale”](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_sourcedata_barchart.png)  
          
        Il foglio di lavoro utilizzato come dati di origine per il modello non può superare le 50.000 righe di dati. I campi nella vista non possono essere nomi di misure o valori di misure.
    - I **parametri** supportano le stime a riga singola. Per impostare il foglio di lavoro, mostra i parametri nella vista. Non è necessario aggiungere campi alla vista per questo foglio di lavoro. Ad esempio:  
          
        ![Esempio che mostra i parametri impostati per i dati di origine in un foglio di lavoro.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_paramters.png)
4. Crea uno o più fogli di lavoro con visualizzazioni che puoi impostare su **Usa come filtro** nella dashboard.  
      
    La visualizzazione può utilizzare un sottoinsieme dei campi usati dal modello. Facendo clic sugli indicatori in queste visualizzazioni nella dashboard, verranno aggiornate le previsioni nell’estensione di dashboard.
5. Crea la dashboard. Nella sezione **Oggetti** fai clic su **Mobile**. Nella sezione **Fogli** trascina il foglio di lavoro dei dati di origine nel canvas. Ridimensiona e nascondi il foglio in modo che non venga visualizzato dagli utenti nella dashboard. Trascina nel canvas anche uno o più fogli da utilizzare come filtri nella dashboard.  
      
    ![Esempio di creazione di una dashboard con più fogli.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashbrd_sheets.png)  
      
    Nel menu dell’oggetto Foglio imposta almeno un foglio di lavoro con una visualizzazione su **Usa come filtro**.
    
    ![Un grafico a barre mostra la puntualità di vari fornitori, con l’opzione Usa come filtro evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_useasfilter.png)

### Configurare l’estensione

1. Nella sezione **Oggetti** seleziona **Mobile**, quindi trascina l’oggetto **Estensione** nel canvas della dashboard. In Tableau Exchange seleziona **Einstein Discovery**.  
      
    Accedi al tuo account Salesforce. Dopo aver eseguito l’accesso, viene aperta una pagina Web che richiede se consentire all’account Salesforce di accedere a Tableau. Fai clic su **Consenti** per continuare, quindi chiudi la scheda visualizzata nel browser.  
      
    In Tableau Desktop dovrai accedere al tuo account Salesforce ogni volta che utilizzi l’estensione di dashboard Einstein Discovery. Se Salesforce ti disconnette automaticamente dalla sessione, potrebbe essere necessario ricaricare l’estensione di dashboard (fai clic sulla freccia a discesa dell’oggetto Estensione e quindi seleziona **Ricarica**). Questa impostazione di timeout è configurabile. Per maggiori informazioni, consulta [Edit Session Settings in Profiles](https://help.salesforce.com/articleView?id=sf.users_profiles_session.htm&type=5) nella Guida di Salesforce.  
      
    In Tableau Cloud e Tableau Server è necessario accedere una sola volta se le credenziali vengono salvate con le impostazioni dell’account Tableau.
2. Configura l’estensione di dashboard.  
      
    Per **Definizione di previsione**, fai clic su _Cerca previsioni_, quindi seleziona il nome di un modello di previsione distribuito in Salesforce.  
      
    Seleziona **Foglio di lavoro** o **Parametri** come dati di origine per le previsioni. Foglio di lavoro fornisce previsioni basate su un indicatore selezionato con valori aggregati. I parametri supportano l’analisi predittiva interattiva di simulazione su un singolo insieme di valori di input.  
      
    Per **Foglio di lavoro**, fai clic su **Seleziona un’opzione**, quindi seleziona il nome del foglio di lavoro con i dati di origine. Per **Parametri**, non sono necessarie altre impostazioni.  
      
    ![Modulo per la scelta delle definizioni di previsione e delle origini dati.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_settings1.png)  
      
    Fai clic su **Procedi**.
3. Mappa i campi del modello ai campi del foglio di lavoro. L’estensione mapperà automaticamente i campi in base ai nomi quando possibile.  
      
    Per aggiungere o modificare i mapping, fai clic nella casella di ricerca accanto a un campo di previsione e seleziona un nome dall’elenco dei campi o dei parametri del foglio di lavoro disponibili.  
      
    ![Aggiungi o modifica i mapping facendo clic nella casella di ricerca accanto a un campo di previsione e selezionando un nome dall’elenco dei campi o dei parametri del foglio di lavoro disponibili.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashext_settings2.gif)  
      
    È necessario mappare tutti i campi per passare all’insieme successivo di impostazioni di configurazione. Se non è elencato un campo corrispondente, prova a eseguire questa [procedura di risoluzione dei problemi](#Troubleshooting).  
      
    Fai clic su **Avanti** per continuare.
4. Seleziona le opzioni per la modalità di visualizzazione delle previsioni.  
      
    ![Modulo per configurare le impostazioni di previsione.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_settings3.png)  
      
    **Etichetta previsione**: fai clic sul campo e digita un’etichetta che rappresenti il risultato previsto, ad esempio _Probabilità di consegna puntuale_. Il nome del modello distribuito è visualizzato per impostazione predefinita.  
      
    **Unità punteggio previsione**: digita un simbolo o un testo che indichi l’unità per il punteggio di previsione. Ad esempio, %. Se l’unità deve essere visualizzata prima del punteggio, seleziona **Unità prima del punteggio**. Ad esempio, un simbolo di valuta (ad esempio $) può precedere un importo in valuta.  
      
    **Aggregazione**: specifica la modalità di aggregazione dei record selezionati (**Media**, **Mediana** o **Somma**) nel foglio di lavoro dei dati di origine. Tableau aggrega i dati selezionati in un singolo insieme di valori, che invia alla definizione di previsione di Einstein Discovery come input. La granularità deve corrispondere alla granularità prevista per il modello.  
      
    **Predittori principali**: specifica se visualizzare i predittori principali che influiscono sulla previsione. Puoi anche specificare il numero di predittori principali visualizzati e se mostrare i valori interessati accanto a ciascun predittore.  
      
    **Miglioramenti principali**: specifica se visualizzare informazioni sui modi per migliorare la probabilità del risultato previsto. Puoi anche specificare il numero di miglioramenti visualizzati e se mostrare i valori interessati accanto a ciascun miglioramento. Per **Percentuale soglia di miglioramento**, specifica un numero in percentuale (0-99) per visualizzare i miglioramenti solo se migliorano la previsione di tale percentuale.  
      
    **Mostra avvisi per le previsioni**: specifica se visualizzare avvisi relativi al modello predittivo, ad esempio valori mancanti nei campi obbligatori o valori fuori limite.  
      
    Valuta la possibilità di mostrare tutti gli elementi per iniziare e quindi ottimizza ciò che desideri condividere con i destinatari della dashboard.
5. Fai clic su **Fine**. Tableau invia immediatamente i dati alla definizione di previsione di Einstein Discovery di destinazione, quindi visualizza il risultato.
6. Nella dashboard verifica che almeno un foglio di lavoro sia impostato su **Usa come filtro**. Ogni foglio di lavoro nella dashboard impostato su **Usa come filtro** comunicherà all’estensione di aggiornare le previsioni in base alla selezione corrente.

Testa la dashboard facendo clic e selezionando diversi indicatori e aree nella dashboard (o selezionando valori dei parametri differenti) per visualizzare il risultato previsto da Einstein Discovery per tale sottoinsieme di dati.

![La dashboard visualizza previsioni dinamiche, driver principali e possibili modi per migliorare le previsioni in base a un modello predittivo di Einstein Discovery.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashext_intro.gif)

Salva la cartella di lavoro in Tableau Cloud o Tableau Server. In alternativa, pubblica la dashboard da Tableau Desktop nel sito Tableau Cloud o Tableau Server per condividerla con più persone. Gli utenti Explorer e Viewer che dispongono dell’accesso alla stessa organizzazione Salesforce e di una licenza per Einstein Discovery in Tableau, una licenza per Tableau CRM Plus o una licenza per Einstein Predictions saranno in grado di utilizzare l’estensione.

## Risolvere i problemi relativi al mapping dei campi

Se un campo che prevedi di utilizzare non è presente nell’elenco dei campi disponibili, potrebbe essere necessario controllare il tipo di dati per il campo in Tableau.

Einstein Discovery e Tableau non sempre riconoscono dimensioni, misure e tipi di dati nello stesso modo, pertanto potrebbe essere necessario modificare il tipo di dati e il ruolo (dimensione o misura) nel riquadro Dati del foglio di lavoro, affinché corrispondano all’interpretazione del campo da parte di Einstein Discovery.

1. Chiudi la finestra **Estensione: Einstein Discovery**.
2. Passa al foglio di lavoro dei dati di origine. Nel riquadro Dati modifica il tipo di dati e il ruolo di un campo che presenta problemi in Tableau in modo che corrispondano al tipo di dati e al ruolo del campo di Einstein Discovery nelle impostazioni di mapping. Dopo aver modificato il tipo di dati o il ruolo, sarà necessario sostituire i campi errati nella vista con i campi aggiornati dal riquadro Dati.
3. Nella dashboard fai clic sul menu a discesa per l’estensione, quindi seleziona **Configura**. Passa alle impostazioni di mapping dei campi e seleziona i campi dall’elenco.
4. Se i campi previsti non sono ancora visualizzati nell’elenco, torna al foglio di lavoro dei dati di origine. Rimuovi i campi mancanti per il mapping dalla scheda Indicatori o dagli spazi Righe o Colonne.  
      
    Trascina quindi i campi mancanti dal riquadro Dati in Informazioni nella scheda Indicatori.
5. Ripeti il fase 3 per selezionare i campi per il mapping.