---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe83c2bbe49b0c7fcec2af4555436c0392acbff239283190a1165b5699c09918
title: Parametri spaziali e operatori
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb93f73b449ef2cf3b07956f8ae416ae576757ec291844350cf098c1e6cbbaf0
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Parametri spaziali e operatori

## Parametri spaziali

È possibile creare un parametro spaziale da utilizzare nei calcoli a partire da dati spaziali. È possibile caricare parametri spaziali da un'origine dati oppure utilizzare il testo noto (WKT) per creare parametri spaziali in Tableau. Un parametro spaziale può essere un punto, un poligono, un multipoligono, una linea o una raccolta omogenea di questi tipi. Utilizza i parametri spaziali nello stesso modo in cui si utilizzano altri parametri in Tableau, ad esempio controlli parametro, azioni parametro e valori dinamici.

A partire da Tableau 25.2, è possibile utilizzare un parametro del riquadro della vista della mappa dinamica per impostare un parametro del valore dei dati spaziali sul rettangolo che è il riquadro della vista della mappa. Questa funzionalità consente di creare visualizzazioni di mappe più interattive e reattive. Per ulteriori informazioni, consulta [Parametri del riquadro di visualizzazione del browser della mappa](https://help.tableau.com/current/pro/desktop/it-it/Map_Viewport_Parameters.htm).

**Nota:** i parametri spaziali possono essere creati solo con campi di dati spaziali, come le coordinate di latitudine e longitudine. Non possono essere creati con campi stringa di testo. Ad esempio, un campo Paese è una stringa di testo a cui viene applicato un ruolo geografico, ma si tratta comunque di una stringa di testo.

### Creare un parametro spaziale

Per creare un parametro dal riquadro Dati:

1. Fai clic sulla freccia a discesa nell’angolo in alto a destra e seleziona Crea parametro.
    
    In alternativa, puoi fare clic con il pulsante destro del mouse su un campo e selezionare Crea parametro.  
      
    ![Finestra di dialogo per la creazione di un parametro.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_create.png)
2. Nella finestra di dialogo Crea parametro, assegna un nome al parametro spaziale:
3. Aprire il menu a discesa Tipo di dati e selezionare Spaziale.  
      
    ![Elenco a discesa del tipo di dati nella finestra di dialogo per creare un parametro con il tipo spaziale evidenziato.](/tableau/current/it-it/public/desktop/it-it/Img/spatialtype_parameter.png)
4. In Valori consentiti, seleziona Tutto o Elenco.  
    Seleziona Elenco per popolare i valori tramite WKT o da un campo. Per i parametri di dominio Elenco, ti consigliamo di utilizzare un alias quando assegni un nome al parametro. Ad esempio, invece di chiamare il parametro spaziale POINT(-73.9856 40.7484079), chiamalo Empire State Building. L'uso di un alias è disponibile solo per i parametri di dominio Elenco.
5. Aprire il menu a discesa accanto a Aggiungi valori da e seleziona un campo. Puoi anche digitare i valori WKT direttamente nella griglia.
6. Seleziona OK.

Il parametro spaziale viene aggiunto nella parte inferiore del riquadro Dati sotto la sezione Parametri.

### Visualizzare il parametro spaziale

Per visualizzare il parametro spaziale, utilizza il parametro in un calcolo.

1. Seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo che si apre, assegna un nome al campo calcolato.
3. Nell'Editor di calcolo, trascina il parametro e rilascialo nella formula.
4. Seleziona OK.

Il nuovo campo calcolato viene aggiunto al riquadro Dati. È presente = davanti all'icona del tipo di dati per indicare che si tratta di un campo calcolato. Ora puoi visualizzare il tuo parametro trascinandolo su un livello della mappa o facendo doppio clic sul campo.

È possibile modificare i valori dei parametri utilizzando un controllo parametro, un'azione parametro o un parametro dinamico.

### Mostrare un controllo parametro spaziale nella visualizzazione

Un controllo parametro è una scheda del foglio di lavoro che modifica il valore del parametro. Sono simili alle schede dei filtri in quanto contengono controlli che modificano la vista.

Per mostrare il controllo parametro, fai clic con il pulsante destro del mouse (Control-clic Mac) sul parametro nel riquadro Dati e seleziona Mostra parametro.  
  
![Menu contestuale dei parametri con l'opzione Mostra parametro evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/parameter_save.png)  

Il controllo parametro spaziale può essere utilizzato in diversi modi. Come controllo di immissione, puoi digitare WKT per impostare il valore del parametro oppure puoi digitare l'alias del parametro. È anche possibile utilizzare controlli elenco o a discesa per visualizzare i parametri spaziali.

Per ulteriori informazioni sui parametri e su come utilizzarli, consulta [Creare parametri](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm).

## Operatori spaziali

A partire dalla versione 24.3 di Tableau, è possibile utilizzare gli operatori spaziali nei calcoli.

Per maggiori informazioni sui campi calcolati e su come utilizzarli, consulta [Creare un campo calcolato semplice in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_formulas.htm).

### Creare un campo calcolato utilizzando un operatore spaziale

1. In un foglio di lavoro in Tableau, seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo che si apre, assegna un nome al campo calcolato.
3. Nell'editor di calcolo, utilizza un operatore spaziale nella formula.
    
    Ad esempio: UNION(\[Geometry\])
4. Seleziona OK.

Il nuovo campo calcolato viene aggiunto al riquadro Dati. L’icona del tipo di dati è preceduta dall’icona ![Segno di uguale e icona del globo per indicare un campo spaziale calcolato.](/tableau/current/it-it/public/desktop/it-it/Img/spatialcalculatedfieldlogo_28x15.png) per indicare che si tratta di un campo calcolato utilizzato con un operatore spaziale.

### Operatori spaziali disponibili in Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operatore</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcola le porzioni di regioni rimanenti quando tutte le regioni nel secondo argomento vengono ricavate dal primo argomento in aree sovrapposte. Scarta le regioni del secondo argomento nelle aree che non si sovrappongono.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Esempio</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/spatialoperator_difference.png" alt="Diagramma di Venn in cui è riempito solo il lato sinistro e non quello centrale, accanto a due aree geografiche che mostrano solo la differenza tra le due."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operatore</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcola e restituisce le porzioni delle regioni nel secondo argomento che si sovrappongono alle regioni nel primo argomento.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Esempio</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operatore</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcola tutte le porzioni di regioni del secondo argomento che si sovrappongono alle regioni del primo argomento e le scarta da entrambi. Restituisce le porzioni rimanenti delle regioni da entrambi gli argomenti.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Esempio</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/spatialoperator_symdifference.png" alt="Diagramma di Venn con la parte centrale scartata accanto a una mappa di due insiemi di dati spaziali con area sovrapposta scartata."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operatore</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Unione monadica (un parametro) </strong></p><p>Sintassi: <code>Union (Spatial)</code></p><ul><li><p>Punti e stringhe lineari: restituisce l'input originale.</p></li><li><p>Poligoni: calcola l'unione spaziale, dissolvendo tutti i poligoni distinti in un multipoligono in poligoni più grandi ovunque si sovrappongano. Restituisce un multipoligono (che talvolta è costituito da un poligono).</p></li></ul><p><strong>Unione diadica (due parametri) </strong></p><p>Sintassi: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Punti e stringhe lineari: combina tutti gli elementi di ogni tipo da entrambi i parametri.</p></li><li><p>Poligoni: esegue l'unificazione spaziale, dissolvendo tutti i poligoni di entrambi i parametri in poligoni più grandi ovunque si sovrappongano. Restituisce un multipoligono (che talvolta è costituito da un poligono).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Esempio</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/spatialoperator_union.png" alt="Una mappa dello stato di Washington con tutte le città indicate dal rispettivo poligono accanto al contorno dello stato di Washington dopo che è stato utilizzato l'operatore spaziale Union in un campo calcolato."></p></td></tr></tbody></table>