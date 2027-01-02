---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f92320f795e3eef934f7e1e2d3638070f6bc87c195e6f6a369631aa86e7f0b
title: "Fase 6: Creare una dashboard per mostrare le informazioni"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 487f14c20e38d5010f9cbc6eb416c6c449722c1dac83666496184c0658ef0112
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Passa al contenuto principale](#main-content)

# Fase 6: Creare una dashboard per mostrare le informazioni

Hai creato quattro fogli di lavoro che stanno fornendo informazioni importanti che il tuo capo deve conoscere.Ora hai bisogno di un modo per mostrare i profitti negativi in Tennessee, North Carolina e Florida e spiegare alcuni dei motivi per cui i profitti sono bassi.

A tale scopo, puoi utilizzare le dashboard per visualizzare più fogli di lavoro contemporaneamente e, se lo desideri, farli interagire.

Per le risorse e i video correlati, consulta [Creazione di dashboard in Tableau Desktop](https://www.tableau.com/it-it/node/106947?playlist=509089) (in inglese).

## Configurare la dashboard

Vuoi evidenziare che determinati articoli venduti in alcuni posti non danno grandi risultati.La vista del grafico a barre del profitto e la vista mappa mostrano chiaramente questo aspetto.

1. Fai clic sul pulsante **Nuova dashboard**.
    
    ![Icona Nuova dashboard](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Build1.png)
2. Nel riquadro **Dashboard** a sinistra verranno visualizzati i fogli che hai creato.Trascina **Vendite nel Sud** nella dashboard vuota.
3. Trascina **Mappa profitti** sulla dashboard e rilasciala sopra la vista Vendite nel Sud.

La dashboard viene aggiornata nel seguente modo:

![Una dashboard con i fogli Mappa profitti e Vendite nel Sud](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Build2.png)

Ora puoi visualizzare entrambe le viste contemporaneamente.

Tuttavia, il grafico a barre è un po' schiacciato e questo non aiuta il tuo capo a comprendere i dati.

## Organizzare la dashboard

Non è facile vedere i dettagli per ogni articolo in **Sottocategoria** dal grafico a barre Vendite nel Sud.

La risoluzione di questo problema offrirà maggiore spazio per fornire le informazioni necessarie.

1. In Vendite nel Sud fai clic con il pulsante destro del mouse su un valore nell’intestazione colonna **Categoria** e deseleziona **Mostra intestazione**.
    
    ![Menu con Mostra intestazione selezionato](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Build3.png)
2. In Vendite nel Sud fai clic con il pulsante destro del mouse sull’intestazione Data ordine/Sottocategoria e seleziona Nascondi etichette di campo per colonne.
    
    ![Menu per le etichette di campo per le colonne](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_build4.png)
    
    In questo modo hai nascosto le informazioni non necessarie dalla dashboard mantenendo la suddivisione dei dati.Lo spazio extra semplifica la visualizzazione dei dati nella dashboard, ma possiamo migliorare ulteriormente le cose.
3. Fai clic con il pulsante destro del mouse sul titolo **Mappa profitti** e seleziona **Nascondi titolo**.
    
    Il titolo Mappa profitti viene nascosto dalla dashboard, liberando ulteriore spazio.
4. Ripeti questo passaggio per il titolo della vista **Vendite nel Sud**.
5. Ogni volta che estraevi un foglio, venivano estratti anche i relativi filtri.Questo significa che vengono visualizzati filtri duplicati.Seleziona la prima scheda filtro **Sottocategoria** a destra nella vista e fai clic sull’icona **Rimuovi**![Icona Rimuovi dalla dashboard](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_build5.png) in alto nella scheda.
6. Ripeti questo passaggio per la seconda scheda filtro **Sottocategoria** e una delle schede filtro **Anno della data ordine**.
7. Fai clic sulla **legenda dei colori Profitti** e trascinala da destra a sotto Vendite nel Sud.
8. Infine, seleziona il filtro **Anno della data ordine** rimanente, fai clic sulla relativa freccia rivolta verso il basso, quindi seleziona **Mobile**.Spostalo sullo spazio bianco nella vista mappa.In questo esempio, è inserita solo la East Coast, nell’oceano Atlantico.

Prova a selezionare anni diversi nel filtro Anno della data ordine.I dati vengono filtrati rapidamente per mostrare che le prestazioni dello stato variano di anno in anno.È utile, ma potrebbe essere semplificato ancora per il confronto.

10. Fai clic sulla freccia rivolta verso il basso nel filtro **Anno della data ordine** e seleziona **Valore singolo (dispositivo di scorrimento)**.

La tua vista si aggiorna per assumere un aspetto simile a questo:

![Una dashboard con i fogli Mappa profitti e Vendite nel Sud con meno intestazioni di colonna e filtri](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_build6.png)

Per saperne di più: differenziare gli oggetti mobili e quelli affiancati in una dashboard

Gli oggetti di una dashboard possono essere impostati come **Affiancato** o **Mobile**.

Gli elementi affiancati vengono ridimensionati automaticamente all’area in cui li trascini. Gli elementi mobili possono essere spostati e ridimensionati liberamente dagli altri oggetti della dashboard.Se vuoi, puoi utilizzare sia elementi mobili che affiancati nella stessa dashboard.

**Scopri di più sull’organizzazione della dashboard** nella Biblioteca didattica (nel menu in alto).

Adesso la dashboard ha un bell’aspetto.Ora puoi confrontare facilmente profitti e vendite per anno.Non è molto diverso dalle immagini in una presentazione, ma stai utilizzando Tableau.Rendiamo la dashboard più coinvolgente.

Controlla il tuo lavoro!Guarda la dimostrazione per "Organizzare la dashboard"

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Aggiungere interattività

Non sarebbe magnifico se potessi vedere quali sottocategorie sono redditizie in specifici stati?

1. Seleziona **Mappa profitti** nella dashboard e fai clic sull’icona **Usa come filtro**![Icona Usa come filtro](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_build7.png) nell’angolo superiore destro.
2. Seleziona uno stato all’interno della regione Sud della mappa.
    
    Il grafico a barre Vendite nel Sud viene aggiornato automaticamente per mostrare solo le vendite della sottocategoria nello stato selezionato.Puoi vedere subito quali sono le sottocategorie redditizie.
3. Fai clic su un’area della mappa diversa dagli stati del Sud colorati per cancellare la selezione.

Puoi anche consentire agli utenti di vedere le modifiche nei profitti in base alla data dell’ordine.

5. Seleziona il filtro **Anno della data ordine**, fai clic sulla freccia rivolta verso il basso e seleziona **Applica a fogli di lavoro** > **Tutti quelli che usano questa origine dati**.

Scopri le prestazioni degli stati per anno con la tua nuova dashboard interattiva!

Controlla il tuo lavoro!Guarda la dimostrazione per "Aggiungere interattività"

In questo caso, filtriamo Vendite nel Sud per vedere solo gli articoli venduti in Carolina del Nord, quindi controlliamo il profitto di anno in anno.

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Rinominare e procedere

Mostri la dashboard al tuo capo, che la adora.L’ha denominata "Vendite e profitti regionali" e tu fai lo stesso facendo doppio clic sulla scheda **Dashboard 1** e digitando **Vendite e profitti regionali**.

Nelle sue indagini, il tuo capo trova anche che la decisione di introdurre le macchine nel mercato della Carolina del Nord nel 2025 è stata un’_idea sbagliata_.

Il tuo capo è felice di avere a disposizione questa dashboard da consultare, ma vuole anche che tu presenti un piano di azione chiaro a tutto il team.Ti chiede di creare una presentazione con i tuoi risultati.

Menomale che sai delle storie in Tableau.

Continua con [Fase 7: Creare una storia da presentare](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-story.htm).