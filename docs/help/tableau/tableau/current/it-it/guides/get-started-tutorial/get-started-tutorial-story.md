---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9bc546ba7c89195291d9e82786c28d2b0efd923d84ef01c9e62cd5cc0f70694
title: "Fase 7: Creare una storia da presentare"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/get-started-tutorial/get-started-tutorial-story.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa8cd07d39043a0b4cc3a16988989c4fbda854fc01bb7ef18c330b22c1e60ca7
description: "Tutorial step 7: build a story to present your data discovery process."
---
[Passa al contenuto principale](#main-content)

# Fase 7: Creare una storia da presentare

Vuoi condividere i risultati con il team. Insieme, potete rivalutare la vendita di macchine in Carolina del Nord.

Anziché dover provare a indovinare le informazioni chiave a cui il team è interessato e includerle in una presentazione, decidi di creare una storia in Tableau. In questo modo, puoi spiegare agli utenti il processo di scoperta dei dati e puoi esplorare in modo interattivo i tuoi dati per rispondere a qualsiasi domanda che emerge durante la presentazione.

## Creare il primo punto della storia

Le storie in Tableau sono simili a delle presentazioni. Ogni punto della storia è essenzialmente una diapositiva indipendente in una presentazione. E a differenza di una dashboard, ogni punto della storia può mostrare la stessa visualizzazione o dashboard con uno stato indipendente. Non ti è chiaro questo concetto? Segui le indicazioni riportate di seguito e dovrebbe risultarti chiaro.

Per la presentazione, inizierai con una panoramica.

1. Fai clic sul pulsante **Nuova storia**.
![Icona Nuova storia](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story1.png)

Verrà visualizzata un’area di lavoro vuota con la dicitura “Trascina un foglio qui”. Qui creerai il primo punto della storia.

Le storie vuote hanno un aspetto molto simile a quello delle dashboard vuote. Inoltre, come in una dashboard, puoi trascinare i fogli di lavoro per presentarli. In una storia puoi anche trascinare le dashboard nella tua presentazione.

5. Dal riquadro Storia a sinistra, trascina il foglio di lavoro **Vendite nel Sud** sulla tua vista.
6. Aggiungi una didascalia, possibilmente "Vendite e profitti per anno", modificando il testo nella casella grigia sul foglio di lavoro.
    
    ![Foglio Vendite nel Sud visualizzato in una storia](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story2.png)

Questo punto della storia è utile per far conoscere al pubblico i dati.

Tuttavia, vuoi raccontare una storia sulla vendita delle macchine in Carolina del Nord, quindi è necessario concentrarsi su questi dati.

## Evidenziare le vendite delle macchine

Per introdurre la questione delle macchine, puoi utilizzare il filtro Sottocategoria incluso nel grafico a barre Vendite nel Sud.

1. Nel riquadro **Storia**, sotto Nuovo punto della storia, fai clic su **Duplica** per duplicare il primo punto della storia.
    
    Continua a lavorare da dove hai lasciato, ma sappi che il primo punto della storia sarà esattamente come l’hai lasciato. In questo nuovo punto della storia puoi modificare i filtri e altre forme di interattività senza modificare il primo punto della storia o la vista sottostante.
2. Dato che sai che stai raccontando una storia sulle macchine, nel filtro Sottocategoria, cancella la selezione **(Tutto)**, quindi seleziona **Macchine**.
    
    Ora il tuo pubblico può individuare rapidamente le vendite e i profitti delle macchine per anno.
3. Aggiungi una didascalia per mettere in rilievo cosa vede il pubblico, ad esempio "Vendite e profitti delle macchine per anno".
    
    ![Storia che include il foglio Vendite nel Sud e filtrata in base alle macchine](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story4.png)
    
    Hai spostato con successo l’attenzione sulle macchine, ma capisci che c’è qualcosa di strano: con questa vista, non puoi individuare lo stato che sta contribuendo alla perdita.
    
    Te ne occuperai nel prossimo punto della storia introducendo la tua mappa.
    
    Per saperne di più: cos’è questa piccola barra degli strumenti accanto alla didascalia del punto della storia?
    
    La barra degli strumenti Storia ![Icone visualizzate quando passi il puntatore del mouse sopra le didascalie dei punti della storia](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_story_toolbar.png) viene mostrata accanto alla didascalia del punto della storia quando trascini il primo punto della storia sul canvas e posizioni il mouse sull’area di navigazione. Utilizzalo per ripristinare le modifiche, applicare aggiornamenti a un punto della storia, eliminarlo o crearne uno nuovo a partire da quello attuale personalizzato. Tutte le opzioni sono disponibili una volta che apporti una modifica al punto della storia. In caso contrario, è disponibile solo l’opzione Elimina.

Controlla il tuo lavoro! Guarda la dimostrazione per "Fare il punto" ed "Evidenziare le vendite delle macchine".

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Fare il punto

Il punto è che le macchine in Carolina nel Nord sono in perdita per la tua azienda. Lo hai scoperto con la dashboard che hai creato. L’esame delle vendite e dei profitti complessivi per anno non dimostrano solo questo, ma il profitto regionale può farlo.

1. Nel riquadro **Storia** seleziona **Vuoto** per aggiungere un nuovo punto della storia vuoto. Trascina quindi la dashboard **Vendite e profitti regionali** nel canvas.
    
    In questo modo, offri al pubblico una nuova prospettiva dei tuoi dati: il profitto negativo cattura l’attenzione.

![Storia che utilizza la dashboard Vendite e profitti regionali](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story6.png)

3. Aggiungi una didascalia come "Articoli con prestazioni inferiori alle aspettative nel Sud".

Per limitare i risultati alla sola Carolina del Nord, inizia duplicando un punto della storia.

1. Seleziona **Duplica** per creare un altro punto della storia con la dashboard Profitti regionali.
2. Seleziona **Carolina del Nord** sulla mappa e nota che il grafico a barre viene aggiornato automaticamente.
3. Seleziona Tutto nella scheda filtro Anno della data ordine.
4. Aggiungi una didascalia, ad esempio “Profitti in Carolina del Nord, 2022- 2025”.

Ora puoi illustrare al pubblico le variazioni di profitto per anno in Carolina del Nord. A tale scopo, creerai quattro punti della storia:

1. Seleziona **Duplica** per iniziare con la dashboard Profitti regionali focalizzata sulla Carolina del Nord.
2. Nel filtro Anno della data ordine, fai clic sul pulsante della freccia destra in modo che venga visualizzato il **2022**.
3. Aggiungi una didascalia, ad esempio “Profitti in Carolina del Nord, 2022”, quindi fai clic su **Duplica**.
4. Ripeti i passaggi 2 e 3 per gli anni 2023, 2024 e 2025.

Ora il pubblico avrà un’idea di quali prodotti sono stati introdotti nel mercato della Carolina del Nord in determinati anni e di quali sono state le loro prestazioni.

Controlla il tuo lavoro! Guarda la dimostrazione per "Fare il punto".

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Il tocco finale

In questo punto della storia, che si concentra sui dati del 2025, vuoi descrivere i risultati. Aggiungiamo più dettagli di una semplice didascalia.

1. Nel riquadro sinistro seleziona **Trascina per aggiungere testo** e trascinalo sulla vista.
2. Immetti una descrizione per la tua dashboard che enfatizzi le prestazioni insufficienti delle macchine in Carolina del Nord, ad esempio “La reintroduzione delle macchine nel mercato della Carolina del Nord nel 2025 ha comportato perdite considerevoli”.
    
    Per un effetto teatrale, puoi passare il puntatore del mouse su Macchine nel grafico a barre Vendite nel Sud mostrando un riquadro di informazioni utili: la perdita di quasi 4.000 $.
    
    ![Dashboard Vendite e profitti regionali con una didascalia di testo che recita "L’introduzione delle macchine nel mercato della Carolina del Nord nel 2021 ha comportato perdite considerevoli".](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story9.png)

Ora, per la diapositiva finale, esegui il drill-down nei dettagli.

4. Nel riquadro Storia, fai clic su **Vuoto**.
5. Dal riquadro Storia, trascina il **grafico a barre Profitto negativo** sulla vista.
6. Nella scheda filtro **Anno della data ordine**, limita la vista al solo **2025**.
    
    Ora puoi vedere con facilità che la perdita dei profitti delle macchine è stata registrata soltanto da Burlington, in Carolina del Nord.
7. Nella vista, fai clic con il pulsante destro del mouse sull’indicatore di **Burlington** (la barra) e seleziona **Annota** > **Indicatore**.
8. Nella finestra di dialogo Modifica annotazione, elimina il testo del filtro e digita: “Le macchine a Burlington hanno perso quasi 4.000 $ nel 2025”.
9. Fai clic su **OK**.
10. Nella vista, fai clic sull’annotazione e trascinala per modificare dove viene mostrata.
11. Assegna a questo punto della storia la didascalia: "Dove siamo in perdita con le macchine in Carolina del Nord?"
12. Fai doppio clic sulla scheda **Storia 1** e rinomina la storia in "Migliorare i profitti nel Sud".
13. Controlla la storia selezionando **Finestra** > **Modalità presentazione**.

Per saperne di più: ridimensionare per adattare.

Cosa sono le barre di scorrimento a destra o in basso nel punto della storia della dashboard mentre sei in modalità presentazione?

![Storia con barre di scorrimento orizzontale e verticale](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story7.png)

Sembra che la tua dashboard non si adatti bene alla presentazione. È irritante. Premi il tasto **Esc** per uscire dalla presentazione, quindi seleziona il foglio **Vendite e profitti regionali** in basso nella cartella di lavoro.

Nel riquadro sinistro sotto **Dashboard**, modifica la selezione del menu a discesa **Dimensione** in **Adatta per Migliorare i profitti nel Sud**. In questo modo, la dashboard verrà ridimensionata automaticamente per una visualizzazione ottimale della storia.

![Menu del riquadro Dashboard utilizzato per modificare le dimensioni della dashboard](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Story10.png)

Seleziona **Adatta per Migliorare i profitti nel Sud**, quindi inserisci nuovamente la modalità presentazione. La tua dashboard è perfetta.

Controlla il tuo lavoro! Guarda la dimostrazione per "Il tocco finale".

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Dopo la presentazione

La tua presentazione è andata molto bene. Il team è convinto che c’è del lavoro da fare per aumentare i profitti a Burlington, in Carolina del Nord. Inoltre, è curioso di sapere se le macchine andavano così male inizialmente. Il tuo capo è entusiasta: non hai solo individuato un modo per far fronte al profitto negativo, hai fatto in modo che il team ponesse domande relative ai dati.

Perché tutti mantengano quanto appreso bene a mente, il tuo capo ti chiede di inviare un e-mail al tuo team con un documento contenente i tuoi risultati. Fortunatamente, sai come condividere le tue visualizzazioni con Tableau Server e Tableau Public.

Continua con [Fase 8: Condividere i risultati](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-share.htm).