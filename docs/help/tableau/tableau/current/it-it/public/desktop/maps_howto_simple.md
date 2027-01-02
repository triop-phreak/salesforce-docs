---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6e7ffa64fe7469882ed12e7e863718b12a7503fd0754a5565dffac213f95953
title: Creare una mappa semplice
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9304fc3b20c8653cc7b6b700a72996c2246b892fb346f816db4890a58fb3edac
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare una mappa semplice

Puoi creare diversi tipi di mappe per l’analisi geografica in Tableau. Se con le mappe sei alle prime armi o se semplicemente desideri sfruttare le capacità integrate per le mappe offerte in Tableau, puoi creare una mappa a punti semplice o con riempimento (poligono) simile a quelle proposte negli esempi di seguito.

**Prerequisiti**: per creare una mappa semplice, l’origine dati deve contenere i dati sulle località (ad esempio i nomi delle località o le coordinate di latitudine e longitudine). Se l’origine dati non contiene dati sulle località, consulta la sezione [Dati delle mappe](https://help.tableau.com/current/public/desktop/it-it/maps_data.htm) per scoprire le modalità per collegarti ai dati sulle località.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/maps_simple6.png" alt="Mappa a punti degli Stati Uniti con dati sulle vendite per stato codificati in base alle dimensioni dell’indicatore."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/maps_simple5.png" alt="Semplice mappa colorata degli Stati Uniti."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

In questa sezione è presente un esempio che illustra come creare una mappa semplice. Per seguire l’esempio riportato di seguito, apri Tableau Desktop e connettiti all’origine dati **Esempio - Superstore** fornita con Tableau.

## Creare una mappa a punti semplice

1. Passa a un foglio di lavoro.
2. Nel riquadro **Dati**, apri la cartella Posizione e fai doppio clic su Stato .
    
    Viene creata automaticamente una vista mappa poiché il campo Stato è un campo geografico. Per maggiori informazioni sui campi geografici e su come crearli, consulta [Assegnare un ruolo geografico a un campo](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm#AssignRole).
    
    ![Mappa a punti semplice.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple1.png)
3. Dall’area Ordini del riquadro Dati, trascina **Vendite** su **Dimensione** nella scheda Indicatori.
    
    I punti dati sulla mappa vengono aggiornati per mostrare in modo proporzionale la quantità di vendite.
    
    ![Mappa a punti degli Stati Uniti con dati sulle vendite per stato codificati in base alle dimensioni dell’indicatore.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple2.png)
4. Seleziona **Mappe** > **Livelli di sfondo**.
5. Nel riquadro Sfondo, fai clic sul menu a discesa Stile e seleziona Normale.
6. In Livelli mappa di sfondo, deseleziona Nomi paesi/aree. La mappa di sfondo viene aggiornata con le nuove impostazioni.  
    ![Una mappa a punti degli Stati Uniti con dati sulle vendite per stato codificati nelle Dimensioni dell’indicatore e con il riquadro Livello di sfondo visualizzato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple7.png)

## Creare una mappa semplice con riempimento (poligono)

1. Passa a un nuovo foglio di lavoro.
2. Nel riquadro **Dati**, apri la cartella Posizione e fai doppio clic su **Stato** .
    
    Viene creata automaticamente una vista mappa.
    
    ![Mappa a punti semplice.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple1.png)
3. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona **Mappa**.
    
    ![Menu a discesa Tipo di indicatore.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple3.png)
    
    La vista mappa viene aggiornata in una mappa con riempimento (poligono).
    
    ![Mappa degli Stati Uniti con i confini degli stati.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple4.png)
4. Dall’area Ordini del riquadro Dati, trascina **Vendite** su **Colore** nella scheda Indicatori.
    
    I poligoni sulla mappa vengono aggiornati per mostrare la quantità di vendite mediante il colore.
    
    ![Semplice mappa colorata degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple5.png)

## Creare una mappa termica (mappa di densità)

Le mappe termiche, note anche come mappe di densità, consentono di identificare le posizioni con un numero maggiore o minore di punti dati. Le mappe termiche sono più efficaci quando si lavora con un set di dati contenente molti punti dati in cui vi è una sostanziale sovrapposizione tra i segni sulla mappa.

Per maggiori informazioni sulle mappe termiche e su come crearle e personalizzarle, consulta [Creare mappe termiche che mostrano i trend o la densità in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_howto_heatmap.htm).

Per seguire questo esempio, scarica la [cartella di lavoro di esempio heatmap\_taxi\_howto.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/it-it/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Fai clic su Scarica nell’angolo in alto a destra) e aprila in Tableau Desktop.

1. Passa a un nuovo foglio di lavoro.
2. Dal riquadro Dati, trascina la latitudine di prelievo e la longitudine di prelievo nel canvas.

Viene creata automaticamente una vista mappa.  
![Una mappa di New York City con un singolo punto blu che rappresenta il punto di prelievo di un taxi.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple10.png)

Nota: poiché Tableau sta calcolando la media della latitudine e della longitudine dei dati, sul canvas è presente un solo indicatore. Questo si aggiornerà quando aggiungi una misura.

1. Trascina un campo misura, come l’ID, su Dettagli nella scheda Indicatori.
2. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Densità.  
    ![Menu a discesa Tipo di indicatore.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple3.png)

Gli indicatori si aggiornano sulla mappa per mostrare la concentrazione di taxi per località. I

colori più scuri indicano le posizioni con più prelievi e i colori più chiari indicano le posizioni con meno prelievi.  
![Una mappa della densità dei punti di prelievo dei taxi a New York City.](/tableau/current/it-it/public/desktop/it-it/Img/maps_simple9.png)

## Vedi anche:

[Concetti di mapping in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build.htm)

[Creare mappe in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build2.htm)

[Personalizzare l’aspetto della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_options.htm)