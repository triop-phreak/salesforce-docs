---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27921d4166cfcf492d5bbe1af6d7b16ba84c7b065f8903cc7c6ff46da8215488
title: "Esempio: Aggiungere un parametro alla vista mappa"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/parameters_ex1parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/parameters_ex1parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e00a253e6ab71c0c5900eea5b88f5f205b67eb49002665a109eed5414635e1fa
description: "example: add a parameter to a map view to set a birth rate threshold."
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Esempio: Aggiungere un parametro alla vista mappa

In questo esempio viene utilizzata l’origine dati di esempio Indicatori mondiali per dimostrare quanto segue:

- Procedura per la creazione di una vista mappa che mostri il tasso di natalità per ogni paese del mondo.
- Procedura per la creazione di un campo calcolato che distingua i paesi/le aree geografiche con un basso tasso di natalità da quelli con un alto tasso di natalità.
- Procedura per la creazione e la visualizzazione di un parametro in modo che gli utenti possano impostare la soglia per il basso tasso di natalità a confronto con l’alto tasso di natalità.

## Creare una vista mappa

1. Nel riquadro Dati fai doppio clic su Latitudine e quindi su Longitudine.
    
    Tableau inserisce Longitudine su Colonne, Latitudine su Righe e le mostra su una mappa del mondo.
2. Trascina la dimensione Anno su Filtri.
3. Nella finestra di dialogo Filtro campo \[Anno\], seleziona Anni, quindi fai clic su Avanti:
    
    ![Una finestra di dialogo Filtro campo con un elenco di opzioni per filtrare i dati per anno.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example1.png)
4. Nella finestra di dialogo Filtro \[Anno dell’anno\], seleziona 2012, quindi fai clic su OK:
    
    ![Una finestra di dialogo Filtro con caselle di controllo per selezionare gli anni dal 2002 al 2012.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example2.png)
5. Trascina la dimensione Paese su Dettaglio.
6. Imposta il tipo di indicatori da mappare:
    
    ![Menu a discesa nella scheda Indicatori espanso per mostrare varie opzioni relative al tipo di grafico, con l’opzione Mappa selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/filled_pie1.png)
7. Trascina la misura Tasso di natalità su Etichetta.

Ora disponi di una mappa che mostra i tassi di natalità dei paesi/aree geografiche di tutto il mondo:

![Mappa del mondo con etichette delle percentuali.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example4.png)

Puoi ingrandire la mappa o passare il puntatore per visualizzare un riquadro di informazioni per ogni paese.

## Creare un campo calcolato per impostare una soglia

Successivamente, distinguerai un basso tasso di natalità da un alto tasso di natalità.

1. Dal menu superiore, seleziona Analisi > Crea campo calcolato.
2. Assegna un nome al campo `High Birth Rate` e digita o copia questo calcolo nel campo della formula:
    
    `IF ([Birth Rate]) >= 0.014 THEN "High" ELSE "Low" END`
    
    Il valore 0,014 equivale all’1,4%. L’intervallo dei valori reali che puoi vedere sulla mappa va da meno dell’1% fino a quasi il 5%.
    
    Quando fai clic su OK per applicare e salvare questo calcolo, Tableau lo classifica come dimensione.
3. Trascina Alto tasso di natalità su Colore.
    
    La mappa ora mostra i paesi/aree geografiche a basso tasso di natalità in un colore e i paesi/aree geografiche ad alto tasso di natalità in un altro:
    
    ![Mappa che illustra le variazioni globali nei tassi di natalità.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example6.png)
    
    Tuttavia, la definizione di alto tasso di natalità come qualcosa di uguale o superiore all’1,4% è arbitraria: tale valore è stato scelto perché ha diviso i paesi/aree geografiche del mondo in modo più o meno uniforme.
    
    È invece possibile consentire agli utenti di definire tale soglia oppure concedere loro un controllo che possono usare per vedere come la soglia cambia la mappa. A tale scopo, crei un parametro.
    
    ## Creare un parametro

1. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sul riquadro Dati e seleziona Crea > Parametro.
    
    **Nota**: se fai clic su un campo nel riquadro Dati, alcuni campi potrebbero essere compilati. Puoi modificare i campi secondo necessità.
2. Nella finestra di dialogo Crea parametro, assegna un nome al nuovo parametro `Set Birth Rate` e configura come mostrato di seguito:
    
    ![Un riquadro di modifica dei parametri con opzioni per assegnare un nome al parametro e impostare proprietà e intervalli di valori.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example7.png)
    
    Per informazioni sui campi nella finestra di dialogo Crea parametro, consulta [Creare parametri](https://help.tableau.com/current/public/desktop/it-it/parameters_create.htm).
    
    Poiché il tipo di dati è float, il controllo parametro, quando viene visualizzato nella procedura successiva, sarà sotto forma di dispositivo di scorrimento. Ciò è dovuto al fatto che i valori in virgola mobile sono continui: esistono un numero infinito di valori possibili.
    
    Valore corrente imposta il valore predefinito per il parametro: 0,019% è 1,9%. La sezione Intervallo di valori imposta i valori minimi e massimi e la dimensione del passaggio, ovvero la quantità minima di cui il valore può cambiare.
3. Fai clic su OK.

## Creare e visualizzare il controllo parametro

Ora è necessario collegare il parametro al campo Alto tasso di natalità.

1. Fai clic con il tasto destro del mouse su Alto tasso di natalità nel riquadro Dati e seleziona Modifica.
2. Sostituire il valore 0,014 con codifica fissa nella definizione del campo con il nome del parametro:
    
    `IF ([Birth Rate]) >= [Set Birth Rate] THEN "High" ELSE "Low" END`
    
    Quindi fai clic su OK.
3. Fai clic con il tasto destro del mouse sul parametro Imposta tasso di natalità nel riquadro Dati e seleziona Mostra controllo parametro.

Per impostazione predefinita, il controllo parametro è visualizzato a destra. Ora tu e gli utenti della vista potete aumentare o abbassare questo valore in modo incrementale per vedere come la modifica della definizione di "Alto tasso di natalità" influenza la mappa.

![Una mappa che illustra le varianze globali nei tassi di natalità con una casella di parametro che consente all'utente di visualizzare gli indicatori a un certo livello.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_example8.png)