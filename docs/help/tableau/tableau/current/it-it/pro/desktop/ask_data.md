---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 651541f89581bf7e386caca9194d4b8a7ef1168ec2b92baacd7a51cfe7bdbd68
title: Creare automaticamente le viste con Chiedilo ai dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e4cd2080fdf1435d5ff5c8601b723da1cb8a6400503d80213882d252eba17d2
description: Importanti modifiche relative a Chiedilo ai dati e Metriche
products:
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare automaticamente le viste con Chiedilo ai dati

**Importanti modifiche relative a Chiedilo ai dati e Metriche**

Le funzionalità Chiedilo ai dati e Metriche di Tableau sono state ritirate in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau AI e Tableau Pulse stanno ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-gpt).

Chiedilo ai dati ti consente di digitare una domanda nel linguaggio comune e di ottenere una risposta in modo immediato, direttamente in Tableau. Le risposte vengono fornite sotto forma di visualizzazioni automatiche dei dati, senza la necessità di trascinare manualmente i campi o comprendere le sfumature della struttura dei tuoi dati.

Chiedilo ai dati ti permette di porre domande sofisticate in modo naturale, con il supporto di concetti analitici chiave come le serie temporali e l’analisi spaziale e la comprensione di frasi colloquiali come "l’anno scorso", "il primo" e "il più popolare".  
  
![Creare una visualizzazione utilizzando Chiedilo ai dati](/tableau/current/it-it/pro/desktop/it-it/Img/askdata_1.gif)  

## Passaggio alle lenti di Chiedilo ai dati

Prima di poter eseguire query su un’origine dati con Chiedilo ai dati, [un autore di Tableau deve creare una lente](https://help.tableau.com/current/pro/desktop/it-it/ask_data_lenses.htm) che specifichi il sottoinsieme di campi dati utilizzati dalla lente.

In Tableau, puoi accedere a una lente di Chiedilo ai dati nelle seguenti posizioni:

- Nella pagina Tutte le lenti nel livello superiore del tuo sito di Tableau Cloud o Tableau Server.
    
    ![Le lenti di analisi Campagne pubblicitarie e Analisi spedizioni per Chiedilo ai dati.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_all_lenses.png)
- Nella scheda Chiedilo ai dati per un’origine dati per cui sono state create lenti.
    
    ![Viene visualizzata la pagina Origine dati Superstore con evidenziate tre opzioni di lenti connesse.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_connected_lenses.png)
- In un oggetto Chiedilo ai dati in una dashboard.
    
    ![Una dashboard con una mappa, un grafico a dispersione e un elenco di classificazione dei clienti.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_in_dashboard.png)

## Chiedilo ai dati dalla pagina di una lente o da un oggetto dashboard

### Passare a una lente e ottenere maggiori informazioni sui relativi dati

1. Passa a una lente tramite la pagina Tutte le lenti per il tuo sito Tableau, la scheda Chiedilo ai dati per un’origine dati o un oggetto Chiedilo ai dati in una dashboard.
2. (Facoltativo) In Visualizzazioni consigliate fai clic su una voce per visualizzare rapidamente le visualizzazioni create dall’autore della lente per la tua organizzazione.
    
    Se i suggerimenti non soddisfano le tue attuali esigenze di analisi dei dati, [crea una query](#Build) per formulare la tua domanda.
3. Nel riquadro Dati a sinistra passa brevemente il puntatore del mouse su ogni campo per saperne di più sui dati che contiene.
    
    ![Visualizzazione con la stringa Paese evidenziata nel riquadro laterale e i dettagli per Paese mostrati, tra cui il numero di valori Paese univoci e un elenco di nomi Paese.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_tooltip.png)
    
    In un oggetto dashboard più stretto, il riquadro Dati potrebbe essere nascosto, ma puoi visualizzare le stesse informazioni facendo clic sul menu a discesa Campi.
    
    ![Una dashboard con il menu Campi evidenziato.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_dashboard_fields.png)

### Creare query inserendo del testo

1. Digita nella casella Cerca campi o valori per creare una visualizzazione.
    
    ![Campo di ricerca per aggiungere campi o valori a una visualizzazione.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_ask_textbox.png)
2. Durante la digitazione, Chiedilo ai dati esegue una ricerca in campi dati, funzioni e valori stringa e visualizza i risultati in un elenco a discesa. Fai clic sugli elementi nell’elenco per aggiungerli alla voce corrente, visualizzata sopra la casella di ricerca. Per creare automaticamente una visualizzazione utilizzando la voce corrente, premi INVIO in qualsiasi momento.
    
    ![L'interfaccia utente di Chiedilo ai dati per la ricerca, con il menu a discesa di riempimento automatico visualizzato](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_entity_search.png)
    
    Modifica di una query tramite una ricerca di campi e funzioni analitiche
    
    A. Voce corrente B. Filtri correnti C. Casella di ricerca D. Campi restituiti E. Funzioni analitiche restituite F. Valori dei campi restituiti

### Creare delle query aggiungendo frasi suggerite

Tableau suggerirà delle frasi in base alle domande più comuni poste nel tuo obiettivo e da altri nella tua organizzazione. Quando apri l’obiettivo, noterai dei suggerimenti che ti aiuteranno a ottenere risposte rapide alle domande più comuni.

Puoi aggiungere questi suggerimenti alla tua query facendo clic su di essi. Quando aggiungi delle frasi alla tua query, i suggerimenti si aggiornano dinamicamente con frasi più pertinenti. La vista si costruisce automaticamente con ogni selezione.  
  
![Creare una visualizzazione utilizzando Chiedilo ai dati](/tableau/current/it-it/pro/desktop/it-it/Img/askdata_2.gif)  

### Creare delle query aggiungendo campi e filtri

1. Fai clic su Aggiungi campo o Aggiungi filtro.
    
    ![Phrase Builder di Chiedilo ai dati con le opzioni Aggiungi campo e Aggiungi filtro evidenziate.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_click_phrasebuilder.png)
2. Fai clic sul campo desiderato. Per restringere un lungo elenco, digita prima nella casella Cerca campi.
    
    ![Phrase Builder di Chiedilo ai dati con la misura Vendite selezionata per la visualizzazione.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_click_phrasebuilder_2.png)
3. Imposta eventuali opzioni secondarie, come il tipo di aggregazione per un campo numerico o il raggruppamento per i campi stringa e data.
4. Per aggiungere più campi o filtri, fai clic sul segno più.
    
    ![Phrase Builder di Chiedilo ai dati con l'icona più evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_click_phrasebuilder_3.png)

### Visualizzare come vengono applicati gli elementi della query

Per visualizzare come vengono applicati gli elementi della query, passa il puntatore del mouse sopra di essi nella casella di testo o nell’interpretazione al di sopra. Le parole che non vengono utilizzate sono visualizzate in grigio, aiutandoti a riformulare la query in modo più chiaro per Chiedilo ai dati.

![Mapping di Chiedilo ai dati.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_mapping.gif)

## Riformulare la domanda

Puoi riformulare le domande facendo clic sulle opzioni, i campi dati e i filtri nell’interfaccia utente.

### Cambiare il tipo di vista

Se la vista predefinita non mostra completamente i dati, fai clic sul menu in alto a destra e scegli tra questi tipi di viste supportati:

- Grafico a barre
- Barra di Gantt
- Mappa termica
- Istogramma
- Grafico a linee
- Mappa
- Grafico a torta
- Dispersione
- Grafico a barre in pila
- Tabella di testo
- Grafico ad albero

![Una visualizzazione di una mappa degli Stati Uniti mostra il profitto medio per città e un menu a discesa è evidenziato per mostrare le seguenti opzioni per modificare il tipo di visualizzazione: mappa, grafico a barre, tabella di testo, barre in pila, mappa termica e diagramma ad albero.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_viz_change.png)

**Nota:** per creare automaticamente determinati tipi di vista, Chiedilo ai dati a volte aggiunge campi come "Numero di record” alle tue voci.

### Modificare campi, filtri e dati visualizzati

Chiedilo ai dati offre diversi modi per definire la visualizzazione dei valori dei campi.

- Per cambiare i campi utilizzati per gli assi verticale e orizzontale, fai clic sul pulsante Scambia assi ![Pulsante Scambia assi.](/tableau/current/it-it/pro/desktop/it-it/Img/environ_swap.png) a sinistra del menu di selezione della visualizzazione:
    
    ![L'icona di scambio degli assi.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_swap_axes_context.png)
- Per modificare un campo, prima fai clic su di esso nella voce della query, quindi fai clic sul nome del campo sottostante. Per modificare i campi utilizzati nei calcoli delle differenze, consulta [Confrontare le differenze nel tempo](#Compare).
    
    ![È evidenziata la misura delle emissioni di CO2.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_change_field.png)
- Per modificare il tipo di aggregazione o di raggruppamento di un campo (ad esempio, da media a somma), fai clic sul nome del campo nella casella di testo, quindi scegli un’aggregazione o un raggruppamento differente.
    
    ![Opzioni di selezione del metodo di aggregazione visualizzate per somma, media o mediana con la media selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_aggtype_short.png)
- Per i filtri categorici, fai clic sui valori (come "escludi Stati Uniti" nell’esempio seguente) per modificare valori specifici o inserire parametri jolly.
    
    ![Regolazione del filtro Chiedilo ai dati mostrata escludendo il valore di un paese.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_adjust_filter.png)
- Per regolare un intervallo numerico, fai clic sulle parole "alta" o "economico".
    
    ![Regolazione del filtro Chiedilo dati mostrata con le opzioni di regolazione dell'intervallo di profitto.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_adjust_range.png)
- Per eliminare un campo o un filtro, passa il puntatore del mouse sull’elemento e fai clic sulla X.

### Regolare i filtri data

Per regolare un filtro date, fai clic sulle parole "scorso" o "precedente". Fai quindi clic su una delle seguenti opzioni:

- Date specifiche per inserire un periodo di tempo o un valore di data specifico
- Date relative per visualizzare un intervallo di date relativamente al giorno corrente
- Intervallo di date per immettere punti di inizio e di fine specifici

Date specifiche offre alcune opzioni particolari nel menu Dettagli data:

- Le opzioni Periodo di tempo mostrano un singolo intervallo di date continuo
- Le opzioni Valore della data mostrano intervalli che possono ripetersi in più periodi di tempo. Ad esempio, per visualizzare le prestazioni di vendita combinate per il primo trimestre su più anni, in Valore della data scegli Trimestri.

![Una finestra di dialogo per filtrare le date per date specifiche. ](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_specific_date.png)

## Confrontare le differenze nel tempo

Chiedilo ai dati ti consente di confrontare periodi di tempo con frasi come "base annua" o "base trimestrale". I risultati appaiono come calcoli tabella di differenza o di differenza percentuale nelle cartelle di lavoro salvate da Chiedilo ai dati.

![Grafico lineare che mostra la differenza rispetto all’anno precedente nella somma delle vendite rispetto alla data dell'ordine, con evidenziata la differenza rispetto all’anno precedente.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_yoy.png)

Nella casella di testo fai clic su un calcolo di differenza per scegliere altri campi, metodi di aggregazione e periodi di tempo.

![Una finestra di dialogo mostra le opzioni per calcolare la differenza tra le vendite medie rispetto alla data dell'ordine o della spedizione.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_yoy_revise.png)

## Applicare calcoli semplici

Chiedilo ai dati supporta calcoli semplici tra due misure, applicabili con i simboli sottostanti:

+ somma le misure

\- ne calcola la differenza

\* le moltiplica

/ le divide

Nelle cartelle di lavoro salvate da Chiedilo ai dati, questi calcoli non diventano campi calcolati, ma calcoli ad hoc negli spazi Colonne, Righe o Indicatori. Per maggiori informazioni,consulta [Calcoli ad hoc](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_adhoc.htm).

![Una visualizzazione con l'opzione di calcolo Chiedilo ai dati evidenziata che mostra un'equazione in cui la somma del profitto viene divisa per la somma delle vendite.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_calculations.png)

## Aggiungere fogli con altre viste

Per creare rapidamente più visualizzazioni diverse da una lente, aggiungi fogli in Chiedilo ai dati.

In fondo alla pagina Web, esegui una delle seguenti operazioni:

- Fai clic sull’icona Aggiungi foglio a destra dei fogli con nome.
    
    ![Schede Foglio denominate Foglio 1 e Foglio 2, con un pulsante per aggiungere un nuovo foglio.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_sheets.png)
- Fai clic con il pulsante destro del mouse sul nome di un foglio e scegli Duplica o Elimina.
    
    Per rinominare i fogli di Chiedilo ai dati, salvali in una nuova cartella di lavoro.

## Condividere le visualizzazioni di Chiedilo ai dati tramite e-mail, Slack o un collegamento

Puoi condividere rapidamente le visualizzazioni di Chiedilo ai dati con chiunque abbia accesso a una lente.

1. Nell’angolo superiore destro del browser fai clic sull’icona Condividi.
    
    ![Icona Condividi](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_link.png)
2. Effettua una delle seguenti operazioni:

- Per condividere la visualizzazione tramite e-mail o Slack, inserisci gli specifici nomi utente nella casella di testo. L’integrazione per l’e-mail e Slack deve essere precedentemente configurata dall’amministratore di Tableau.
- Per copiare un URL da incollare in e-mail personalizzate e altri messaggi, fai clic su Copia collegamento.

**Suggerimento:** per trovare le notifiche di Slack, consulta [Ricevere notifiche, cercare e condividere utilizzando l’app Tableau per Slack](https://help.tableau.com/current/pro/desktop/it-it/slack_tableau.htm).

## Inviare feedback al proprietario della lente

Se hai domande sulla struttura di una lente o su come utilizzarla al meglio con Chiedilo ai dati, puoi inviare feedback direttamente all’autore. Questa opzione è abilitata per impostazione predefinita, ma gli autori della lente possono disabilitarla.

1. A sinistra della casella della query per Chiedilo ai dati, fai clic sull’icona Suggerimenti su Chiedilo ai dati.
    
    ![Passando il puntatore del mouse sull'icona delle informazioni vengono visualizzate le informazioni Suggerimenti su Chiedilo ai dati.](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_tips_button.png)
2. Nella parte inferiore della finestra di dialogo dei suggerimenti fai clic su Contatta l’autore della lente.

## Suggerimenti per le query

Mentre strutturi le domande per Chiedilo ai dati, applica questi suggerimenti per ottenere risultati migliori.

- **Utilizza parole chiave**: ad esempio, invece di "Voglio vedere tutti i paesi in cui si trovano questi aeroporti", prova "per aeroporto e paese".
- **Utilizza il testo esatto per nomi di campi e valori** - Ad esempio, se la lente include i campi Codice aeroporto, Nome aeroporto e Regione aeroporto, specificali per nome.
- **Visualizza un elenco con classificazione**: Chiedilo ai dati mappa i termini come "migliore" e "peggiore" rispettivamente a Top 1 e Bottom 1. Se desideri vedere delle classificazioni più ampie, utilizza invece "alto" e "basso". Ad esempio, immetti "case con prezzi di vendita bassi".
- **Calcoli tabella di query**: nelle espressioni di query per i campi di calcolo tabella, tieni presente che non è possibile filtrare, limitare o includere "differenza su base annua".
- **Racchiudi tra virgolette i valori insolitamente lunghi** - Se desideri analizzare valori di campi lunghi che contengono ritorni a capo, tabulazioni o più di dieci parole, racchiudili tra virgolette. Per migliorare le prestazioni, Chiedilo ai dati non indicizza campi di tale lunghezza o qualsiasi elemento oltre i primi 200.000 valori di campo univoci.

## Altri articoli in questa sezione