---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 653d6d8c23fe30baeb22618b4ebd8b6731ad08ee0c5dbad557becb31f12f047f
title: Comprendere le informazioni per i modelli di dati di relazioni multi-fatti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38b373071f9900bd04458a610bc0317ca360da77ac9b95f200ed492c4b667127
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Comprendere le informazioni per i modelli di dati di relazioni multi-fatti

**Nota**: per le origini dati a tabella singola o le origini dati a tabella di base singola, tutte le tabelle sono correlate. Le informazioni fornite in questa pagina si riferiscono a origini dati a più tabelle di base.

## Correlazione a livello di campo

I modelli di dati con più tabelle di base offrono una notevole flessibilità per quanto riguarda le relazioni possibili tra le tabelle. La correlazione delle _tabelle_ è una costante basata sul modello di dati. Tuttavia, la correlazione di _campi_ in una visualizzazione dipende da quali campi sono attivi (ovvero quali campi sono in uso negli spazi dei fogli di lavoro come campi). A livello di singola visualizzazione, Tableau valuta i campi attivi a coppie per determinarne [la relazione](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Un’icona di non correlazione ![icona di non correlazione](/tableau/current/it-it/public/desktop/it-it/Img/mfr_icon_unrelated.png) in un campo indica che questo non è correlato ad almeno un altro campo nella visualizzazione. Questa icona può essere visualizzata in una pillola in uno spazio o nel riquadro Dati. In alcuni casi, potrebbe esserci un'icona correlata ![](/tableau/current/it-it/public/desktop/it-it/Img/MFR_icon_related.png "icona di correlazione"). Passando con il puntatore del mouse sull’icona viene visualizzato un riquadro informazioni. Esistono messaggi diversi per diversi tipi di correlazione di campo, tra cui:

- Coppie dimensione-dimensione non correlate
- Coppie dimensione-misura non correlate
- Dimensioni di congiunzione
- Coppie di filtri non correlati

> [!TIP]
> 
> **Suggerimento**: in Tableau le dimensioni aggregate, come ATTR(dimensione) o MIN(dimensione), fungono da misure.

I messaggi variano leggermente anche a seconda che il campo sia in uso in uno spazio o nel riquadro Dati.

- **In uno spazio**: il riquadro informazioni per i campi negli spazi fornisce informazioni su come i campi nella visualizzazione sono correlati tra loro e quale impatto ha questa correlazione sul modo in cui Tableau ha elaborato i risultati.
- **Nel riquadro Dati**: il riquadro informazioni per i campi nel riquadro Dati fornisce informazioni su cosa _accadrebbe_ se quel campo venisse aggiunto alla visualizzazione. I campi nel riquadro Dati possono anche essere resi poco evidenti con testo grigio chiaro se non sono correlati ad alcun campo nella visualizzazione.

Sono disponibili varie funzionalità che potrebbero essere aggiunte al commento del campo, come calcoli tabella e commenti forniti dall’utente. Tutte queste informazioni vengono visualizzate in un unico riquadro informazioni.

![](/tableau/current/it-it/public/desktop/it-it/Img/unified_tooltip.png "Informazioni relative a un campo che includono informazioni sulla correlazione, calcoli tabella e un commento utente")

### Conoscere il modello di dati

Ogni volta che lavori con un modello di dati che contiene relazioni multi-fatto, è utile fare regolarmente riferimento al modello. Utilizza l’opzione [Visualizza modello di dati](https://help.tableau.com/current/pro/desktop/it-it/viewdatamodel.htm) (menu Foglio di lavoro > Visualizza modello di dati) per aprire una finestra di dialogo con il modello di dati a cui puoi fare riferimento mentre ti trovi in una scheda foglio.

Gli esempi in questo argomento si basano su un modello di dati con due tabelle di base, Classes e Clubs, e due tabelle condivisa, Students e Rooms.

![Un modello di dati con due tabelle di base, Classes e Clubs, e una tabella condivisa, Students](/tableau/current/it-it/public/desktop/it-it/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubs</b></p></td><td><p><b>Students</b></p></td><td><b>Rooms</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_ex_viewdata_classes_r.png" alt="Visualizza i dati per la tabella Classes, che mostra tre campi e i relativi valori"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_ex_viewdata_clubs_r.png" alt="Visualizza i dati per la tabella Clubs, che mostra tre campi e i relativi valori"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_ex_viewdata_students_r.png" alt="Visualizza i dati per la tabella Students, che mostra tre campi e i relativi valori"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_ex_viewdata_rooms_r.png" alt="Visualizza i dati per la tabella Rooms, che mostra tre campi e i relativi valori"></td></tr><tr><td><p>Campi:</p><ul><li><b>Class</b>, una dimensione con i valori Nesting Basics, Advanced Songs, Flying for Fledglings e Alarm Calls 101</li><li><b>Rooms</b>, una dimensione utilizzata per la correlazione alla tabella Rooms</li><li><b>Student</b>, una dimensione utilizzata per la correlazione alla tabella Students</li><li><b>Length</b>, una misura</li></ul></td><td><p>Campi:</p><ul><li><b>Club</b>, una dimensione con i valori Photography, Travel, Juggling, Art e First Aid</li><li><b>Rooms</b>, una dimensione utilizzata per la correlazione alla tabella Rooms</li><li><b>Student</b>, una dimensione utilizzata per la correlazione alla tabella Students</li><li><b>Dues</b>, una misura</li></ul></td><td><p>Campi:</p><ul><li><b>Bus Rider</b>, una dimensione con valori di tipo sì o no</li><li><b>Student</b>, una dimensione con i valori Finch, Cardinal, Sparrow, Robin e Jay. Utilizzata per la correlazione alle tabelle di base</li><li><b>Age</b>, una misura</li></ul></td><td><p>Campi:</p><ul><li><b>Room</b>, una dimensione con i valori Cedar, Alder,&nbsp;Maple, Fir e Madrone</li><li><b>Branches</b>, una misura</li></ul></td></tr></tbody></table>

## Coppia dimensione-dimensione non correlata

Le dimensioni non correlate sono unite tramite cross join e questo può comportare combinazioni di membri di dimensione nelle intestazioni che non rispecchiano le combinazioni di dati effettive nelle tabelle sottostanti.

Il messaggio per una coppia dimensione-dimensione non correlata è:

- **In uno spazio**: le dimensioni non correlate mostrano tutte le possibili combinazioni di valori. Non correlato a: _<elenco delle dimensioni>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione mostrerà tutte le possibili combinazioni di valori con dimensioni non correlate: _<elenco delle dimensioni>_
- **Disattivata nel riquadro Dati**: questa dimensione non è correlata ad alcuna dimensione nella visualizzazione. Se utilizzata, mostrerà tutte le possibili combinazioni di valori con altre dimensioni non correlate.

Per un filtro non correlato il messaggio è:

- **Nella visualizzazione**: questo campo non è filtrato tramite filtri non correlati: _<filtri>_
- **Nel riquadro Dati**: se utilizzato, questo campo verrà ignorato dai filtri non correlati: _<filtri>_

I cross join possono essere operazioni dispendiose e avere un impatto negativo sulle prestazioni. Per questo motivo, Tableau visualizza anche una [Finestra di dialogo di avviso per la correlazione](https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_multiple_base_tables.htm#Relatedn) se si aggiunge una dimensione non correlata alla visualizzazione.

## Dimensioni di congiunzione

Sebbene vi siano ragioni analiticamente rilevanti per visualizzare solo dimensioni non correlate, una "soluzione felice" comune per l’analisi con più tabelle di base è quella di utilizzare anche una dimensione di congiunzione. In presenza di una dimensione di congiunzione, le dimensioni non correlate non vengono più sottoposte a cross join, ma a join esterno. I join esterni possono ancora introdurre valori nulli, ma le intestazioni dei membri delle dimensioni vengono ridotte da ogni possibile combinazione a combinazioni che sono rilevanti per almeno un lato del join esterno. Inoltre, non hanno lo stesso potenziale di impatto sulle prestazioni rispetto ai cross join. Se non esistono altri problemi di correlazione che richiederebbero un'icona di non correlazione, una dimensione di congiunzione mostra invece un'icona di correlazione ![](/tableau/current/it-it/public/desktop/it-it/Img/MFR_icon_related.png "icona di correlazione").

Il messaggio per una dimensione di congiunzione è:

- **In uno spazio**: questa dimensione congiunge i seguenti campi: _<elenco di campi>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione congiungerà i seguenti campi: _<elenco di campi>_
- **Disattivata nel riquadro Dati**: _non si applica, la congiunzione avviene solo in una visualizzazione_

Confronto di dimensioni non correlate con dimensioni congiunte

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Non correlata: cross join</p></td><td><p>Congiunta: join esterno di join interni intermedi</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_tt_unrelateddims.png" alt="Un cross join con una riga per ogni combinazione di Class e Club"><p><span class="caption">Una visualizzazione che mostra un cross join di Class e Club con righe per ogni combinazione di Advanced Songs/Alarm Calls 101/Flying for Fledglings/Nesting Basics with Art/First Aid/Juggling/Photography. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Un join esterno dei risultati di student-class e student-club"><p><span class="caption">Una visualizzazione che mostra i risultati di un join esterno dei join interni Student-Class e Student-Club. Non sono rappresentate tutte le combinazioni di classi e club e sono presenti righe per studenti e club senza classe.</span></p></td></tr></tbody></table>

## Coppia dimensione-misura non correlata

Per informazioni su come vengono calcolati i valori delle misure e perché la correlazione delle dimensioni è importante, consulta [Una digressione su come vengono calcolati i valori delle misure](#computemeasures).

Il messaggio per la misura è:

- **In uno spazio**: questa misura non può essere scomposta in base a dimensioni non correlate: _<elenco di dimensioni>_.
- **Nel riquadro Dati**: se utilizzata, questa misura non verrà scomposta in base a dimensioni non correlate: _<elenco di dimensioni>_
- **Disattivata nel riquadro Dati**: questa misura non è correlata ad alcuna dimensione nella visualizzazione. Se utilizzata, non verrà scomposta.

Il messaggio per la dimensione è:

- **In uno spazio**: questa dimensione non può scomporre misure non correlate: _<elenco di misure>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione non scomporrà misure non correlate: _<elenco di misure>_
- **Disattivata nel riquadro Dati**: questa dimensione non è correlata ad alcuna misura nella visualizzazione. Se utilizzata, non scomporrà i valori delle misure.

Per un filtro non correlato il messaggio è:

- **Nella visualizzazione**: questo campo non è filtrato tramite filtri non correlati: _<filtri>_
- **Nel riquadro Dati**: se utilizzato, questo campo verrà ignorato dai filtri non correlati: _<filtri>_

Il risultato in una visualizzazione è un valore ripetuto per la misura nei valori della dimensione non correlata. Questo comportamento è simile a quando viene utilizzata un’espressione LOD per impostare il livello di aggregazione per una misura a un livello di dettaglio diverso rispetto alla granularità nativa della visualizzazione. Una dimensione non correlata è sostanzialmente ESCLUSA dal calcolo del valore aggregato della misura.

![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_measures_repeated.png "Una visualizzazione in cui il valore di Dues è legato a Club e i Club vengono ripetuti in tutte le classi")

## Non ancora correlati

I campi con potenziali relazioni vengono definiti come [non ancora correlati](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm#notyet) e sono valutati come non correlati nella visualizzazione. La [risoluzione](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm#resolve) di campi non ancora correlati avviene in modo diverso rispetto a quella di campi realmente non correlati (che possono essere solo congiunti), quindi le informazioni spiegano perché sono considerati non correlati.

Il messaggio per la dimensione varia a seconda che questa non sia ancora correlata a un’altra dimensione, misura o filtro.

- Per una coppia dimensione-dimensione, il messaggio per la dimensione è: 
    - **In uno spazio**: le dimensioni non correlate mostrano tutte le possibili combinazioni di valori. Questa dimensione non è ancora correlata e quindi viene considerata come non correlata a quanto segue: _<elenco di dimensioni>_
    - **Nel riquadro Dati**: se utilizzata, questa dimensione non sarà ancora correlata a quanto segue e quindi verrà considerata come non correlata: _<elenco di dimensioni>_
- Per una coppia dimensione-misura, il messaggio per la dimensione è: 
    - **In uno spazio**: questa dimensione non è ancora correlata e quindi non può essere scomposta in quanto segue: _<elenco di misure>_
    - **Nel riquadro Dati**: se utilizzata, questa dimensione non sarà ancora correlata e quindi non verrà scomposta in quanto segue: _<elenco di misure>_
- Per una coppia dimensione-filtro, il messaggio per la dimensione è: 
    - **In uno spazio**: questo campo non è ancora correlato a questi filtri e quindi viene ignorato: _<elenco di filtri>_
    - **Nel riquadro Dati**: se utilizzato, questo campo non sarà ancora correlato ai filtri non correlati e quindi verrà ignorato: _<elenco di filtri>_

Il messaggio per la misura varia a seconda che questa non sia ancora correlata a una dimensione o a un filtro.

- Per una coppia misura-dimensione, il messaggio per la misura è: 
    - **In uno spazio**: questa misura non è ancora correlata e quindi non può essere scomposta in base a quanto segue: _<elenco di dimensioni>_
    - **Nel riquadro Dati**: se utilizzata, questa misura non sarà ancora correlata e quindi non sarà scomposta in base a quanto segue: _<elenco di dimensioni>_
- Per una coppia misura-filtro il messaggio per la misura è: 
    - **In uno spazio**: questo campo non è ancora correlato a questi filtri e quindi viene ignorato: _<elenco di filtri>_
    - **Nel riquadro Dati**: se utilizzato, questo campo non sarà ancora correlato ai filtri non correlati e quindi verrà ignorato: _<elenco di filtri>_

Per informazioni su come vengono calcolati i valori delle misure e perché la correlazione delle dimensioni è importante, consulta [Una digressione su come vengono calcolati i valori delle misure](#computemeasures).

## Correlati in modo ambiguo

I campi con più di una possibile relazione attiva vengono definiti [ambiguamente correlati](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm#ambiguously) e sono valutati come non correlati nella visualizzazione. La [risoluzione](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm#resolve) dei campi ambiguamente correlati avviene in modo diverso rispetto a quella dei campi realmente non correlati (che possono essere solo congiunti), quindi le informazioni spiegano perché sono considerati non correlati.

Il messaggio per la dimensione è:

- **In uno spazio**: questa dimensione è ambiguamente correlata e quindi non può essere scomposta in quanto segue: _<elenco di misure>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione sarà ambiguamente correlata e quindi non verrà scomposta in quanto segue: _<elenco di misure>_

Il messaggio per la misura varia a seconda che l’ambiguità riguardi una dimensione o un filtro.

- Per una coppia misura-dimensione, il messaggio per la misura è: 
    - **In uno spazio**: questa misura è ambiguamente correlata e quindi non può essere scomposta in base a quanto segue: _<elenco di dimensioni>_
    - **Nel riquadro Dati**: se utilizzata, questa misura sarà ambiguamente correlata e quindi non sarà scomposta in base a quanto segue: _<elenco di dimensioni>_
- Per una coppia misura-filtro il messaggio per la misura è: 
    - **In uno spazio**: questa misura è ambiguamente correlata a questi filtri e quindi viene ignorata: _<elenco di filtri>_
    - **Nel riquadro Dati**: se utilizzata, questa misura sarà ambiguamente correlata e pertanto verrà ignorata dai seguenti filtri: _<elenco di filtri>_

Per informazioni su come vengono calcolati i valori delle misure e perché la correlazione delle dimensioni è importante, consulta [Una digressione su come vengono calcolati i valori delle misure](#computemeasures).

## Misura da una tabella condivisa

Quando si utilizza una dimensione da una tabella condivisa (ad esempio Students), questa congiunge le dimensioni di tabelle altrimenti non correlate (ad esempio Classes e Clubs). Ma cosa succede se invece di una dimensione si utilizza una misura della tabella Students? Le misure non possono essere congiunte.

![Un modello di dati con due tabelle di base, Classes e Clubs, e una tabella condivisa, Students](/tableau/current/it-it/public/desktop/it-it/Img/mfr_basic_3table_model.png)

Nel caso in cui siano visualizzate insieme dimensioni non correlate, la misura non può essere scomposta simultaneamente in base a tali dimensioni. Per informazioni su come vengono calcolati i valori delle misure e perché la correlazione delle dimensioni è importante, consulta [Una digressione su come vengono calcolati i valori delle misure](#computemeasures). In questo caso, consideriamo la misura come se non fosse correlata alla combinazione di dimensioni, anche se sarebbe correlata a nessuna delle dimensioni singolarmente.

Per risolvere questo tipo di ambiguità ed evitare che la misura venga limitata all’ambito tabella, le dimensioni non correlate potrebbero essere congiunte oppure una o più dimensioni potrebbero essere rimosse finché non ci sarà un percorso di relazione chiaro per aggregare la misura.

### Tutte le dimensioni sono non correlate tra loro

Il messaggio per una misura condivisa tra dimensioni non correlate è:

- **In uno spazio**: questa misura può essere scomposta solo in base a una di queste dimensioni alla volta: _<elenco puntato di dimensioni>_
- **Nel riquadro Dati**: se utilizzata, questa misura può essere scomposta solo in base a una di queste dimensioni alla volta: _<elenco puntato di dimensioni>_

Il messaggio per ognuna delle dimensioni è:

- **In uno spazio**: questa dimensione non può scomporre la misura _<misura>_ in combinazione con le seguenti dimensioni: _<elenco puntato di dimensioni>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione non può scomporre la misura _<misura>_ in combinazione con le seguenti dimensioni: _<elenco puntato di dimensioni>_

### Alcune dimensioni sono correlate tra loro

Se alcune dimensioni sono correlate tra loro, le dimensioni correlate potrebbero scomporre la misura in assenza della dimensione non correlata. È utile sapere se alcune dimensioni sono correlate tra loro. Ad esempio, se viene creata una visualizzazione con le dimensioni correlate Dim1 e Dim2 e una dimensione DimA che non è correlata a nessuna delle due, una misura della tabella condivisa non sarà ugualmente non correlata a tutte e tre le dimensioni. Dim1 e Dim2 non sono in conflitto tra loro, ma entrambi sono in conflitto con DimA. Per risolvere il problema rimuovendo i campi, è possibile rimuovere solo DimA oppure sia Dim1 che Dim2.

In questa situazione le dimensioni vengono elencate in gruppi nel messaggio di informazioni.

Il messaggio per la misura condivisa tra gruppi di dimensioni non correlate è:

- **In uno spazio**: questa misura può essere scomposta solo in base a uno dei seguenti gruppi di dimensioni alla volta: _<elenco puntato di dimensioni>_
- **Nel riquadro Dati**: se utilizzata, questa misura può essere scomposta solo in base a uno dei seguenti gruppi di dimensioni alla volta: _<elenco puntato di dimensioni>_

Il messaggio per ognuna delle dimensioni è:

- **In uno spazio**: questa dimensione non può scomporre la misura _<misura>_ in combinazione con i seguenti gruppi di dimensioni: _<elenco puntato di dimensioni>_
- **Nel riquadro Dati**: se utilizzata, questa dimensione non può scomporre la misura _<misura>_ in combinazione con i seguenti gruppi di dimensioni: _<elenco puntato di dimensioni>_

## Misura correlata

Quando una misura è correlata ad alcune dimensioni nella visualizzazione ma non ad altre, la misura potrebbe avere un messaggio aggiuntivo nel riquadro informazioni che spiega a quali dimensioni è correlata. Ciò può aiutare a spiegare come viene aggregata la misura. Questo messaggio appare solo quando la misura non è correlata a una dimensione nella visualizzazione. Altrimenti, è comportamento standard che la misura venga aggregata al livello di dettaglio delle misure correlate.

Il messaggio per la misura è:

- **In uno spazio**: questa misura è aggregata al livello di dettaglio delle dimensioni correlate: _<dimensioni nella visualizzazione a cui è correlata questa misura>_
- **Nel riquadro Dati**: se utilizzata, questa misura verrà aggregata al livello di dettaglio delle dimensioni correlate: _<dimensioni nella visualizzazione a cui è correlata questa misura>_

Questo messaggio ha lo scopo di aiutare a identificare quale dimensione o quali dimensioni vengono prese in considerazione quando viene calcolato il valore della misura. Per informazioni su come vengono calcolati i valori delle misure e perché la correlazione delle dimensioni è importante, consulta [Una digressione su come vengono calcolati i valori delle misure](#computemeasures).

## Filtri

La correlazione viene valutata anche per i campi nello spazio Filtri rispetto ai campi altrimenti attivi nella visualizzazione.

Vengono visualizzati un’icona e un riquadro informazioni quando un filtro risulta non correlato ad almeno un campo nella visualizzazione. È presente un riquadro informazioni sia per il campo del filtro che per il campo nella visualizzazione.

Il messaggio per un filtro è: 

- **Filtro non correlato**: questo filtro non si applica a campi non correlati: _<campi>_
- **Filtro ambiguo**: questo filtro ignora le seguenti misure perché è ambiguamente correlato ad esse: _<elenco di misure>_
- **Filtro non ancora correlato**: questo filtro ignora i seguenti campi perché non è ancora correlato ad essi: _<elenco di campi>_

Il comportamento dei filtri dipende anche dalla loro correlazione con altri campi nella visualizzazione. Un filtro non influisce sui valori dei campi a cui non è correlato. A meno che il filtro non sia impostato su nessun valore (escludendo tutto o non includendo nulla), la visualizzazione rimarrà invariata per tutti i campi non correlati al filtro. Tuttavia, deselezionando ogni opzione nel filtro verrà restituita una visualizzazione vuota.

![Una visualizzazione con un filtro non correlato, che dimostra che la deselezione delle opzioni nel controllo filtro interattivo non influisce sulla visualizzazione](/tableau/current/it-it/public/desktop/it-it/Img/mfr_tt_unrelatedfilter.png)

Due screenshot della visualizzazione con un filtro non correlato, che dimostra che la deselezione delle opzioni nel controllo filtro interattivo non influisce sulla visualizzazione

I campi correlati vengono filtrati come previsto. In una visualizzazione più complessa che include una combinazione di campi correlati e non correlati (ad esempio in un contesto di congiunzione), il filtro avrà effetto solo sui valori correlati al campo del filtro.

## Una digressione su come vengono calcolati i valori delle misure

Quando una misura non è correlata a una dimensione, non può essere scomposta in base ai membri di quella dimensione (vale a dire, non è possibile scomporre la durata media di una class per club quando i club non hanno una durata di class). La misura verrà invece aggregata a un livello diverso rispetto alle intestazioni dei membri delle dimensioni nella vista.

Terminologia per dimensioni e misure

In Tableau, le _misure_ sono _aggregazioni_: vengono aggregate fino alla _granularità_ impostata dalle _dimensioni_ nella vista. Il valore di una misura dipende quindi dal contesto delle dimensioni. Ad esempio, il “numero di confezioni di cereali” varia a seconda dal fatto che intendiamo l’inventario totale o il numero di confezioni per ogni marchio.

Le _dimensioni_ in genere sono campi categorici, come il paese o il marchio. In Tableau, le dimensioni impostano la granularità, o il _livello di dettaglio_, della vista. In genere desideriamo raggruppare i dati in indicatori in base a una combinazione di categorie. Le dimensioni che utilizziamo per creare la vista determinano quanti indicatori sono disponibili.

L’_aggregazione_ si riferisce alla modalità di combinazione dei dati. L’aggregazione predefinita di Tableau è SUM. È possibile modificare l’aggregazione in altre opzioni, come la media, la mediana, il conteggio dei valori univoci, il minimo e così via. La _granularità_ si riferisce a quanto è dettagliata o ripartita la misura: un elemento che è controllato dalle dimensioni correlate. A meno che la granularità della misura non sia a livello di riga (ovvero disaggregata), il relativo valore deve essere aggregato.

#### Esempio

![una tabella di valori per il numero di confezioni di cereali, per cinque marchi e tre dimensioni delle confezioni](/tableau/current/it-it/public/desktop/it-it/Img/mfr_ex_cereal_rawdata.png)

**Qual è il valore di “numero di confezioni di cereali”?**

Dipende dal tipo di aggregazione e dalla granularità impostate dalle dimensioni.

- Aggregazioni:
    - Somma (o totale)
    - Media
- Granularità:
    - Con ambito tabella/completamente aggregato (le barre blu nell’esempio)
    - Ripartizione in base alla dimensione **Marchio** (le barre colorate nell’esempio)

![Una dashboard con quattro visualizzazioni, una per la somma del numero di confezioni con ambito tabella (54), una con il numero medio di confezioni con ambito tabella (6), quindi le versioni di queste due visualizzazioni ripartite per i cinque marchi](/tableau/current/it-it/public/desktop/it-it/Img/mfr_ex_cereal.png)

### Il valore di una misura segue i membri della dimensione

Il valore di una misura è determinato dalle dimensioni a cui è correlata. Una misura senza una dimensione correlata è limitata all’ambito della tabella. Una misura con una dimensione correlata viene scomposta in base ai membri della dimensione correlata (vale a dire, il valore della misura viene calcolato per ciascun membro della dimensione). Se i membri di una dimensione correlata vengono ripetuti a causa della presenza di una dimensione non correlata, i valori della misura vengono ripetuti in base ai membri della sua dimensione.

1. Una misura senza dimensione è limitata all’ambito della tabella in base al suo valore complessivo.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_measures_tablescoped.png)
2. Una misura, in presenza solo di una dimensione non correlata, viene limitata all’ambito della tabella e ripetuta per i membri della dimensione non correlata.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_measures_tablescoped_unrelated.png)
3. Una misura in presenza di una dimensione correlata viene scomposta in modo più granulare e il suo valore viene calcolato per ogni membro della dimensione correlata.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_measures_broken_down.png)
4. Una misura, in presenza di una dimensione non correlata e di una dimensione correlata, viene scomposta in base alla dimensione a cui è correlata. Ogni volta che i membri della dimensione correlata vengono ripetuti per dimensioni non correlate, il valore della misura viene segue il membro della dimensione correlata.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_measures_broken_down_and_repeated.png)
    
    Poiché dues è definito per club, il valore di dues per ogni club viene ripetuto ogni volta che club viene ripetuto.