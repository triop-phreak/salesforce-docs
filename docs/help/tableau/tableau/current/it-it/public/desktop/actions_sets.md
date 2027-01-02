---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fcd85ad16b9191651cf168669512d0ce3c625cc40b92288a99ab4bd63c51994
title: Azioni insieme
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2180022e88a339329b039740170d75f119af48b661f7e2d531504dc23a44ee54
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Azioni insieme

Usa le azioni insieme per consentire agli utenti di interagire direttamente con una visualizzazione o una dashboard per controllare gli aspetti delle loro analisi. Le azioni insieme possono cambiare i valori in un insieme quando qualcuno seleziona gli indicatori in una vista. Per esempi su come utilizzare le azioni insieme, consulta [Esempi di azioni insieme](#Examples).

![Immagine che mostra l’utilizzo delle azioni insieme in una dashboard. Un utente seleziona un indicatore in una parte della dashboard per controllare i valori visualizzati in un’altra parte della dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/setactions_overview.gif)

Le azioni insieme utilizzano un insieme esistente e aggiornano i valori in esso contenuti in base alle azioni dell’utente in una visualizzazione. Puoi definire l’azione insieme per includere:

- il foglio di origine o i fogli a cui si applica.
- il comportamento dell’utente che esegue l’azione (passaggio del puntatore, selezione o menu).
- l’insieme di destinazione (l’origine dati e l’impostazione da utilizzare).
- cosa succede dopo la cancellazione della selezione.

Per modificare o influenzare una visualizzazione, l’insieme a cui si fa riferimento nell’azione deve essere utilizzato in qualche modo nella visualizzazione. Ad esempio, puoi utilizzare l’insieme in un calcolo oppure utilizzarlo in uno spazio o nella scheda Indicatori.

Puoi creare le azioni insieme in Tableau Desktop, Tableau Cloud e Tableau Server. Non è tuttavia possibile utilizzare le azioni insieme con le [Storie](https://help.tableau.com/current/public/desktop/it-it/stories.htm).

## Passaggi generali per le azioni insieme

1. Crea uno o più insiemi. Gli insiemi creati saranno associati all’origine dati attualmente selezionata. Per maggiori dettagli su come creare insiemi, consulta [Creare insiemi](https://help.tableau.com/current/public/desktop/it-it/sortgroup_sets_create.htm).
2. Crea un’[azione insieme](#Create) che utilizzi uno degli insiemi creati. Puoi creare più azioni insieme per scopi diversi.
3. Crea un campo calcolato che utilizza l’insieme. Per informazioni dettagliate sulla creazione di campi calcolati, consulta [Creare un campo calcolato](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_create.htm#Create).
4. Crea una visualizzazione che utilizzi un insieme a cui fa riferimento un’azione insieme. Ad esempio, se crei un campo calcolato che utilizza l’insieme, crea la vista con tale calcolo. Oppure trascina l’insieme su Colore nella scheda Indicatori.
5. Prova l’azione insieme e regola le sue impostazioni in base alle tue esigenze per ottenere il comportamento da far sperimentare agli utenti.

**Guida introduttiva**: per una panoramica di ciò che devi conoscere per creare le azioni insieme, consulta [Ai vostri posti, pronti, via: tutto ciò che devi sapere per iniziare con le azioni insieme](http://www.lindseypoulter.com/2018/12/18/getsetgo/) sul blog [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/).

## Creare un’azione insieme

1. In un foglio di lavoro, seleziona Foglio di lavoro > Azioni. In una dashboard, seleziona Dashboard > Azioni.
2. Nella finestra di dialogo Azioni, fai clic su Aggiungi azione, quindi seleziona Cambia valori impostati.
    
    ![Finestra di dialogo Azioni con il pulsante Aggiungi azione premuto e l’azione Cambia valori insieme selezionata per creare un’azione insieme.](/tableau/current/it-it/public/desktop/it-it/Img/Actions_dialog.png)
3. Nella finestra di dialogo Aggiungi/Modifica azione insieme, specifica un nome valido per l’azione.
4. Seleziona un foglio di origine o un’origine dati. Il foglio attuale è selezionato per impostazione predefinita. Se selezioni un’origine dati o una dashboard, puoi selezionare i singoli fogli al suo interno.
    
    ![Finestra di dialogo Aggiungi/Modifica azione insieme che mostra le diverse impostazioni per le azioni insieme.](/tableau/current/it-it/public/desktop/it-it/Img/Edit_Set_Action_dialog1.png)
5. Seleziona in che modo gli utenti eseguiranno l’azione.
    
    - Passaggio del puntatore: viene eseguita quando un utente passa con puntatore del mouse su un indicatore nella vista.
    - Seleziona: viene eseguita quando un utente fa clic su un indicatore nella vista. Questa opzione funziona correttamente per le azioni insieme.
    - Menu: viene eseguito quando un utente fa clic con il pulsante destro del mouse (Control-clic su Mac) su un indicatore selezionato nella vista, quindi seleziona un’opzione nel menu contestuale.
6. Specifica l’insieme di destinazione. Prima di tutto, seleziona l’origine dati e quindi seleziona l’insieme.
    
    Gli insiemi disponibili in Insieme destinazione provengono dall’origine dati selezionata o dagli insiemi creati nella cartella di lavoro selezionati per tale origine dati.
    
    ![Finestra di dialogo Aggiungi/Modifica azione insieme che mostra le diverse impostazioni per le azioni insieme.](/tableau/current/it-it/public/desktop/it-it/Img/Edit_Set_Action_dialog2.png)
    
    In questo esempio, l’insieme di destinazione utilizza _Global Superstore 2016_ come origine dati e _Ordini con costi di spedizione elevati_ come insieme.
7. Specifica cosa succede quando l’azione viene eseguita nella vista:
    
    - **Assegna i valori all’insieme**: sostituisce tutti i valori dell’insieme con i valori selezionati.
    - **Aggiungi i valori all’insieme**: aggiunge i valori selezionati singolarmente all’insieme.
    - **Rimuovi i valori dall’insieme**: rimuove i valori selezionati singolarmente dall’insieme.

**Nota:** selezionando **Aggiungi i valori all’insieme** o **Rimuovi i valori dall’insieme** nella finestra di dialogo Azione insieme, vengono modificati i valori selezionati nella scheda Generale della definizione dell’insieme, proprio come avviene con **Assegna i valori all’insieme**. Questo comportamento è diverso dalle funzionalità **Aggiungi a** e **Rimuovi da** disponibili in modalità authoring nel menu contestuale dell’insieme nel riquadro informazioni. Queste ultime funzionalità consentono di unificare e di rimuovere i valori nell’insieme dopo l’applicazione della condizione specificata.

9. Specifica cosa succede dopo che la selezione viene cancellata nella vista:
    
    - **Mantieni valori dell’insieme**: i valori attuali nell’insieme restano nell’insieme.
    - **Aggiungi tutti i valori all’insieme**: aggiunge tutti i valori possibili all’insieme.
    - **Rimuovi tutti i valori dall’insieme**: rimuove i valori precedentemente selezionati dall’insieme.
10. Fai clic su OK per salvare le modifiche e tornare alla vista.
11. Testa l’azione insieme interagendo con la visualizzazione. Modifica leggermente alcune delle impostazioni per l’azione per regolare il comportamento di selezione in base alle esigenze.

## Esempi di azioni insieme

Negli esempi seguenti vengono illustrati solo alcuni dei modi in cui puoi utilizzare le azioni insieme. A tale scopo, dovrai acquisire familiarità con la creazione e l’utilizzo di insiemi e campi calcolati. Per informazioni dettagliate, consulta [Creare insiemi](https://help.tableau.com/current/public/desktop/it-it/sortgroup_sets_create.htm) e [Creare un campo calcolato](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_create.htm#Create).

**Per saperne di più**: per ulteriori esempi dettagliati su come utilizzare le azioni insieme dimostrate in Tableau, consulta:

- [Otto modi per produrre nuove potenti soluzioni per il pubblico delle visualizzazioni con le azioni insieme](https://www.tableau.com/it-it/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) nel [Blog di Tableau](https://www.tableau.com/it-it/about/blog)
- [Otto concetti analitici per esprimere le azioni insieme di Tableau](https://www.tableau.com/it-it/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (Blog di Tableau)
- [Progettazione di applicazioni di analisi avanzate con le azioni insieme di Tableau](https://www.tableau.com/it-it/about/blog/2019/1/designing-advanced-analytics-applications-tableau-set-actions-100554) (Blog di Tableau)
- Argomenti sulle azioni insieme nel blog [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/).
- Esempi di azioni insieme nel sito Web [Art of the Vizable](https://www.artofthevizable.com/#) di TabLabs.

**Guarda il video**:

- [Pronti, partenza, azione!](https://youtu.be/rs8VpWXxhsI) (1 ora)
- [Appello degli insiemi](https://youtu.be/MwNpmHCl19E) (1 ora)
- [Oltre le azioni insieme | Statistiche interattive](https://youtu.be/3cwTcKlRLjw) (1 ora)

### Brushing proporzionale

Un caso di utilizzo classico per le azioni insieme è dato dal brushing proporzionale. Consulta [Come eseguire l’evidenziazione proporzionale con le azioni insieme](https://www.tableau.com/it-it/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) nel [blog di Tableau](https://www.tableau.com/it-it/about/blog) e [Azioni insieme di Tableau](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) nel [blog di The Information Lab](https://www.theinformationlab.com/category/blog/) (insieme ad altri esempi).

![Esempio di azione insieme che mostra il brushing proporzionale in una dashboard. Facendo clic su una barra nella vista, viene mostrata la proporzione dei valori nell’altro grafico a barre.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb7.gif)

Dettagli d’esempio di brushing proporzionale

Questo esempio utilizza l’origine dati di **Esempio - Supermercato**. Questa azione insieme cambia il colore degli indicatori in base alla proporzione dell’indicatore che si trova all’interno o all’esterno dell’insieme.

1. Connettiti ai dati di **Esempio - Supermercato** in Tableau Desktop.
2. In un nuovo foglio, trascina la misura **Vendite** in Colonne e la dimensione **Segmento** in Righe.
    
    ![Campi utilizzati per creare una visualizzazione Vendite per Segmento.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb1.png)
3. In un altro foglio vuoto, trascina la misura **Vendite** in Colonne e la dimensione **Sottocategoria** in Righe.
    
    ![Campi utilizzati per creare una visualizzazione Vendite per Sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb2.png)
4. Crea un insieme per la dimensione Segmento, denominata _Insieme segmento_.
    
    ![Fai clic con il pulsante destro del mouse sul campo Segmento, seleziona Crea, quindi seleziona Insieme.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb3.png)
5. Nel foglio che mostra le Vendite per Sottocategoria, trascina Insieme segmento nel Colore nella scheda Indicatori.
    
    ![Insieme Segmento posizionato sulla proprietà Colore nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb4.png)
    
    Scambia i colori utilizzati per mostrare gli indicatori DENTRO e FUORI dall’insieme.
    
    ![Esempio di un’azione insieme con formattazione del colore.](/tableau/current/it-it/public/desktop/it-it/Img/actions_sets_editcolors.gif)
6. Crea una nuova dashboard. Trascina entrambi i fogli nella dashboard.
    
    Nel menu della Dashboard, seleziona Azioni. Fai clic su Aggiungi azione, quindi seleziona Cambia valori insieme.
    
    ![Apri la finestra di dialogo Azioni dal menu Dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb5.png)
7. Configura l’azione utilizzando queste impostazioni:
    
    ![Assegna all’azione insieme il nome Brushing proporzionale, seleziona la dashboard ed entrambi i fogli, scegli Seleziona per Esegui l’azione su, imposta Insieme destinazione sul database Superstore e l’insieme Segmento, imposta Cancella selezione su Aggiungi tutti i valori all’insieme.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_pb6.png)
8. Fai clic su OK per salvare le modifiche e tornare alla vista.
9. Testa l’azione insieme facendo clic sugli indicatori per ogni segmento.

### Drill down asimmetrico

Inoltre, puoi utilizzare le azioni insieme su più insiemi per interazioni più complesse. Se un insieme di dati contiene informazioni gerarchiche come Categoria, Sottocategoria e Produttore, il drill down della gerarchia espande in genere tutti i valori a un determinato livello. Tuttavia, puoi utilizzare le azioni insieme per il drill down asimmetrico aprendo solo il livello di gerarchia successivo per il valore selezionato.

![Esempio di azione insieme.](/tableau/current/it-it/public/desktop/it-it/Img/set-actions-demo-asymdrill.gif)

Dettagli d’esempio di drill down asimmetrico

Questo esempio utilizza l’origine dati **Esempio - Supermercato**.

Le azioni insieme vengono utilizzate in combinazione con due campi calcolati per creare un’esperienza di drill down asimmetrico.

1. Crea un insieme per il campo Categoria, denominato _Insieme categoria_.
    
    Scegli qualsiasi categoria come membro di tale insieme. L’appartenenza è temporanea e sarà sovrascritta dall’azione insieme.
2. Crea un campo calcolato, denominato _Sottocategoria asimmetrica_.
    
    Fai clic con il pulsante destro del mouse sul campo Sottocategoria nel riquadro Dati, quindi seleziona Crea campo calcolato.
    
    Digita il seguente calcolo:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Finestra Calcolo che mostra il calcolo.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_ad1.png)
    
    Se la categoria dell’indicatore o degli indicatori nella vista è in Insieme categoria, il calcolo restituirà le Sottocategorie per tale Categoria. In caso contrario, verrà restituita di nuovo la Categoria.
    
    L’insieme non è ancora in uso nella vista e ad esso non è associata alcuna azione, quindi per il momento è statico.
3. Costruisci la vista trascinando i campi Categoria e Sottocategoria asimmetrica nelle Righe (in quell’ordine). Trascina quindi **Vendite** su Testo nella scheda Indicatori.
    
    ![Esempio di azione insieme.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_ad3.png)
4. Crea un’azione insieme.
    
    Nel menu Foglio di lavoro, seleziona Azioni. Fai clic su Aggiungi azione, quindi seleziona Cambia valori insieme.
    
    Assegna un nome all’azione _Drill asimmetrico alla sottocategoria_.
    
    ![Finestra di dialogo Aggiungi azione insieme con le impostazioni.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_ad4.png)
    
    Seleziona le seguenti opzioni:
    
    - Fogli di origine: assicurati che sia selezionato solo il foglio attuale.
    - Esegui l’azione su: Scegli Seleziona. In questo modo l’azione sarà applicabile quando l’utente seleziona uno o più indicatori nella vista.
    - Insieme di obiettivi: seleziona l’origine dati attuale dal primo elenco a discesa e la Categoria impostata dal secondo elenco a discesa.
    - Cancella la selezione: seleziona Rimuovi tutti i valori dall’insieme.
    
    Fai clic su OK per salvare le modifiche.
5. Testa l’azione insieme.
    
    Quando fai clic su un’intestazione o su un indicatore nella vista, questa/o verrà espansa/o al livello successivo. Facendo clic su una barra delle categorie mostrerà le sue sottocategorie.

### Scala del colore

I valori del colore in una vista, spesso, possono essere distorti da valori anomali. Quando un paese ha un valore significativamente superiore rispetto ad altri paesi, la sfumatura delle differenze tra questi valori non estremi può essere persa.

Un’azione insieme può aggiornare i valori in un insieme paesi in base alla selezione nella visualizzazione. Tale insieme viene quindi utilizzato in un campo calcolato che calcola il valore della misura pertinente per i soli paesi inclusi in tale insieme e il campo calcolato viene posizionato sul colore. Ora, quando i paesi sono selezionati nella mappa, la tavolozza dei colori si basa solo su quei paesi, mostrando maggiori differenze visive tra quei valori.

![Esempio che mostra la selezione di un sottoinsieme di indicatori nella mappa del mondo. L’intervallo di valori per il colore cambia a seconda della selezione.](/tableau/current/it-it/public/desktop/it-it/Img/actions_sets_colorscaling.gif)

Dettagli sull’esempio della scala del colore

Questo esempio utilizza l’[origine dati Global Superstore](http://www.tableau.com/it-it/sites/default/files/training/global_superstore.zip).

1. Crea un insieme nel campo Paese, denominato _Insieme paese_. Seleziona un qualsiasi paese come membro dell’insieme. L’appartenenza è temporanea e sarà sovrascritta dall’azione insieme.
2. Crea un campo calcolato, denominato _Costo spedizione paese._
    
    Fai clic con il pulsante destro del mouse nel riquadro Dati, quindi seleziona Crea campo calcolato.
    
    Digita il seguente calcolo:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Finestra Calcoli che mostra il calcolo.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_cs1.png)
    
    Se il paese dell’indicatore nella vista è nell’insieme Paesi, il calcolo restituisce il Costo di spedizione. In caso contrario, non produrrà alcun risultato.
    
    Il campo calcolato lega l’insieme alla vista.
3. Fai doppio clic sulla dimensione **Paese** per creare automaticamente una mappa.
4. Trascina il Costo spedizione paese al Colore nella scheda Indicatori. La mappa dovrebbe aggiornarsi automaticamente in una mappa colorata.
    
    ![Mappa del mondo con Costo spedizione paese sul colore.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_cs2.png)
5. Crea l’azione insieme: _Scala del colore del paese_.
    
    Nel menu Foglio di lavoro, seleziona Azioni. Fai clic su Aggiungi azione, quindi seleziona Cambia valori insieme.
    
    Assegna un nome all’azione _Scala del colore del paese_.
    
    ![Finestra di dialogo Modifica azione insieme.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_cs3.png)
    
    Seleziona le seguenti opzioni:
    
    - Fogli di origine: seleziona solo il foglio attuale.
    - Esegui l’azione su: seleziona Seleziona. In questo modo l’azione sarà applicabile quando l’utente seleziona uno o più indicatori nella vista.
    - Insieme di obiettivi: seleziona l’origine dati attuale dal primo elenco a discesa e la Categoria impostata dal secondo elenco a discesa.
    - Cancella la selezione: seleziona Aggiungi tutti i valori all’insieme.
6. Fai clic su OK per salvare le modifiche.
7. Testa l’azione insieme.
    
    Quando selezioni un indicatore o un gruppo di indicatori nella vista, la tavolozza viene aggiornata in base a tali indicatori, non all’intero insieme di dati.

### Date relative

Questo esempio di dashboard contiene più calcoli di date relative. In base a una data di destinazione, la dashboard visualizza la differenza rispetto al giorno precedente, la variazione percentuale dallo stesso mese dell’anno precedente, le vendite dell’anno corrente e le vendite dell’anno precedente.

L’azione insieme in questa dashboard aggiorna la data di destinazione e i calcoli relativi alla data in risposta a un utente che fa clic su un indicatore nella sequenza temporale.

![Esempio che mostra come facendo clic su una data nella sequenza temporale vengono aggiornate altre parti della dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/actions_sets_relativedate.gif)

Dettagli sull’esempio di data relativa

Questo esempio utilizza l’[origine dati Global Superstore](http://www.tableau.com/it-it/sites/default/files/training/global_superstore.zip).

L’azione insieme in questo esempio viene applicata a Sequenza temporale e viene utilizzata per gestire il comportamento della dashboard. Quando un utente seleziona un indicatore nella vista Sequenza temporale, l’azione insieme aggiorna l’insieme Data selezionata con un singolo valore di data.

In questo esempio:

- Un insieme Data selezionata è costruito nel campo Data ordine.
- Un’azione insieme Aggiorna data di destinazione aggiorna l’insieme Data selezionata in modo che il valore per l’indicatore selezionato nella vista sia l’unico valore nell’insieme.
- Un campo calcolato Data di destinazione acquisisce il valore della data dall’insieme Data selezionata. Tale campo calcolato viene utilizzato da altri calcoli di date relative nella visualizzazione.
- Ogni foglio nella dashboard utilizza i campi calcolati per aggiornare i propri valori.

**Nota**: poiché questo esempio è più complesso, la descrizione riportata di seguito fornisce un riepilogo di passaggi e impostazioni principali invece di istruzioni specifiche.

Impostazioni del foglio della sequenza temporale

Vendite è nelle Righe. Un campo calcolato, denominato **Data di destinazione**, viene inserito in Dettagli per renderlo disponibile per la linea di riferimento.

![Campo Vendite posizionato nello spazio Righe. Campo calcolato Data di destinazione posizionato in Dettagli.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_rd2.png)

**A partire da Tableau 2020.2**: l’immagine precedente non rispecchia l’interfaccia utente più recente. Per ogni tabella o cartella nel riquadro Dati, una linea grigia separa le dimensioni (sopra la linea) e le misure (sotto la linea). Le etichette Dimensioni e Misure non vengono più utilizzate nel riquadro Dati.

**Data ordine** si trova in Colonne come Data esatta.

![Data ordine posizionata nello spazio Colonne. Fai clic con il pulsante destro del mouse sul campo Data ordine nella vista per impostare il tipo di data su Data esatta.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_rd4.png)

La linea di riferimento viene applicata al campo Data ordine ed è impostata per essere il valore minimo di Data di destinazione.

![Linea di riferimento applicata al campo Data ordine. La linea di riferimento è impostata come valore minimo di Data di destinazione.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_rd3.png)

Un’azione insieme viene applicata a questo foglio che aggiorna l’insieme Data selezionata in base all’indicatore selezionato nella vista.

![Azione insieme che agisce sull’insieme Data selezionata in base all’indicatore selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/actions_set_rd1.png)