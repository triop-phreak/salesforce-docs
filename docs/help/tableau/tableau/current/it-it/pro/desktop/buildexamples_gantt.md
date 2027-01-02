---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e91e1fbccaef1bfff2b2e161ff9a43f2caf1395c639dd5301230789e80413f5
title: Crea un diagramma di Gantt
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3de3aff89fc8857c75726bae34c661fee4ef02c3c9afcc4a42c985b5d4c9168
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Crea un diagramma di Gantt

Utilizza i diagrammi di Gantt per visualizzare la durata degli eventi o delle attività.

In un diagramma di Gantt, ogni indicatore separato (generalmente una barra) mostra una durata. Ad esempio, puoi utilizzare un diagramma di Gantt per visualizzare il tempo medio di consegna di una gamma di prodotti.

Gli elementi fondamentali per la creazione di un diagramma di Gantt sono i seguenti:

- **Tipo di indicatore**: Automatico o Barra di Gantt. Per maggiori informazioni sul tipo di indicatore della barra di Gantt, vedi [Indicatore a barre di Gantt](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_marktypes.htm#GanttBarMark).
- **Spazio Colonne**: Campo Data o Ora (misura continua)
- **Spazio Righe**: Dimensioni
- **Misura**: Misura continua

Per creare un diagramma di Gantt che mostra quanti giorni trascorrono in media tra la data dell’ordine e la data di spedizione, procedi nel seguente modo:

1. Connettiti all’origine dati **Esempio - Supermercato**. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Data ordine su Colonne. Tableau aggrega le date in base all’anno e crea le intestazioni di colonna con etichette per gli anni.
3. Nello spazio Colonne, fai clic sulla freccia a discesa Anno (Data ordine), quindi seleziona Numero settimana.
    
    ![Menu di scelta rapida Dimensione.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_5.png)
    
    Le intestazioni delle colonne cambiano. Le settimane singole sono indicate da indicatori di graduazione in quanto ci sono 208 settimane in un periodo di quattro anni, troppe per essere mostrate come etichette nella vista.
    
    ![Un diagramma di Gantt che mostra la settimana della data dell'ordine.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_6.png)
4. Trascina le dimensioni Sottocategoria e Modalità di spedizione nello spazio Righe. Rilascia la Modalità di spedizione a destra della Sottocategoria. In questo modo viene creata una gerarchia nidificata a due livelli lungo l’asse sinistro.
    
    ![Un diagramma di Gantt che mostra la distribuzione della modalità spedizione per sottocategoria nel tempo.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_7_762x466.png)

Successivamente, misureremo gli indicatori in base alla lunghezza dell’intervallo tra la data dell’ordine e la data di spedizione. A tale scopo, crea un campo calcolato per l’acquisizione dell’intervallo.

1. Nel menu della barra degli strumenti, fai clic su Analisi > Crea campo calcolato. Inoltre, puoi fare clic con il pulsante destro del mouse (control-clic sul Mac) su un qualsiasi campo del riquadro Dati e selezionare Crea \> Campo calcolato.
2. Nella finestra di dialogo del calcolo, assegna il nome OrderUntilShip al campo calcolato.
3. Nella casella Formula inserisci la seguente formula, quindi fai clic su OK:
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    La formula crea una misura personalizzata che acquisisce la differenza in giorni tra i valori Data ordine e Data spedizione.
4. Trascina la misura OrderUntilShip su Dimensione sulla scheda Indicatori.

L’aggregazione predefinita per OrderUntilShip è Somma, ma in questo caso ha più senso il valore della media.

1. Fai clic con il pulsante destro del mouse (control-clic su Mac) sul campo SOMMA(OrderUntilShip) sulla scheda Indicatori, quindi seleziona Misura(Somma) \> Media.
    
    ![Un menu di scelta rapida di campo che modifica la misura da Somma a Media.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_9.png)

La vista si sta presentando bene. Ma ci sono troppi indicatori schiacciati nella vista.

![Un diagramma di Gantt che visualizza le date degli ordini in base alla sottocategoria e alla modalità spedizione.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_10.png)

Possiamo rendere i dati più leggibili filtrandoli in una finestra più piccola.

1. Tieni premuto il tasto Ctrl (Option su Mac) e trascina il campo Settimana(Data ordine) dal ripiano Colonne al ripiano Filtro.
    
    Tenendo premuto il tasto Ctrl (oppure Option su Mac), comunichi a Tableau che desideri copiare il campo nella nuova posizione con tutte le personalizzazioni aggiunte, senza rimuoverlo dalla posizione precedente.
2. Nella finestra di dialogo Campo filtro, seleziona Intervallo di date, quindi fai clic su Avanti.
3. Imposta l’intervallo di tempo su tre mesi, ad esempio dal 01/01/2021 al 31/03/2021, quindi fai clic su OK.
    
    Può essere difficile ottenere la data esatta utilizzando i cursori, ma puoi immettere facilmente i numeri desiderati direttamente nelle caselle di data oppure utilizzare il calendario per selezionare le date.
    
    ![Una finestra di dialogo del filtro data che consente di filtrare in base a intervallo di date, data di inizio, data di fine o filtri di date speciali.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_1.png)
4. Trascina la dimensione Modalità di spedizione su Colore nella scheda Indicatori. Ora la tua vista mostra tutte le informazioni relative al ritardo tra i tempi di ordine e i tempi di consegna.
    
    ![Un diagramma di Gantt che illustra il volume delle spedizioni in base alla modalità spedizione e alla sottocategoria.](/tableau/current/it-it/pro/desktop/it-it/Img/gantt_13.png)
    
    Ad esempio, puoi vedere quali modalità di spedizione sono più soggette a tempi di ritardo più lunghi, se i tempi di ritardo variano in base alla categoria e se i tempi di ritardo sono costanti.

**Nota:** se pubblichi questa vista su Tableau Server, puoi includere filtri che consentono agli utenti di interagire con la vista variando la finestra temporale o filtrando varie sottocategorie o modalità di spedizione. Per maggiori informazioni, consulta [Pubblicare origini dati e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_overview.htm).