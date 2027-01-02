---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 098db823349fd401e15d45c5edea6b0426905811505b34528bd44d1351b00b18
title: "Esempio: esplorare l’aspettativa di vita femminile con le funzioni di modellazione predittiva"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/predictions_example.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/predictions_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01b0d353dc3e331059d14324e2636b42ef0b2abe4ffef0d2c09c2ff7ffffb073
description: "example: explore female life expectancy with MODEL_PERCENTILE and MODEL_QUANTILE."
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esempio: esplorare l’aspettativa di vita femminile con le funzioni di modellazione predittiva

In questo esempio viene utilizzata l’origine dati salvata Indicatori mondiali, fornita con Tableau. Useremo le [funzioni di modellazione predittiva](https://help.tableau.com/current/pro/desktop/it-it/predictions_overview.htm) MODEL\_QUANTILE e MODEL\_PERCENTILE per esplorare le relazioni tra la spesa sanitaria pro-capite, l’aspettativa di vita femminile e il tasso di natalità.

Iniziamo con una visualizzazione che confronta la spesa sanitaria di ogni paese con la relativa aspettativa di vita femminile. Per seguire gli esempi e accedere alle viste e alle dashboard preconfigurate, scarica la cartella di lavoro seguente da Tableau Public: [Predictive Modeling of Female Life Expectancy](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictiveModelingofFemaleLifeExpectancy/PercentileStarter).

![grafico a dispersione dell’aspettativa di vita femminile](/tableau/current/it-it/public/desktop/it-it/Img/life-expect1.png)

## Utilizzo di MODEL\_PERCENTILE

Innanzitutto, valuteremo l’aspettativa di vita e le spese sanitarie per tutti gli indicatori visibili. Ciò consentirà a Tableau di creare un modello da tali indicatori e restituire il percentile per ciascuno di essi all’interno del modello.

### Fase 1: creare il calcolo di previsione

Se disponi anche di Tableau Server o Tableau Cloud e desideri eseguire la creazione sul web anziché in Tableau Desktop, pubblica la cartella di lavoro su Tableau Server, quindi fai clic su Cartelle di lavoro, seleziona la cartella di lavoro, quindi alla voce Azioni seleziona Modifica cartella di lavoro.

Dopo aver aperto la cartella di lavoro, verranno visualizzati diversi fogli. Questi fogli verranno utilizzati per creare le tue viste.

1. Nella cartella di lavoro iniziale fai clic sul foglio **Percentile Starter**.
2. Apri il menu Analisi nella parte superiore, quindi seleziona Crea campo calcolato.
3. Nell’editor di calcolo, esegui le seguenti operazioni:

- Assegna al calcolo il nome: **Percentile Expectancy vs Spending**

**Nota:** se stai seguendo gli esempi nella cartella di lavoro iniziale, vedrai nomi diversi per i calcoli utilizzati in questo esempio. In questo modo, potrai assegnare ai campi i nomi indicati nella presente procedura senza creare duplicati. La soluzione può avere nomi diversi, ma le visualizzazioni dovrebbero avere lo stesso aspetto.

- Immetti la seguente formula:
    
    `MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

Questo calcolo utilizza l’aspettativa di vita media come espressione di destinazione e la spesa sanitaria mediana come predittore. In questo caso, abbiamo usato una trasformazione logaritmica sull’asse della spesa sanitaria, così come per il predittore.

**Nota:** poiché questo insieme di dati tende ad avere valori molto grandi, i dati sono stati trasformati utilizzando una [scala logaritmica](https://www.dataclaritycorp.com/the-power-of-logarithmic-scale/), utile per analizzare dati con alcuni valori molto più alti degli altri, in modo da semplificare l’identificazione di tendenze e relazioni nell’insieme di dati.

5. Fai clic su OK.
    
    Il calcolo di previsione verrà aggiunto come campo calcolato nel riquadro Dati.

### Fase 2: aggiungere il calcolo di previsione alla vista

Nella visualizzazione precedente, puoi osservare il confronto tra la spesa sanitaria di ogni paese e la relativa aspettativa di vita femminile, filtrato sul 2012.

Aggiungiamo il calcolo MODEL\_PERCENTILE alla vista e vediamo quali informazioni possiamo ottenere.

1. Trascina **Percentile Expectancy vs Spending** su Colore nella scheda Indicatori.
2. Fai clic sulla freccia a discesa della pillola e seleziona Calcola utilizzando > Paese/area.
3. Fai clic su Colore nella scheda Indicatori, quindi su Modifica colori.

- In Tavolozza seleziona Arancione-blu divergenti.
- Seleziona la casella di controllo Blocchi di colore.
- Seleziona la casella di controllo Invertito.

5. Fai clic su OK.

![grafico che mostra l’aspettativa di vita femminile rispetto alla spesa](/tableau/current/it-it/public/desktop/it-it/Img/life-expect2.png)

Puoi vedere la distribuzione dei paesi in cui l’aspettativa sanitaria è sia superiore che inferiore al previsto in base al livello di spesa. In generale, gli indicatori rosso scuro indicano che l’aspettativa di vita è alta rispetto alla spesa sanitaria, blu scuro significa che l’aspettativa di vita è bassa rispetto alla spesa sanitaria e grigio significa che l’aspettativa di vita è vicina a ciò che il modello si aspetta, in base al livello di spesa sanitaria.

### Fase 3: raggruppare i risultati per colore

Per semplificare l’analisi, è possibile utilizzare il calcolo di previsione all’interno di un nuovo calcolo per raggruppare i risultati. Creeremo gruppi in modo da raggruppare insieme gli indicatori al di sopra del 90° percentile e al di sotto del 10° percentile, quelli nell’intervallo 80°-90° percentile e nell’intervallo 10°-20° percentile e così via. Evidenzieremo anche gli indicatori con un valore Null e li risolveremo in un secondo momento usando l’altra funzione di modellazione predittiva, MODEL\_QUANTILE.

1. Nell’editor di calcolo, esegui le seguenti operazioni:

- Assegna al calcolo il nome: **Percentile by Color.**
- Immetti la seguente formula:
    
    `IF   ISNULL([Percentile Expectancy vs Spending])   THEN "Null"   ELSEIF [Percentile Expectancy vs Spending] >=0.9 OR   [Percentile Expectancy vs Spending] <=0.1   THEN "<10th & >90th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.8 OR   [Percentile Expectancy vs Spending] <=0.2   THEN "<20th & >80th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.7 OR   [Percentile Expectancy vs Spending] <=0.3   THEN "<30th & >70th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.6 OR   [Percentile Expectancy vs Spending] <=0.4   THEN "<40th & >60th percentile"   ELSE "50th percentile +-10"   END`

3. Aggiungi il nuovo calcolo in Colore nella scheda Indicatori.
4. Fai clic sulla freccia a discesa della pillola e seleziona Calcola utilizzando > Paese/area.
5. Fai clic su Colore nella scheda Indicatori, quindi su Modifica colori.

- Regola i colori per visualizzare meglio la tendenza. In questo caso, usiamo la tavolozza di colori Semaforo e selezioniamo il grigio per i valori Null.

7. Fai clic su OK.
    
    ![grafico che mostra i risultati raggruppati per colore](/tableau/current/it-it/public/desktop/it-it/Img/life-expect-fix1.png)
    
    Guardando l’indicatore arancione nell’angolo, puoi notare che gli Stati Uniti spendono 8.895 dollari per ogni donna, per un’aspettativa di vita di 81 anni. Spostandoti lungo l’asse X a sinistra, puoi vedere che altri paesi spendono meno e hanno la stessa aspettativa di vita.
    
    Il modello valuta la forza della relazione in ogni punto, con gli Stati Uniti vicini all’estremità superiore dell’intervallo previsto del modello.

### Fase 4: confrontare l’aspettativa di vita con il tasso di natalità

Diamo un’occhiata a una visualizzazione che confronta l’aspettativa di vita femminile con il tasso di natalità. Puoi notare che esiste una correlazione negativa tra i tassi di natalità e l’aspettativa di vita femminile. Tuttavia, ciò non significa che tassi di natalità più elevati causino una minore aspettativa di vita femminile. Ci sono probabilmente fattori aggiuntivi che influenzano sia i tassi di natalità che l’aspettativa di vita femminile che non sono visibili in questa vista dei dati. Aggiungiamo il modello e vediamo dove il modello si aspetta che l’aspettativa di vita femminile sia superiore o inferiore date le spese sanitarie.

![aspettativa di vita per tasso di natalità](/tableau/current/it-it/public/desktop/it-it/Img/birth-rate1.png)

1. Nel foglio **Birth Rate**, aggiungi il calcolo di previsione **Percentile by Color** a Colore nella scheda Indicatori per inserirlo nella vista.
2. Fai clic sulla freccia a discesa della pillola e seleziona Calcola utilizzando > Paese/area.
3. Fai clic su Colore nella scheda Indicatori, quindi su Modifica colori. Modifica i colori come prima, utilizzando la tavolozza Semaforo e il grigio per i valori Null.
4. Fai clic su OK.
    
    ![grafico incentrato sui risultati in Albania e Armenia](/tableau/current/it-it/public/desktop/it-it/Img/birth-rate2.png)
    
    Ora i dati sono molto più distribuiti. La fascia rossa nell’angolo inferiore destro è dove l’aspettativa di vita è più bassa, ma il tasso di natalità è più alto, e la spesa sanitaria rispetto all’aspettativa di vita è bassa. Individuando i due indicatori rossi nel quadrante in alto a sinistra, che riguardano l’Albania e l’Armenia, noterai che entrambi i paesi hanno un’elevata aspettativa di vita femminile, tassi di natalità più bassi e basse spese sanitarie.
    
    Come puoi vedere, siamo stati in grado di utilizzare MODEL\_PERCENTILE per identificare che questi due paesi sono outlier: anche se entrambi hanno una spesa sanitaria relativamente bassa, hanno comunque aspettative di vita relativamente elevate, nel contesto del tasso di natalità.
    
    ![informazioni che mostrano che l’Albania ha un’aspettativa di vita elevata anche con una spesa sanitaria bassa](/tableau/current/it-it/public/desktop/it-it/Img/birth-rate3.png)

Ora vedremo come utilizzare l’altra funzione di modellazione predittiva, MODEL\_QUANTILE, per continuare l’analisi.

## Utilizzo di MODEL\_QUANTILE

La funzione MODEL\_QUANTILE viene utilizzata per generare previsioni numeriche, dato un percentile di destinazione, un’espressione di destinazione e predittori. È l’inversa di MODEL\_PERCENTILE.

Ricordiamo che abbiamo diversi valori Null nei nostri risultati, il che significa che alcuni paesi non hanno dati sulla spesa sanitaria. Useremo MODEL\_QUANTILE per stimare i valori mancanti.

### Fase 1: creare i calcoli di previsione

Abbiamo utilizzato questo calcolo:

`MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

In primo luogo, vogliamo invertire questa funzione al fine di ottenere una previsione per la spesa sanitaria basata sull’aspettativa di vita femminile.

1. Nella cartella di lavoro iniziale fai clic sul foglio **Quantile Starter**.
2. Apri il menu Analisi nella parte superiore, quindi seleziona Crea campo calcolato.
3. Nell’editor di calcolo, esegui le seguenti operazioni:
    
    - Assegna al calcolo il nome: **Quantile of Life Expectancy vs Spending**
    - Immetti la seguente formula:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female])))`
        
        Esaminiamo questo calcolo per comprenderlo meglio:
        
        - Iniziamo con MODEL\_QUANTILE, dove il primo argomento è 0,5, che specifica quale percentile prevedere.
        - L’espressione di destinazione è la spesa sanitaria mediana pro-capite.
        - Il predittore è l’aspettativa di vita media femminile.
        - Inoltre, abbiamo racchiuso la funzione all’interno di una funzione POWER per convertire l’espressione di destinazione, sottoposta a trasformazione logaritmica, in dollari.
4. Fai clic su OK.
    
    Il calcolo di previsione verrà aggiunto come campo calcolato nel riquadro Dati.

### Fase 2: aggiungere il calcolo di previsione alla vista

1. Trascina Quantile of Life Expectancy vs Spending su Informazioni nella scheda Indicatori.
2. Fai clic sulla freccia a discesa della pillola e seleziona Calcola utilizzando > Paese/area.
3. Fai clic su Informazioni nella scheda Indicatori e aggiungi una riga per la previsione MODEL\_QUANTILE:
    
    - Assegna alla riga delle informazioni il nome: **Predicted Health Spend from Female Life Expectancy:**
    
    - Fai clic su Inserisci e seleziona il calcolo per verificare che il riquadro delle informazioni mostri dinamicamente la previsione univoca dell’indicatore durante l’interazione con la visualizzazione.
4. Fai clic su OK.
    
    ![informazioni per l’Indonesia](/tableau/current/it-it/public/desktop/it-it/Img/quantile1.png)

Al momento il calcolo MODEL\_QUANTILE ha un solo predittore: l’aspettativa di vita femminile. Spostandoti da sinistra a destra, visualizzando le informazioni per gli indicatori con la stessa aspettativa di vita, puoi notare che ognuno ha la stessa spesa sanitaria prevista. La spesa sanitaria prevista per l’Indonesia in base all’aspettativa di vita è di 336 dollari, ma lo è anche per le Fiji, l’Egitto e altri paesi che hanno la stessa aspettativa di vita femminile.

Ciò è dovuto al fatto che il modello fornisce la stessa spesa stimata per ogni indicatore. Poiché stiamo usando un solo predittore (l’aspettativa di vita femminile), il modello restituisce gli stessi risultati per tutti gli indicatori in cui il predittore ha lo stesso valore. Puoi aggiungere più sfumature al modello aggiungendo predittori.

### Fase 3: aggiungere una previsione con un secondo predittore

Durante la creazione delle previsioni, è necessario considerare quali campi saranno buoni predittori per i valori di destinazione e includerli nei calcoli. Puoi combinare un numero illimitato di dimensioni e misure. Ad esempio, potremmo aggiungere il PIL, la popolazione e altri campi come predittori per migliorare le nostre previsioni. In questo caso, aggiungiamo la regione.

1. Nell’editor di calcolo, esegui le seguenti operazioni:
    
    - Assegna al calcolo il nome: **Quantile Spend vs Expectancy & Region**
    - Immetti la formula seguente, che corrisponde al calcolo precedente, ma aggiunge la regione come predittore:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female]), ATTR([Region])))`
2. Fai clic su OK.
3. Aggiungi quindi il nuovo calcolo in Informazioni nella scheda Indicatori.
4. Fai clic su Informazioni e aggiungi un’altra riga per descrivere la nuova previsione, ad esempio **Predicted Health Spend from Female Life Expectancy & Region:**.
    
    ![informazioni per l’Indonesia](/tableau/current/it-it/public/desktop/it-it/Img/quantile2.png)
    
    Ora il riquadro delle informazioni mostra entrambe le previsioni.

### Fase 4: confrontare i valori effettivi con quelli previsti

Come passaggio finale dell’analisi, puoi anche creare calcoli di previsione che combinano i valori effettivi e quelli previsti. Nel nostro esempio, visualizzeremo le spese sanitarie effettive, se disponibili, e le spese stimate dove non sono disponibili.

1. Nell’editor di calcolo, esegui le seguenti operazioni:
    
    - Assegna al calcolo il nome: **Health Spend Actual vs Prediction Value**
    - Immetti la formula seguente, che restituirà il valore numerico della previsione:
        
        `ROUND(IFNULL(AVG([Health Exp/Capita]),[Quantile_HE/Cap_LEF,Region]),0)`
2. Fai clic su OK.
3. Crea un altro calcolo come indicato di seguito:
    
    - Assegna al calcolo il nome: **Health Spend Actual vs Prediction Tag**
    - Immetti la formula seguente, che sarà utilizzata come etichetta per il calcolo precedente:
        
        `STR(IF ISNULL(AVG([Health Exp/Capita])) THEN "(Estimate)" ELSE "(Actual)" END)`
4. Fai clic su OK.
5. Aggiungi quindi entrambi i calcoli in Informazioni nella scheda Indicatori.
6. Fai clic su Informazioni e aggiungi un’altra riga per descrivere i nuovi calcoli:
    
    - **Per Capita Health Expenditure (Actual or Estimated):**
    
    - Inserisci i nuovi calcoli, uno dopo l’altro.
7. Fai clic su OK.
    
    ![informazioni per Bermuda](/tableau/current/it-it/public/desktop/it-it/Img/quantile-estimated.png)
    
    Ora, quando interagisci con la visualizzazione, puoi vedere la spesa sanitaria pro-capite di ogni paese o visualizzare una stima se il valore effettivo mancava dai dati (Null).
    
    In questo modo, è possibile utilizzare le funzioni di modellazione predittiva in Tableau per ottenere informazioni dettagliate sui dati.