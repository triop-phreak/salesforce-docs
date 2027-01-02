---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c74a285943f787ff73882c7bf27faf7d832e908d9f772f08fc3f28549f30276
title: Personalizzare l’aspetto della mappa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4b4f2accac8cc1e583c62f53bd9f3909fe3ebc21f88a56ce8cce492ec1f8fde
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Personalizzare l’aspetto della mappa

In questo articolo viene descritto come personalizzare l’aspetto di una vista mappa in Tableau.

**Nota**: molte delle attività in questo articolo utilizzano il riquadro **Livelli mappa**. Per aprire questo riquadro, seleziona **Mappe** > **Livelli mappa**. Nelle versioni precedenti di Tableau, seleziona Mappa > **Opzioni mappa**.

## Selezionare uno stile per la mappa di sfondo Tableau

Quando si è connessi alla mappa di sfondo Tableau, è possibile scegliere tra sei stili predefiniti: Normale, Chiaro, Scuro, Strade, Esterni e Satellite. Di seguito puoi visualizzare gli stili:

<table><tbody><tr><td><span class="uicontrol">Normale</span></td><td><span class="uicontrol">Chiaro</span></td><td><span class="uicontrol">Scuro</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_normal.png" alt="Mappa che utilizza lo stile di mappa di sfondo Normale in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_grey.png" alt="Mappa che utilizza lo stile di mappa di sfondo Chiaro in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_dark.png" alt="Mappa che utilizza lo stile di mappa di sfondo Scuro in Tableau."></td></tr><tr><td><span class="uicontrol">Strade</span></td><td><span class="uicontrol">Esterni</span></td><td><span class="uicontrol">Satellite</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_streets.png" alt="Una mappa che utilizza lo stile di mappa di sfondo Strade in Tableau e mostra le strade della regione."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_outdoors.png" alt="Una mappa che utilizza lo stile di mappa di sfondo Esterni in Tableau e mostra la topografia della regione."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/map_options_satellite.png" alt="Una mappa che utilizza lo stile di mappa di sfondo Satellite in Tableau e mostra la vista satellitare della regione."></td></tr></tbody></table>

**Per selezionare uno stile per la mappa di sfondo Tableau:**

1. Seleziona Mappa > Livelli mappa.
2. Nel riquadro Livelli mappa a sinistra dell’area di lavoro, in Sfondo, fai clic sul menu a discesa Stile e seleziona lo stile desiderato per la mappa di sfondo.

![Una finestra dei livelli mappa con opzioni per configurare lo stile dello sfondo e i livelli visualizzati.](/tableau/current/it-it/public/desktop/it-it/Img/layers2.png)

Per maggiori informazioni sulle mappe di sfondo integrate in Tableau, consulta [Selezionare le mappe di sfondo](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources.htm).

## Importare una mappa di sfondo personalizzata

Se gli stili predefiniti per le mappe di sfondo Tableau non soddisfano le tue esigenze, puoi importare una mappa di sfondo personalizzata da un server WMS (Web Map Service) o una mappa Mapbox.

Per importare una mappa di sfondo personalizzata:

1. Seleziona Mappa > Mappe di sfondo > Servizi mappe.
2. Nella finestra di dialogo Servizi mappa, fai clic su Aggiungi, quindi procedi alla selezione per aggiungere i server WMS o le mappe Mapbox.
3. Segui i messaggi di richiesta per connettere Tableau al servizio mappa selezionato.
    
    Per maggiori informazioni, consulta [Utilizzare i server Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_wms.htm) o [Utilizzare le mappe Mapbox](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_mapbox.htm).
4. Al termine, fai clic su **Chiudi**.
5. Seleziona Mappa > Mappe di sfondo, quindi seleziona la mappa che desideri utilizzare.
    
    La mappa viene aggiornata per includere la mappa di sfondo selezionata.

## Aggiungere un’immagine di sfondo statica

Oltre a poter importare una mappa di sfondo personalizzata, puoi aggiungere un’immagine di sfondo statica alla cartella di lavoro e tracciare i dati su di essa. Ad esempio, puoi acquisire un’immagine di Google Maps e tracciarvi sopra i dati.

Per maggiori informazioni, consulta i seguenti argomenti:

- [Usare le immagini di sfondo nelle viste](https://help.tableau.com/current/public/desktop/it-it/bkimages.htm)
- [Aggiungere immagini di Google Maps e OpenStreetMap come immagini di sfondo in Tableau](https://help.tableau.com/current/public/desktop/it-it/bkimages_maps.htm)
- [Ricercare le coordinate dell’immagine di sfondo](https://help.tableau.com/current/public/desktop/it-it/bkimages_coordinates.htm)

## Mostrare o nascondere i livelli mappa

Se stai utilizzando la mappa di sfondo Tableau oppure una mappa WMS o Mapbox contenente livelli personalizzati, puoi mostrare o nascondere livelli per personalizzare gli elementi di sfondo che contornano i tuoi dati geospaziali. Ad esempio, puoi aggiungere alla mappa un livello di strade e autostrade o uno con i confini della provincia per fornire contesto ai dati.

**Per aggiungere o rimuovere livelli mappa:**

1. Seleziona Mappa > Livelli mappa.
2. Nel riquadro Livelli mappa, alla sezione Livelli mappa, seleziona uno o più livelli per la mappa.
    
    **Nota:** alcuni livelli mappa sono visibili solo a specifici livelli di zoom. Se un livello mappa non è disponibile al livello corrente di zoom, verrà visualizzato in grigio.  
      
    Per usare i livelli non disponibili, ingrandisci ulteriormente la vista.

![Riquadro Livelli mappa con Base, Copertura del suolo, Confini paesi/regioni, Nomi paesi/regioni, Confini stati/regioni e Nomi stati/regioni selezionati.](/tableau/current/it-it/public/desktop/it-it/Img/buildmap2.png)

Alcuni livelli mappa sono progettati per funzionare con determinati stili. Quella che segue è una descrizione dei diversi livelli mappa disponibili. Alcuni di questi livelli sono disponibili solo quando si utilizzano determinati stili della mappa.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Nome livello</th><th>Descrizione</th><th>presente nello stile mappa</th></tr></thead><tbody><tr class="Body-Body1"><td>Base</td><td>Mostra la mappa base che include le aree terrestri e le superfici acquatiche.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Copertura del suolo</td><td>Ombreggia aree naturali e parchi per offrire maggiore profondità alla mappa.</td><td>Tutti tranne Satellite</td></tr><tr class="Body-Body2"><td>Terreno</td><td>Visualizza un rilievo delle variazioni di elevazione verticale.</td><td>Tutti tranne Satellite</td></tr><tr class="Body-Body1"><td>Costa</td><td>Visualizza le coste.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Strade, superstrade, autostrade</td><td>Contrassegna strade e autostrade, nonché piccole vie cittadine. Questo livello include anche i nomi di strade e autostrade.</td><td>Tutti</td></tr><tr class="Body-Body1"><td>Confini paesi/aree di colore chiaro</td><td>Mostra un contorno grigio chiaro per i confini di paesi/aree e i relativi nomi.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Nomi paesi/aree di colore chiaro</td><td>Mostra i nomi di paesi e aree in grigio chiaro.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body1"><td>Confini paesi/aree</td><td>Evidenzia i confini di paesi e aree in grigio più scuro.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Nomi paesi/aree</td><td>Evidenzia i nomi di paesi e aree in grigio più scuro.</td><td>Tutti</td></tr><tr class="Body-Body1"><td>Confini stati/regioni di colore chiaro</td><td>Mostra un contorno grigio chiaro per i confini di stati/regioni e i relativi nomi.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Nomi stati/regioni di colore chiaro</td><td>Mostra i nomi di stati e regioni in grigio chiaro.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body1"><td>Confini stati/regioni</td><td>Evidenzia i confini di stati e regioni in grigio più scuro.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Nomi stati/regioni</td><td>Evidenzia i nomi di stati e regioni in grigio più scuro.</td><td>Tutti</td></tr><tr class="Body-Body1"><td>Confini province</td><td>Evidenzia i confini amministrativi di secondo livello e i confini delle contee degli Stati Uniti.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Nomi province</td><td>Evidenzia i nomi di amministrazioni di secondo livello e i nomi delle contee degli Stati Uniti.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body1"><td>Confini CAP</td><td><p>Contrassegna i confini dei codici postali (CAP) per gli Stati Uniti e per alcuni paesi. Devi ingrandire per vedere questo livello.</p></td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Etichette CAP</td><td>Mostra le etichette dei codici postali (CAP) per gli Stati Uniti e per alcuni paesi. Devi ingrandire per vedere questo livello.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body1"><td>Confini prefissi telefonici</td><td>Contrassegna i confini dei prefissi telefonici degli Stati Uniti. Devi ingrandire per vedere questo livello.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Etichette prefissi telefonici</td><td>Mostra le etichette per i prefissi telefonici degli Stati Uniti. Devi ingrandire per vedere questo livello.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body1"><td>Confini aree metropolitane statunitensi (CBSA)</td><td>Contrassegna i confini delle aree statistiche metropolitane e delle aree micropolitane degli Stati Uniti.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Etichette aree metropolitane statunitensi (CBSA)</td><td>Mostra le etichette per le aree statistiche metropolitane e le aree micropolitane degli Stati Uniti.</td><td>Chiaro, scuro, normale</td></tr><tr class="Body-Body2"><td>Etichette acque</td><td>Mostra le etichette per i corpi idrici.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Città</td><td>Mostra le etichette per le città.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Punti di interesse</td><td>Visualizza etichette per punti di interesse come scuole, parchi, cimiteri, aziende ed edifici importanti. Questo livello dipende dal livello di zoom.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Quartieri</td><td>Mostra le etichette per i quartieri delle città. Devi ingrandire per vedere questo livello.</td><td>Tutti</td></tr><tr class="Body-Body2"><td>Stazioni metropolitane e ferroviarie</td><td>Visualizza i nomi delle stazioni metropolitane e ferroviarie. Devi ingrandire per vedere questo livello.</td><td>Tutti tranne Satellite</td></tr><tr class="Body-Body1"><td>Sagome edifici</td><td>Mostra il contorno degli edifici, se disponibile. Devi ingrandire per vedere questo livello.</td><td>Satellite, Strade, Esterni</td></tr><tr class="Body-Body1"><td>Numeri civici</td><td>Visualizza i numeri civici degli edifici, con e senza le sagome degli edifici. Devi ingrandire per vedere questo livello.</td><td>Strade, Esterni</td></tr><tr class="Body-Body1"><td>Curve di livello</td><td>Visualizza le linee che indicano il cambiamento di elevazione verticale in metri. Questo livello dipende dal livello di zoom.</td><td>Esterni</td></tr></tbody></table>

## Aggiungere livelli per i dati demografici degli Stati Uniti

Se stai utilizzando la mappa di sfondo Tableau, puoi attivare diversi livelli dati predefiniti per mostrare le informazioni censuarie statunitensi. I dati di questi livelli sono relativi ai dati demografici raccolti dal censimento ACS degli Stati Uniti.

**Nota:** i livelli dati delle mappe sono disponibili solo per le località negli Stati Uniti.  
  
Per aggiungere livelli dati per località esterne agli Stati Uniti puoi connetterti a un server WMS contenente le informazioni demografiche desiderate. Per maggiori informazioni, consulta [Utilizzare i server Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_wms.htm).

**Per aggiungere un livello dati degli Stati Uniti alla vista mappa:**

1. Seleziona Mappa > Livelli mappa
2. Nel riquadro Livelli mappa, in **Livello dati**, esegui questa procedura:
    
    - Fai clic sul menu a discesa **Livello** e seleziona un livello dati.
    - Fai clic su menu a discesa In base a, quindi procedi con la selezione per livellare i dati per **Stato**, **Provincia**, **CAP** o **Gruppo di isolati.**
    - Fai clic sul menu a discesa Con e seleziona uno schema di colori.

![Una visualizzazione che raffigura una mappa degli Stati Uniti con punti dati sovrapposti al riquadro Livello dati evidenziato per mostrare che i punti dati sulla mappa mostrano la popolazione per stato utilizzando uno spettro di colori blu-verde.](/tableau/current/it-it/public/desktop/it-it/Img/buildmap4.png)

Una volta selezionato un livello dati, questo viene aggiunto come ombreggiatura alla mappa e viene visualizzata una legenda che spiega i colori dei livelli. Per nascondere o visualizzare questa legenda in qualsiasi momento, seleziona Mappa > Legenda della mappa.

## Modificare il tipo di indicatore

Per impostazione predefinita, quando si aggiunge un campo geografico alla vista viene creata una mappa a punti. È possibile modificare questa impostazione affinché venga creata una mappa a poligoni (colorata), una mappa a linee o una mappa di densità (mappa termica).

**Nota**: le mappe colorate non sono disponibili a livello di città o di codice di avviamento postale.

Per modificare una mappa a punti in una mappa colorata o a linee:

- Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Mappa.
    
    ![Menu a discesa della scheda Indicatori con il tipo di indicatore della mappa selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_marks.png)

Per modificare una mappa a punti in una mappa termica (mappa di densità):

- Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Densità.
    
    ![Elenco a discesa Tipo di indicatore con evidenziato il tipo di indicatore di densità.](/tableau/current/it-it/public/desktop/it-it/Img/density_densitymark.png)

## Aggiungere livelli di dettaglio

Con le mappe, per ogni livello di dettaglio aggiunto si aggiunge granularità ai dati. Ad esempio, è possibile esaminare i tassi di obesità a livello di Stato oppure eseguire scendere di specificità al livello di contea, come negli esempi di seguito. L’aggiunta o la rimozione di livelli di dettaglio modifica la composizione della mappa.

![Mappa degli Stati Uniti con gli stati ombreggiati in varie tonalità di verde e giallo.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize7.png) ![Mappa degli Stati Uniti con gli stati ombreggiati in varie tonalità di verde e giallo.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize8.png)

Per aggiungere livelli di dettaglio alla vista:

- Da Dimensioni, trascina un campo geografico su Dettaglio nella scheda Indicatori.

## Aggiungere colori

Esistono due modi per aggiungere colori alla vista mappa: puoi colorare le aree in base alle categorie o in modo quantitativo.

**Per colorare le aree sulla mappa in base alle categorie:**

- Dal riquadro **Dati**, trascina una dimensione su Colore nella scheda Indicatori.
    
    L’immagine seguente mostra ogni Stato negli Stati Uniti colorato per regione: occidentale, centrale, meridionale e orientale. La dimensione, Regione, è posizionata su Colore nella scheda Indicatori.
    
    ![Mappa degli Stati Uniti, suddivisa per regione.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize3.png)

Per colorare le aree sulla mappa in modo quantitativo:

- Dal riquadro **Dati**, trascina una misura su Colore nella scheda Indicatori.
    
    L’immagine seguente mostra ogni Stato negli Stati Uniti colorato in base alla quantità di vendite raggiunta. La misura, Vendite, è posizionata su Colore nella scheda Indicatori.
    
    ![Mappa colorata degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize2.png)

Per maggiori informazioni sui colori, consulta [Tavolozze di colori ed effetti](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties_color.htm).

## Aggiungere etichette

Puoi aggiungere etichette alle aree per fornire un contesto aggiuntivo. Ad esempio, puoi aggiungere etichette per il nome dell’area e le vendite.

Per aggiungere etichette ai dati, dal riquadro **Dati** trascina una dimensione o misura su Etichetta nella scheda Indicatori.

Viene visualizzata un’etichetta al centro dell’area (se si tratta di un poligono) o a lato della stessa (se si tratta di un punto dati).

Puoi aggiungere più etichette.

![Una mappa con i paesi denominati per indicare il nome del paese e la percentuale di vendite.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize10.png)

## Modificare la dimensione dei punti dati

Puoi modificare la dimensione dei punti dati per un migliore confronto e contrasto oppure rendere i punti dati più piccoli e di conseguenza più facili da visualizzare.

Per modificare uniformemente la dimensione dei punti dati:

- Sulla scheda Indicatori, fai clic su Dimensione, quindi regola il dispositivo di scorrimento spostandolo a sinistra o a destra.
    
    ![Barra di scorrimento Dimensione dell’indicatore.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize5.png)

Per dimensionare i punti dati in modo quantitativo:

- Da Misura, trascina un campo su Dimensione nella scheda Indicatori.
    
    ![Mappa a punti del Midwest degli Stati Uniti che raffigura le aree urbane.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize4.png)

## Creare informazioni personalizzate

Puoi creare informazioni personalizzate per visualizzare informazioni aggiuntive sulle aree al passaggio del mouse o quando si fa clic su di esse. Puoi digitare le informazioni che desideri e includerle in tutti gli indicatori o aggiungere un campo che si aggiornerà con informazioni specifiche per ogni indicatore.

![Mappa degli Stati Uniti con informazioni mostrate per la contea di Colfaax, Nuovo Messico.](/tableau/current/it-it/public/desktop/it-it/Img/maps_customize6.png)

**Per aggiungere un campo a un riquadro delle informazioni:**

- Dal riquadro Dati, trascina il campo su Informazioni nella scheda Indicatori.

**Per modificare un riquadro delle informazioni:**

1. Sulla scheda Indicatori, fai clic su Informazioni.
2. Nella finestra di dialogo Modifica informazioni, modifica il testo in base a ciò che desideri venga visualizzato.

Per maggiori informazioni sulla personalizzazione delle informazioni, consulta le sezioni [Formattare le informazioni](https://help.tableau.com/current/public/desktop/it-it/formatting_specific_titlecaption.htm#Format_tooltips) e [Aggiungere informazioni agli indicatori](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties.htm#TooltipProp).

## Vedi anche:

[Concetti di mapping in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build.htm)

[Utilizzare i server Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_wms.htm)

[Utilizzare le mappe Mapbox](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_mapbox.htm)

[Selezionare le mappe di sfondo](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources.htm)