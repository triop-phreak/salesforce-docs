---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acff22fb4ae10e59fc27912504ad7cebafb7949dd9ddb363f94b00883ed765ea
title: "Fase 4: Esplorare i dati a livello geografico"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c771d65cf71e5087cfb9fba4c67a404a284824da754baaf37b546fac5fc6062e
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Passa al contenuto principale](#main-content)

# Fase 4: Esplorare i dati a livello geografico

Hai creato un’ottima vista che ti consente di esaminare le vendite e i profitti per prodotto su diversi anni. Dopo aver esaminato le vendite e la redditività dei prodotti nel Sud, decidi di cercare trend o modelli in questa regione.

Dato che si tratta di dati geografici (il campo Regione), puoi scegliere di creare una vista mappa. Le viste mappa sono ideali per visualizzare e analizzare questo tipo di informazioni. Inoltre, sono davvero fantastiche!

In questo esempio, Tableau ha già assegnato i ruoli geografici appropriati ai campi Paese, Stato/Regione, Città e CAP. Il motivo è che ognuno di questi campi conteneva dati geografici. Puoi iniziare a lavorare creando subito la vista mappa.

Per saperne di più: quali sono i ruoli geografici

Tableau riconosce molti dati geografici comuni, come i nomi di stato e di città. Quando Tableau riconosce questo tipo di dati, assegna automaticamente ruoli geografici appropriati ai campi, che diventano quindi campi geografici.

I campi geografici hanno icone a forma di globo ![Icona a forma di globo che identifica i campi di dati geografici](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Explore16_24x13.png) accanto al riquadro **Dati**. Se a un campo viene assegnato un ruolo geografico, Tableau crea automaticamente una vista mappa quando aggiungi il campo a **Dettagli** nella scheda Indicatori. Ne riparleremo più avanti.

Se Tableau non riconosce i tuoi dati come dati geografici, puoi assegnare manualmente un ruolo geografico a ciascuno dei campi pertinenti.

Sono diversi i ruoli geografici che puoi scegliere:

- Aeroporto
- Prefisso telefonico (Stati Uniti)
- CBSA/MSA (Stati Uniti)
- Città
- Distretto congressuale (Stati Uniti)
- Paese/Area
- Provincia
- NUTS Europa
- Stato/regione
- CAP

  
![Immagine dell’assegnazione manuale di ruoli geografici ai campi](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Explore1.png)

## Creare una vista mappa

Inizia con un nuovo foglio di lavoro.

1. Fai clic sull’icona **Nuovo foglio di lavoro** in basso nell’area di lavoro.

![Evidenziazione dell’icona Nuovo foglio di lavoro](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_explore17.png)

Tableau mantiene il foglio di lavoro precedente e ne crea uno nuovo, in modo che tu possa continuare a esplorare i dati senza perdere il lavoro fatto.

4. Nel riquadro **Dati** fai doppio clic su **Stato/Regione** per aggiungerlo a **Dettagli** nella scheda Indicatori.

Hai creato una vista mappa!

![Mappa simboli del Canada e degli Stati Uniti continentali](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_explore3.png)

Per saperne di più: fare doppio clic per aggiungere i campi geografici

Puoi fare doppio clic sui campi per aggiungerli subito alla vista. Quando fai doppio clic su un campo geografico, viene aggiunto automaticamente a Dettagli nella scheda Indicatori e viene creata una vista mappa con indicatori per ogni posizione elencata nel campo.

Dato che Tableau sa già che i nomi degli stati sono dati geografici e che la dimensione **Stato/Regione** è assegnata al ruolo geografico Stato/Regione, crea automaticamente una vista mappa.

Nell’origine dati è presente un indicatore per ognuno dei 48 stati contigui e delle province canadesi (purtroppo, Alaska e Hawaii non sono presenti nell’origine dati, quindi non vengono rappresentati sulla mappa).

Tieni presente che anche il campo **Paese** viene aggiunto alla vista. Il motivo è che i campi geografici in Esempio - Supermercato fanno parte di una gerarchia. Livelli superiori nella gerarchia possono essere aggiunti automaticamente come livello di dettaglio.

Inoltre, i campi Latitudine e Longitudine generati vengono aggiunti agli spazi Colonne e Righe. Puoi pensare ad essi come campi X e Y. Sono essenziali ogni volta che vuoi creare una vista mappa, in quanto a ogni posizione nei dati viene assegnato un valore latitudinale e longitudinale. Talvolta questi campi vengono generati da Tableau a partire da campi geografici presenti nei tuoi dati. In alternativa, i dati possono contenere propri valori di latitudine e longitudine. Puoi trovare risorse per saperne di più nella Biblioteca didattica.

Disporre di un’ottima mappa focalizzata sugli stati USA e sulle provincie canadesi contigui è una cosa, ma tu volevi vedere cosa accade nel Sud, ricordi?

13. Trascina **Regione** sullo spazio **Filtri**, quindi escludile fino a lasciare solo il **Sud**. La vista mappa ingrandisce la regione Sud e mostra un indicatore per ogni stato (11 in totale).

Ora vuoi vedere dati più dettagliati per questa regione, pertanto inizi a trascinare altri campi sulla scheda Indicatori:

15. Trascina la misura **Vendite** su **Colore** nella scheda Indicatori.
    
    ![Mappa di 11 stati meridionali degli Stati Uniti colorati in varie gradazioni di blu](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_explore2.png)

La vista viene aggiornata automaticamente in una mappa colorata: il colore di ogni stato si basa sulle vendite totali. Poiché stai esplorando le vendite di prodotti, desideri che le vendite vengano visualizzate in USD. Fai clic sul campo **SUM(Vendite)** nella scheda **Indicatori** e seleziona **Formato**. Per Numeri, seleziona **Valuta**.

Ogni volta che aggiungi una misura continua che contiene numeri positivi (come le vendite) a Colore nella scheda Indicatori, la mappa colorata diventa blu. I valori negativi vengono assegnati in arancione.

Talvolta potresti non volere che la mappa sia blu. Magari preferisci il colore verde o non trovi il colore blu appropriato per i tuoi dati, ad esempio nel caso di incendi o traffico. Potrebbe causare confusione!

Non ti preoccupare: puoi modificare la tavolozza come hai fatto prima.

20. Fai clic su **Colore** nella scheda Indicatori e seleziona **Modifica colori**.

In questo esempio, vuoi vedere quali stati ottengono buone prestazioni e quali stati registrano risultati scarsi in relazione alle vendite.

22. Nell’elenco a discesa Tavolozza seleziona **Arancione-blu divergenti** e chiudi la finestra di dialogo. Questo consente di vedere rapidamente gli stati con prestazioni basse e quelli con prestazioni elevate.

La tua vista si aggiorna per assumere un aspetto simile a questo:

![Una mappa con colori blu-arancione divergenti basata sulle vendite totali per lo stato](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Explore5.png)

Ma aspetta. C’è così tanto arancione! Cosa è successo?

I dati sono accurati e _tecnicamente_ puoi confrontare gli stati con prestazioni basse e quelli con prestazioni elevate, ma è davvero tutto qui?

Le vendite in questi stati arancio sono davvero così terribili o in Florida ci sono semplicemente più persone che acquistano i tuoi prodotti? Forse hai negozi più piccoli o in numero inferiore negli stati mostrati in arancione. Oppure la densità della popolazione è maggiore negli stati in blu, quindi sono di più le persone che possono acquistare i tuoi articoli.

In entrambi i casi, non puoi mostrare questa vista al tuo capo perché non hai la certezza che i dati stiano fornendo una storia utile.

29. Fai clic sull’icona **Annulla** ![Icona freccia a sinistra.](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Explore22.png) nella barra degli strumenti per tornare alla vista blu.

Il problema del colore persiste ancora. Sembra tutto troppo elegante: questo è il problema!

A colpo d’occhio, sembra che la Florida abbia le prestazioni migliori. Se passi il puntatore sul suo indicatore, mostra un totale di 89.474 $ in vendite, rispetto alla Carolina del Sud, che ha solo 8.482 $ ad esempio. Tuttavia, qualche stato del Sud è risultato _redditizio_?

32. Trascina **Profitto** su **Colore** nella scheda Indicatori per verificare se puoi rispondere a questa domanda.

![Una mappa con colori blu-arancione divergenti basata sui profitti totali per lo stato](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Explore6.png)

Adesso va meglio! Dato che il profitto spesso è costituito da valori positivi e negativi, Tableau seleziona automaticamente la tavolozza Arancione-blu divergenti per mostrare rapidamente gli stati con un profitto negativo e quelli con un profitto positivo.

È ora chiaro che Tennessee, Carolina del Nord e Florida hanno un profitto negativo, anche se sembrava che andassero bene, anzi alla grande, nelle vendite. Ma perché? Risponderemo a questa domanda nel prossimo passaggio.

Controlla il tuo lavoro! Guarda la dimostrazione per "Creare una vista mappa"

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

Continua con [Fase 5: Eseguire il drill down nei dettagli](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-drilldown.htm).