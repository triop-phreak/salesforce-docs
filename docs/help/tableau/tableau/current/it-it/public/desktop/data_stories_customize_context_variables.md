---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e41f634762acf96d881333af4f551639585dc915c3ba74694cae4274190debe
title: "Personalizzare la storia basata sui dati di Tableau: variabili di contesto"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_customize_context_variables.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_customize_context_variables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 643853a2cab86a45e521be0b0d0b4b85f8ea4e8e23b4cebfa3b3ce3baf62760d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Personalizzare la storia basata sui dati di Tableau: variabili di contesto

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Le variabili di contesto sono funzioni a cui possono fare riferimento altre funzioni. In altre parole, puoi usare le variabili di contesto per nidificare funzioni all’interno di altre funzioni.

Dopo aver definito la variabile di contesto, questa appare come una funzione che puoi utilizzare durante l’aggiunta di nuove funzioni alla storia basata sui dati di Tableau.

**Nota:** puoi impostare più variabili di contesto per ogni frase personalizzata, ma devi definire ciascuna variabile di contesto separatamente per ogni parte di contenuto personalizzato.

## Impostare una variabile di contesto

1. Nella storia basata sui dati fai clic su Modifica per aprire la finestra di dialogo Modifica.
2. Fai clic su Aggiungi elemento personalizzato.
3. Fai clic sul menu sul lato destro della casella del contenuto personalizzato e seleziona Imposta contesto.  
      
    ![Finestra di dialogo Modifica storia in cui è selezionata una frase della storia, in modo da aprire il menu. L’opzione "Imposta contesto" è evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_set.png)
4. Fai clic su Aggiungi contesto.
5. Assegna un nome alla variabile di contesto, quindi fai clic su Imposta funzione.
6. Definisci la tua funzione personalizzata e scegli una dimensione.  
      
    ![Un campo aperto per denominare una variabile di contesto, il pulsante "Aggiungi contesto" e i campi per definire la funzione personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_add.png)
7. Fai clic su Aggiungi alla sezione.
8. Fai nuovamente clic sulla frase in cui hai impostato la variabile di contesto.
9. Segui le fasi per [Aggiungere funzioni](https://help.tableau.com/current/public/desktop/it-it/data_stories_customize.htm#Add).  
      
    ![Viene aperta la finestra di dialogo della funzione e nel campo per la definizione della funzione personalizzata sono elencate le opzioni del contesto personalizzato.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_shows.png)

A questo punto, la variabile di contesto è elencata come opzione nell’elenco a discesa Valore dimensione quando aggiungi la funzione.  

## Quando utilizzare una variabile di contesto: fare riferimento a due o più misure  

Supponiamo che desideri fare riferimento a due o più misure in una frase analitica nella tua storia basata sui dati. Senza una variabile di contesto, possiamo scrivere una frase per una sola misura alla volta. Se tuttavia utilizziamo una variabile di contesto, possiamo fare riferimento a più misure in una frase.  

Per impostare le frasi di riferimento con una variabile di contesto, la storia basata sui dati deve avere:

> - 1 dimensione
> - 2 o più misure

1. Nella storia basata sui dati fai clic su Modifica per aprire la finestra di dialogo Modifica.
2. Fai clic su Aggiungi elemento personalizzato.
3. Fai clic sul menu sul lato destro della casella del contenuto personalizzato e seleziona Imposta contesto.
4. Fai clic su Aggiungi contesto.
5. Assegna un nome alla variabile di contesto, quindi fai clic su Imposta funzione.
6. Definisci la tua funzione personalizzata e scegli una dimensione.
7. Fai clic su Aggiungi alla sezione.  
      
    ![Immagine che mostra una variabile di contesto con una funzione definita di ordinamento decrescente etichetta, misura di SUM(PIL), rango 1 e dimensione del paese/area](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_setfuction.png)
8. Fai nuovamente clic sulla frase in cui hai impostato la variabile di contesto.
9. Aggiungi la prima funzione e compila i campi richiesti. In questo esempio, abbiamo selezionato DimensionValueLabel, quindi Paese/Area da Dimension, quindi il Paese con il PIL più alto (la nostra variabile di contesto) da Dimension Value.  
      
    ![Viene aperta la finestra di dialogo della funzione e vengono selezionate le opzioni elencate nella fase 9.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_custom_context_func1.png)

1. Fai clic su Aggiungi alla sezione.
2. Aggiungi la seconda funzione e compila i campi richiesti. In questo esempio, abbiamo selezionato Valore, quindi Paese/Area da Dimension, SUM(Lending Interest) da Measure e il paese con il PIL più alto (la nostra variabile di contesto) da Dimension Value.  
      
    ![Viene aperta la finestra di dialogo della funzione e vengono selezionate le opzioni elencate nella fase 10.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_custom_context_func2.png)

1. Fai clic su Aggiungi alla sezione.
2. Fai clic su Salva.

La tua storia basata sui dati scrive una frase che ci fornisce un’idea di una misura secondaria (Lending Interest) per il paese a cui siamo interessati (il paese con il PIL più alto).  
  
![Immagine che mostra una frase resa nella storia basata sui dati che afferma che gli Stati Uniti hanno l’AVG (PIL) più alto e un interesse di prestito di $ 0,7 miliardi in questo set di dati.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_sentence.png)  

## Quando utilizzare una variabile di contesto: analisi periodo su periodo

Una variabile di contesto è utile quando desideri analizzare le prestazioni in due diversi periodi nella tua storia basata sui dati. Puoi creare una frase personalizzata che esegua la scrittura su una misura visualizzata nella sezione di drill-down e la confronti con periodi diversi ad esempio anno su anno o mese su mese.  

Per impostare un’analisi periodo su periodo, la storia basata sui dati deve avere:

> - 2 dimensioni: 1 dimensione del periodo di tempo (primaria) e 1 dimensione non del periodo di tempo (secondaria)
> - 1-3 misure

1. Crea la storia basata sui dati.
2. Nella finestra di dialogo Campi verifica che la dimensione del periodo di tempo sia ordinata, quindi fai clic su Avanti.
3. Nella finestra di dialogo Storia seleziona Continuo e fai clic su Fine.
4. Apri la finestra di dialogo Modifica e seleziona Aggiungi elemento personalizzato nella prima area di drill-down.
5. Crea due variabili di contesto che rappresentino i periodi di tempo. Ad esempio, "Trimestre attuale" e "Trimestre precedente".  
      
    ![Immagine che mostra due variabili di contesto impostate, una per un trimestre in corso e una per un trimestre precedente](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_quarters.png)
6. Crea una frase per l’_aumento_ aggiungendo il testo e funzioni personalizzate. Il contenuto di questa frase ha come risultato "\[CurrentDimensionValueLabel\] è aumentato del \[X%\] nel corso del trimestre".
7. Digita la funzione seguita dalla parola "aumentato" nella casella di testo personalizzata.
8. Aggiungi la funzione che restituisce la variazione percentuale della misurazione durante il periodo di tempo.  
      
    ![Viene aperta la finestra di dialogo della funzione e vengono selezionate le opzioni elencate nelle fasi da 1 a 8.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_increased.png)
9. Fai clic su Aggiungi alla sezione.
10. [Duplicare i contenuti personalizzati](https://help.tableau.com/current/public/desktop/it-it/data_stories_customize.htm#Duplicat) e crea una versione per la _riduzione_ sostituendo la parola "aumentato" con "diminuito". Le funzioni rimangono le stesse.  
      
    ![Finestra di dialogo Modifica storia in cui è selezionata una frase della storia, in modo da aprire il menu. L’opzione "Duplica" è evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_duplicate.png)
11. [Aggiungere condizioni](https://help.tableau.com/current/public/desktop/it-it/data_stories_customize.htm#Add2) per ogni frase in modo che ne venga scritta solo una, a seconda dei dati.  
      
    ![Viene aperta la finestra di dialogo della condizione e viene inserito il contenuto personalizzato per l’aumento rispetto al trimestre precedente.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_addcondition.png)
12. Per la frase relativa all’_aumento_, imposta le condizioni in base al seguente esempio:

> Argomento sinistro = funzione Valore
> 
> Dimensione = Trimestre(DataOrdine). Seleziona la dimensione per il periodo di tempo
> 
> Misura = SUM(Totale ordini). Seleziona la misura che hai utilizzato per il calcolo
> 
> Valore della dimensione = Trimestre corrente. Una delle variabili di contesto
> 
> Filtro valore dimensione = valore dell’area geografica corrente (dinamico). Questa è la variabile di contesto preimpostata
> 
> Argomento centrale = > (maggiore di)
> 
> Argomento destro = funzione Valore
> 
> Dimensione = Trimestre(DataOrdine). Seleziona la dimensione per il periodo di tempo
> 
> Misura = Totale(Totale ordini). Seleziona la misura che hai utilizzato per il calcolo
> 
> Valore dimensione = trimestre precedente. Una delle variabili di contesto
> 
> Filtro valore dimensione = valore dell’area geografica corrente (dinamico). Questa è la variabile di contesto preimpostata  
>   
> ![Viene aperta la finestra di dialogo della condizione e viene immesso il contenuto personalizzato come descritto nella fase 12.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_context_period_analysis.png)  

1. Per la frase relativa alla _riduzione_, imposta le stesse condizioni, ma sostituisci il segno > (maggiore di) con il segno < (minore di). Gli argomenti di destra e di sinistra rimangono gli stessi.
2. Fai clic su Salva e la storia basata sui dati scriverà una frase che include informazioni dettagliate relative all’analisi dei due periodi di tempo.