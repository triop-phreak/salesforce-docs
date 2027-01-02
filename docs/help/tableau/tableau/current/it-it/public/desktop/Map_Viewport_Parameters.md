---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17630dcd62052fff3bc41f02a5541354c4a29e2d5fc9ac91f327d077de4ea382
title: Parametri del riquadro di visualizzazione del browser della mappa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c441e1a70f7b00cbcdf8de06182e816bb0d3dc459b00a4ba96a0293900280d60
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Parametri del riquadro di visualizzazione del browser della mappa

## Che cos’è un riquadro di visualizzazione del browser della mappa?

Un riquadro di visualizzazione del browser della mappa in Tableau corrisponde all’area della mappa attualmente visibile. Ogni istanza di una mappa, sia in un foglio di lavoro che in una dashboard, include un proprio riquadro di visualizzazione. È possibile considerare un riquadro di visualizzazione come una finestra di dimensioni e forma variabili che ti consente di visualizzare diverse parti della mappa. Ad esempio, puoi visualizzare una mappa ingrandita su un’area geografica specifica oppure ridotta per mostrare una maggiore quantità di dati geografici. È la stessa mappa, ma l’area visibile è diversa.

Riquadro di visualizzazione del browser della mappa con ingrandimento su un’area geografica specifica.  
  
![Riquadro di visualizzazione del browser della mappa con ingrandimento sullo stato di Washington.](/tableau/current/it-it/public/desktop/it-it/Img/Map_Viewport_zoomed_in.png)

Riquadro di visualizzazione del browser della mappa ridotto per mostrare una maggiore quantità di informazioni geografiche.  
  
![Riquadro di visualizzazione del browser della mappa ridotto per mostrare gli Stati Uniti, il Canada e parte del Sud America.](/tableau/current/it-it/public/desktop/it-it/Img/map_viewport_zoomed_out.png)

Comprendendo e utilizzando i parametri del riquadro di visualizzazione dinamica del browser della mappa, puoi creare visualizzazioni di mappe più coinvolgenti e interattive in Tableau.

## Perché utilizzare i parametri del riquadro di visualizzazione dinamica del browser della mappa?

Puoi utilizzare i parametri del riquadro di visualizzazione dinamica del browser della mappa in Tableau per impostare un parametro del valore dei dati spaziali sul rettangolo che rappresenta il riquadro di visualizzazione del browser della mappa. Questo parametro viene aggiornato automaticamente a ogni azione di zoom e panoramica sulla mappa, non solo all’apertura della cartella di lavoro. Il riquadro di visualizzazione funziona anche quando si utilizza la funzionalità di ricerca su mappa. Questa funzionalità consente di creare visualizzazioni di mappe più interattive e reattive.

Ecco alcuni modi per utilizzare i parametri del riquadro di visualizzazione dinamica del browser della mappa:

**Filtrare punti**: utilizza il [calcolo Intersect](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_spatial.htm#intersects) per filtrare i punti che si intersecano con il riquadro di visualizzazione del browser della mappa corrente.

**Regolare le dimensioni degli indicatori**: utilizza il [calcolo Area](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_spatial.htm#area) per regolare le dimensioni degli indicatori in base alle dimensioni del riquadro di visualizzazione.

**Creare nuovi poligoni della mappa**: utilizza gli [operatori spaziali](https://help.tableau.com/current/pro/desktop/it-it/spatial_parameters.htm#spatial-operators) per confrontare diversi poligoni della mappa, generando nuovi poligoni in base al riquadro di visualizzazione corrente.

**Visualizzare direttamente il parametro**: puoi visualizzare il parametro utilizzandolo in un calcolo per visualizzare il riquadro di visualizzazione corrente.

**Sincronizzare più mappe**: seleziona una mappa come riquadro di visualizzazione e utilizza tale riquadro per filtrare i dati dell’altra mappa. In questo modo la seconda mappa viene aggiornata in base all’area mostrata nella prima mappa.

In questa immagine si utilizza una mappa come parametro del riquadro di visualizzazione. Se esegui lo zoom e la panoramica sulla mappa della metropolitana di New York, le modifiche vengono applicate contemporaneamente alla mappa delle scuole di New York.  
  
![Due mappe su una dashboard. Una mostra le scuole di New York e l’altra mostra la metropolitana di New York. Vengono ingrandite sullo stesso livello e, poiché il riquadro di visualizzazione del browser della mappa ha sincronizzato le mappe, quando utilizzi il parametro del riquadro di visualizzazione del browser della mappa su una, anche sull’altra vengono applicati panoramica e zoom.](/tableau/current/it-it/public/desktop/it-it/Img/Map_Viewport_Parameter_sync_maps.png)

## Come si crea un parametro del riquadro di visualizzazione dinamica del browser della mappa?

1. Nel riquadro Dati seleziona la freccia a discesa nell’angolo in alto a destra e seleziona Crea parametro.
2. Nella finestra di dialogo Crea parametro assegna un nome al parametro.
3. Imposta il tipo di dati su Spaziale.
4. Imposta i valori consentiti su Tutti.
    
    Nota: l’opzione Elenco non è compatibile con i parametri del riquadro di visualizzazione dinamica del browser della mappa
5. In Valore dinamico espandi il menu Riquadro di visualizzazione del browser della mappa e seleziona la mappa che desideri utilizzare come riquadro di visualizzazione del browser.  
      
    ![Finestra di dialogo Crea un parametro con le opzioni per il tipo di dati impostate su Spaziale e i valori consentiti impostati su Tutti. Il menu Valore dinamico viene espanso per mostrare i riquadri di visualizzazione del browser della mappa.](/tableau/current/it-it/public/desktop/it-it/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Suggerimento: se la mappa che desideri utilizzare non è visibile, vai al foglio di lavoro per inizializzare il riquadro di visualizzazione del browser. Puoi quindi riaprire la finestra di dialogo dei parametri e vedrai elencato il riquadro di visualizzazione del browser della mappa.

Evita di impostare il valore del parametro tramite un controllo o un’azione. I valori dei parametri cambiano a ogni azione di zoom e panoramica eseguita sulla mappa. Qualsiasi valore impostato tramite controlli o azioni verrà sovrascritto con il valore del riquadro di visualizzazione del browser della mappa.

Per maggiori informazioni sulla creazione di parametri e sulla visualizzazione di un controllo parametro in una visualizzazione, consulta [Creare parametri](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm).

Per maggiori informazioni su parametri spaziali e operatori, consulta [Parametri spaziali e operatori](https://help.tableau.com/current/pro/desktop/it-it/spatial_parameters.htm).