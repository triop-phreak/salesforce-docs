---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 524fbf1857bf8eb397c554c98ec06572d4c8f1e329f838faf789f2cfbe815973
title: Miglioramenti dell’accessibilità aggiunti per versione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/it-it/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51903fc2a91b4bfe4531926e09fd7f59e380879e7196ca6ceab27e315a832d7d
description: "Nota: per visualizzare tutte le funzionalità aggiunte da Tableau per versione, utilizza Tableau Release Navigator"
---
[Passa al contenuto principale](#main-content)

# Miglioramenti dell’accessibilità aggiunti per versione

> [!TIP]
> 
> **Nota**: per visualizzare tutte le funzionalità aggiunte da Tableau per versione, utilizza [Tableau Release Navigator.](https://help.tableau.com/current/tableau/it-it/whatsnew_all.htm)

## Miglioramenti dell’accessibilità aggiunti in Tableau 2026.3

### Ampliamento dei temi controllati dall’utente Viewer

I temi controllati dall’utente Viewer sono stati ampliati per includere le visualizzazioni.Gli utenti Viewer possono scegliere tra la modalità chiara e quella scura, con le visualizzazioni che si adattano automaticamente alla versione in modalità scura dei colori scelti dall’autore.

### Creazione di dashboard accessibili

Gli autori possono ora spostarsi tra i contenitori e posizionare gli elementi del canvas utilizzando una nuova griglia alfanumerica progettata per le tecnologie assistive.Questo aggiornamento consente agli utenti di utilità per la lettura dello schermo di comprendere il layout spaziale e tenere traccia delle modifiche al canvas in tempo reale.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2026.2

### Temi controllati dall’utente Viewer

I clienti possono scegliere se mostrare il portale di visualizzazione di Tableau in modalità scura o chiara.Questo primo punto di rilascio riguarda esclusivamente le aree della barra degli strumenti e di navigazione.

### Ampliamento delle funzionalità per la creazione di visualizzazioni accessibili

Nell’esperienza di creazione di visualizzazioni, gli autori possono utilizzare un menu di scelta rapida su ciascun elemento nel riquadro di creazione della dashboard per spostare gli elementi nel canvas senza utilizzare il mouse.Con questo aggiornamento viene aggiunto il supporto per ulteriori destinazioni di rilascio in tutto il canvas della dashboard.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2026.1

### Creazione di visualizzazioni accessibili

Gli autori ora possono creare visualizzazioni basate sul Web e organizzare i campi utilizzando solo una tastiera e un’utilità per la lettura dello schermo.Questo aggiornamento crea un’esperienza di accessibilità coerente per i nostri clienti, consentendo agli utenti di generare informazioni dettagliate senza la necessità di un mouse.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2025.3

### Testo alternativo per i filtri

Gli autori possono fornire agli utenti che utilizzano utilità per la lettura dello schermo il contesto sugli elementi modificati da un filtro in una dashboard o in una visualizzazione.

Per aggiungere il testo alternativo a un filtro:

1. Dalla barra degli strumenti seleziona Foglio di lavoro, quindi Accessibilità.
2. Dal menu a discesa Filtro testo alternativo seleziona il filtro desiderato.
3. Immetti il testo alternativo nella casella fornita.
4. Seleziona OK.

### Selezione dell’annuncio dell’utilità per la lettura dello schermo

Gli autori di Tableau Cloud, Tableau Server e Tableau Public ora possono personalizzare il modo in cui le tecnologie assistive annunciano gli indicatori in una visualizzazione.Possono scegliere di utilizzare i metadati o le informazioni degli indicatori per questi annunci.Per impostazione predefinita, le utilità per la lettura dello schermo annunciano i metadati degli indicatori. Abbiamo operato questa scelta perché non tutte le visualizzazioni includono informazioni.

Per selezionare le informazioni degli indicatori per gli annunci dell’utilità per la lettura dello schermo:

1. Dalla barra degli strumenti seleziona Foglio di lavoro, quindi Accessibilità.
2. Seleziona la casella Utilizza le informazioni dell’indicatore per il testo alternativo sugli indicatori.
3. Seleziona OK.  
      
    ![Finestra di dialogo Accessibilità con callout per l’aggiunta di testo alternativo per i filtri (1) e l’utilizzo delle informazioni degli indicatori per il testo alternativo sugli indicatori (2).](/tableau/current/it-it/tableau/it-it/Img/alt_text_for_filters.png)  
    (1) Usa il testo alternativo per i filtri.
    
    (2) Modifica la selezione dell’annuncio dell’utilità per la lettura dello schermo.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2025.1

### Eseguire azioni nelle visualizzazioni

Gli utenti possono ora conservare, escludere e ordinare i dati in un riquadro delle informazioni.Possono anche selezionare ed evidenziare gli indicatori in una visualizzazione senza utilizzare il mouse.

La possibilità di eseguire azioni in una visualizzazione senza l’uso del mouse consente a più persone di esplorare e comprendere i dati, nonché di intervenirvi.Utilizzando i tasti BARRA SPAZIATRICE, INVIO e FRECCIA puoi mantenere, escludere ed evidenziare indicatori specifici.  
  
![Utilizzo di una tastiera per spostarsi in un indicatore in cui è possibile scegliere se mantenere solo o escludere un indicatore.](/tableau/current/it-it/tableau/it-it/Img/access_actions.png)  
  

### Accessibilità per il modello di dati

Con questo aggiornamento, gli utenti possono utilizzare la tastiera per spostarsi tra le tabelle e i campi correlati nel modello di dati con i tasti FRECCIA e il tasto TAB.Un’utilità per la lettura dello schermo leggerà le informazioni nel riquadro delle informazioni e le informazioni sulle tabelle selezionate.Nel caso delle relazioni, l’utilità per la lettura dello schermo fornirà il contesto.Indicherà le tabelle a cui passare, in base all’origine tabella della relazione.  
  
![Utilizzo di una tastiera per spostarsi tra tabelle e campi in un modello di dati con relazioni di Tableau.](/tableau/current/it-it/tableau/it-it/Img/access_data_model.png)  
  

### Impostazioni di accessibilità: personalizzazione dell’eliminazione automatica degli avvisi informativi

Per impostazione predefinita, gli avvisi utilizzati per fornire informazioni non critiche vengono eliminati automaticamente dopo 5 secondi.Con questo aggiornamento, puoi modificare l’impostazione per aumentare il tempo necessario per eliminare o meno automaticamente gli avvisi non critici.  
  
![Impostazione di accessibilità in Tableau Cloud che consente all’utente di scegliere di non eliminare automaticamente gli avvisi non critici.](/tableau/current/it-it/tableau/it-it/Img/access_settings.png)  
  

- Per modificare questa impostazione, vai a Impostazioni account in Tableau Cloud.
- Seleziona la scheda Impostazioni e passa alla sezione Accessibilità.
- Seleziona o deseleziona la casella per eliminare automaticamente gli avvisi non critici.
- Utilizza i tasti FRECCIA per aumentare o diminuire il tempo necessario per l’eliminazione degli avvisi non critici.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2024.3

### Navigazione Viz: tutti i tipi di visualizzazione online

Gli utenti possono ora spostarsi tra gli indicatori in tutti i tipi di visualizzazione online su Tableau Cloud utilizzando una tastiera e altre tecnologie assistive.

Per attivare l’esperienza, passa a una visualizzazione e premi INVIO.

1. Seleziona di nuovo INVIO per spostarti tra gli indicatori.
2. Usa i tasti FRECCIA per spostarti tra intestazioni, colonne e righe.

Se la visualizzazione ha un doppio asse oppure è un grafico a dispersione o una mappa, viene visualizzata un’ulteriore funzionalità di navigazione.Utilizza i tasti freccia per spostare il focus su un gruppo di indicatori e seleziona INVIO per spostarti tra gli indicatori nel gruppo.

1. Per uscire dalla tabella di testo, premi ESC.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2024.2

### Navigazione Viz: tutte le visualizzazioni lineari

Gli utenti possono ora utilizzare la tastiera per spostarsi tra gli indicatori in alcune visualizzazioni, inclusi grafici a barre e a linee, grafici combinati, mappe termiche e così via.Le visualizzazioni non incluse sono i grafici a dispersione e le mappe.Un cliente che utilizza un'utilità per la lettura dello schermo sentirà il contenuto di ogni informazione.

Le visualizzazioni lineari seguono un ordine di lettura naturale, come un grafico a linee.  
  
![Una visualizzazione lineare di un grafico a linee.](/tableau/current/it-it/tableau/it-it/Img/linegraph.png)

Le visualizzazioni non lineari non seguono un ordine di lettura naturale, come un grafico a dispersione.  
  
![Una visualizzazione non lineare di un grafico a dispersione.](/tableau/current/it-it/tableau/it-it/Img/scatterplot.png)  

Per attivare l’esperienza, è sufficiente accedere a una tabella di testo.

1. Seleziona INVIO per accedere alla visualizzazione.
2. Seleziona di nuovo INVIO per spostarti tra gli indicatori.
3. Da lì, utilizza i tasti FRECCIA per spostarti tra colonne, righe e intestazioni.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2024.1

### Navigazione nella visualizzazione: tabelle di testo

Gli utenti possono ora utilizzare solo la tastiera e la tecnologia assistiva per spostarsi tra gli indicatori di una tabella di testo.Un cliente che utilizza un'utilità per la lettura dello schermo sentirà il contenuto di ogni informazione.

Per attivare l’esperienza, è sufficiente accedere a una tabella di testo.

1. Seleziona INVIO per accedere alla visualizzazione.
2. Seleziona di nuovo INVIO per spostarti tra gli indicatori.
3. Da lì, utilizza i tasti FRECCIA per spostarti tra colonne, righe e intestazioni.

Abbiamo aggiornato l’esperienza Visualizza dati, che ora può essere aperta premendo MAIUSC+INVIO.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2023.3

### Testo alternativo modificabile

Gli utenti hanno ora tre punti di accesso per modificare il testo alternativo "alt text" su Cloud e Server.Oltre al foglio di lavoro e alla Guida ai dati, è disponibile un menu contestuale di visualizzazione su una dashboard.  
  
![Un menu contestuale di visualizzazione a cui si accede da una dashboard con la voce di menu Accessibilità selezionata.](/tableau/current/it-it/tableau/it-it/Img/accessibility_dashboardcontext.png)

Questa funzionalità è ora disponibile su Tableau Desktop e include tutti e tre i punti di accesso.

Il testo alternativo ha effetto solo sulle visualizzazioni renderizzate online.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2023.2

### Miglioramenti dell’accessibilità delle schede

I metadati dei contenuti sono stati spostati in un widget popover per renderli più facili da scoprire.È stata inoltre aggiunta la navigazione completa con tastiera (incluse le azioni di selezione e batch) alla visualizzazione griglia.Queste azioni sono ora disponibili nel browser mobile.È stato corretto l’indicatore dello stato attivo per consentire ai clienti di spostarsi in modo sicuro tra i contenuti.

### Testo alternativo modificabile

Gli utenti possono ora modificare il testo alternativo generato automaticamente o "alt text" su Tableau Cloud e Server.A tale scopo possono accedere alla Guida ai dati e al menu Foglio di lavoro.  
  
![Finestra di dialogo Modifica testo alternativo accessibile tramite la Guida ai dati.](/tableau/current/it-it/tableau/it-it/Img/accessibility_alttext.png)

## Miglioramenti dell’accessibilità aggiunti in Tableau 2023.1

### Testo alternativo generato automaticamente

Le visualizzazioni ora generano automaticamente testo alternativo per i clienti che utilizzano utilità per la lettura dello schermo.Il testo alternativo viene generato da una formula che include il titolo, il tipo di visualizzazione e informazioni su colonne e righe.

### Navigazione delle funzionalità a sinistra

È stata rimossa la duplicazione delle etichette e aggiunto il contesto.

## Miglioramenti dell’accessibilità aggiunti in Tableau 2022.4

### Collegamenti alle immagini di anteprima

Gli URL complessi sulle immagini di anteprima delle schede sono stati sostituiti con il nome del contenuto.Ad esempio, invece di leggere "https://help.tableau.com/current/pro/desktop/it-it/accessibility\_dashboards.htm", l'utilità per la lettura dello schermo leggerà "Creare dashboard accessibili".

## Miglioramenti dell’accessibilità aggiunti in Tableau 2021.3

### Ordine della navigazione con tastiera

È stata aggiornata la navigazione predefinita per le visualizzazioni, in modo che in genere si sposti da sinistra a destra e dall’alto verso il basso.Inoltre è stata aggiunta una procedura manuale per aggiornare l'ordine delle schede.Per istruzioni, consultare questo documento di guida.

### Tavolozze di colori ad alto contrasto

Sono state aggiunte tavolozze di colori ad alto contrasto per le visualizzazioni.  
  
![Finestra di dialogo Modifica colori con la tavolozza Daltonici selezionata.](/tableau/current/it-it/tableau/it-it/Img/access_colorblindpalette.png)