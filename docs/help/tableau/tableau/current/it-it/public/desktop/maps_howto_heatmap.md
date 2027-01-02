---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 458e98e0aa1dc7db5a8a6c82621678444b96c98b924e38ab85bc0ea06f7be9ea
title: Mappe che mostrano la densità o i trend
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_howto_heatmap.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_howto_heatmap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ca793694e549d674d4b56923510e1b87be8d07e7ad04ef0858716b0b38fd4f4
description: Create density maps (heatmaps) that reveal concentration of overlapping marks.
---
[Passa al contenuto principale](#main-content)

# Creare mappe termiche che mostrano i trend o la densità in Tableau

In Tableau puoi creare mappe per mostrare gli schemi o le relative concentrazioni che potrebbero altrimenti essere nascoste a causa della sovrapposizione degli indicatori su una mappa. Un tipo di mappa comune per questo è una mappa di densità, chiamata anche mappa termica. Tableau crea le mappe di densità raggruppando gli indicatori sovrapposti e codificandoli con colori in base al numero di indicatori nel gruppo.

Le mappe di densità consentono di identificare le posizioni con un numero maggiore o minore di punti dati. Sono più efficaci quando si lavora con un set di dati contenente molti punti dati in cui vi è una sostanziale sovrapposizione tra i segni sulla mappa.

## La tua origine dati

Per creare una mappa della densità, l’origine dati deve contenere la geometria del punto, le coordinate di latitudine e longitudine o i nomi di località (se riconosciuti come tali da Tableau).

Tableau è in grado di riconoscere i nomi delle località e di creare una mappa di densità utilizzando le posizioni dei punti assegnate alle posizioni di geocodifica di Tableau, sebbene le mappe di densità siano più efficaci se i dati sulla posizione sono molto precisi come nel caso delle coordinate in uno spazio limitato. Gli indicatori di densità funzionano meglio nei punti in cui le posizioni specifiche cambiano continuamente e in modo uniforme nello spazio rispetto ai valori vincolati a posizioni distinte come distretti amministrativi o quartieri.

## Blocchi di base della mappa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Spazio Colonne</b>:</td><td><i>Longitudine</i> (dimensione continua, ruolo geografico di longitudine assegnato)</td></tr><tr><td><b>Spazio Righe</b>:</td><td><i>Latitudine</i> (dimensione continua, ruolo geografico di latitudine assegnato)</td></tr><tr><td><b>Dettaglio:</b></td><td>Uno o più campi con molti punti dati sottostanti</td></tr><tr><td><b>Tipo di indicatore</b>:</td><td><i>Densità</i></td></tr></tbody></table>

## Creare la vista mappa

Dal menù a discesa del tipo di marcatore, scegli Densità per far sì che Tableau calcoli una superficie di densità nella vista. La superficie di densità viene ricalcolata quando esegui lo zoom o filtri i dati nei restanti indicatori. Quando utilizzi le pagine o una vista a piccoli multipli, la densità viene calcolata nell’intero dominio di dati per l’analisi comparativa.

Per seguire questo esempio, scarica la [cartella di lavoro di esempio Creare mappe termiche in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/heatmap_taxi_howto/TaxiPickups) (fai clic su Scarica nell’angolo superiore destro) e aprila in Tableau Desktop.

1. Apri una nuova cartella di lavoro e connettiti a un’origine dati.
    
    In questa origine dati di esempio, i campi sono denominati Latitudine salita a bordo e Longitudine salita a bordo. Assicurati che al campo della latitudine sia assegnato il ruolo geografico Latitudine salita a bordo e che al campo della longitudine sia assegnato il ruolo geografico Longitudine salita a bordo.
    
    Per maggiori informazioni, consulta [Assegnare un ruolo geografico a un campo](https://help.tableau.com/current/pro/desktop/it-it/maps_geographicroles.htm#AssignRole).
2. Nel riquadro Dati, seleziona sia la latitudine di prelievo sia la longitudine di prelievo e trascinale nel canvas.
    
    I campi Latitudine e Longitudine vengono aggiunti agli spazi Colonne e Righe e viene creata una vista mappa con un punto dati.
    
    ![Un piccolo punto dati blu su New York. Viene eseguito uno zoom indietro della mappa per mostrare diversi stati della costa orientale.](/tableau/current/it-it/public/desktop/it-it/Img/maps_density_avg.png)
3. Poi aggiungi gli indicatori distinti alla vista. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sull’ID e trascinalo su Dettagli nella scheda Indicatori. Poiché ogni salita a bordo presenta un proprio ID, questa azione consente di spezzare gli indicatori e distinguere una salita a bordo dall’altra sulla mappa.
    
    Un avviso ti informerà che il campo aggiunto può contenere più del valore massimo consigliato di 1000. Seleziona Aggiungi tutti i membri.
    
    ![Mappa di densità.](/tableau/current/it-it/public/desktop/it-it/Img/density_ID.png)
    
    La vista mappa viene aggiornata per mostrare ogni posizione della salita a bordo nell’origine dati. Poiché ogni posizione si trova a Manhattan, la mappa verrà ingrandita per mettere a fuoco Manhattan a New York City.
    
    **Nota**: per creare il livello di zoom desiderato potrebbe essere necessario filtrare alcuni punti dati dalla vista.
4. Nella scheda Indicatori, modifica il tipo di indicatore in Densità selezionando il menu a discesa a destra di Automatico e selezionando quindi Densità.  
    ![Elenco a discesa del tipo di indicatore che mostra una serie di tipi di indicatore, da Automatico a opzioni specializzate come Barra, Linea, Area e altro ancora.](/tableau/current/it-it/public/desktop/it-it/Img/marktypes_3.png)
5. Viene creata la mappa di base della densità.  
    ![Mappa della densità blu delle salite a bordo in taxi a Manhattan.](/tableau/current/it-it/public/desktop/it-it/Img/maps_density_density.png)  
    Puoi osservare che il centro città è l’area dove avvengono più salite a bordo in taxi e puoi regolare ulteriormente la zona di interesse utilizzando lo strumento zoom. Ingrandendo e rimpicciolendo la mappa, la densità verrà ricalcolata.
    
    Puoi selezionare un singolo punto dati da qualsiasi punto della mappa di densità. Questi indicatori presentano, per impostazione predefinita, la dimensione di 10 pixel e il colore blu. Non è possibile modificare dimensione e colore per gli indicatori sottostanti.  
    ![Mappa di Manhattan che mostra una mappa termica dei punti di prelievo dei taxi.](/tableau/current/it-it/public/desktop/it-it/Img/maps_density_identifyPoint.png)
    
    Ingrandisci le varie parti della mappa per analizzare i tuoi dati. Selezione, informazioni, etichette e passaggio del mouse funzionano tutti in base agli indicatori nello zoom della vista. Le mappe di densità non presentano una visualizzazione fissa o costante e verranno sempre ricalcolate durante lo zoom.

## Modificare l’aspetto  

Puoi regolare il colore, l’intensità e la dimensione degli indicatori per analizzare i dati sulla mappa della densità.  

**Colore**: modifica i colori della mappa di densità selezionando Colore dalla scheda Indicatori. Scegli tra tavolozze di colori a dieci densità o una qualsiasi tavolozza di colori esistente. Le tavolozze dei colori della densità sono personalizzate per funzionare su mappe a base chiara o scura.

![Menu a discesa della tavolozza dei colori che mostra le tavolozze della densità.](/tableau/current/it-it/public/desktop/it-it/Img/maps_density_color.png)

**Nota:** se l’origine dati contiene dei valori negativi, questi verranno visualizzati anche quando si aggiunge un campo di misurazione a Colore. Usa una tavolozza divergente per una chiara distinzione tra valori positivi e negativi.

Intensità: nel menu Colore, utilizza il dispositivo di scorrimento Intensità per aumentare o diminuire la vivacità della mappa. Ad esempio, aumentando la densità, si abbassano i punti di "massimo calore" nei dati in modo da poterne visualizzare un numero maggiore.

Nell’immagine seguente, la mappa a bassa intensità è impostata al 50% e la mappa ad alta intensità è impostata al 75%.  
![Due mappe di densità affiancate: una a bassa intensità e una ad alta intensità.](/tableau/current/it-it/public/desktop/it-it/Img/maps_density_intensity.png)  

**Dimensioni**: puoi usare lo spazio Dimensione per modificare la dimensione degli indicatori di densità. Fai clic su Dimensione per mostrare il cursore dimensioni. Regola il cursore per aumentare o diminuire la dimensione dei gruppi di indicatori che costituiscono la mappa di densità.