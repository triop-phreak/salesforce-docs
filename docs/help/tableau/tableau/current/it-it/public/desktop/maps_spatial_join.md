---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd172691203486874b552220b1ea0610636a27a114c0259d9dfb8da74c851aed
title: Creare un join dei file spaziali in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b491a048582212e73df4b538faac765c448c5962488ff0dd123a2970a56356a6
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare un join dei file spaziali in Tableau

È possibile utilizzare i dati spaziali per creare mappe o altri tipi di grafici in Tableau. Se disponi di due origini dati spaziali, puoi unirle utilizzando le loro caratteristiche spaziali (geografia o geometria). Puoi creare un join di due file spaziali o utilizzare un calcolo spaziale per unire un file spaziale con dati non spaziali che includono campi di latitudine e longitudine.

Tableau supporta la connessione alle seguenti origini dati spaziali:

- Shapefile
- Tabelle MapInfo
- File Keyhole Markup Language (KML).
- File GeoJSON
- File TopoJSON
- Geodatabase di file Esri

Se hai WKT (testo noto) in un file CSV o Excel, puoi importare i dati e poi tradurli in dati spaziali nella pagina Origine dati. Puoi anche utilizzare MAKEPOINT per convertire i dati che hanno coordinate di latitudine e longitudine in dati spaziali. Consulta [Creare un’origine dati spaziale utilizzando MAKEPOINT](https://help.tableau.com/current/public/desktop/it-it/functions_functions_spatial.htm#Create).

Per maggiori informazioni sui tipi di file spaziali a cui è possibile connettersi in Tableau e su come eseguire la connessione, consulta l’esempio del connettore [File spaziale](https://help.tableau.com/current/public/desktop/it-it/examples_spatial_files.htm).

**Nota importante:** in Tableau 2021.3 o versioni successive, è possibile creare join spaziali tra funzioni punto/poligono, poligono/linea, poligono/poligono e linea/poligono. In Tableau 2021.2 e versioni precedenti, è possibile creare join spaziali solo tra punti e poligoni.

## Creare un join dei file spaziali

> [!TIP]
> 
> Suggerimento: per visualizzare, modificare o creare join, devi aprire una tabella logica nel canvas delle relazioni (l’area visualizzata quando apri o crei un’origine dati per la prima volta) e accedere al canvas di join.

1. Apri Tableau e connettiti alla prima origine dati spaziale.
2. Apri il canvas di join per l’origine dati facendo doppio clic sulla tabella nel canvas per aprire il canvas di join (livello fisico).
3. Nella parte superiore sinistra della pagina Origine Dati, in Connessioni, fai clic su Aggiungi.
4. Nel menu Aggiungi una connessione che viene visualizzato, connettiti alla seconda origine dati. Trascina la seconda origine dati nel canvas di join.  
    ![Diagramma di un join spaziale tra insiemi di dati spaziali.](/tableau/current/it-it/public/desktop/it-it/Img/spatial_join1.png)

1. Fai clic sull’icona Crea join.
2. Nella finestra di dialogo Crea join che viene visualizzata, procedi come segue:

- Seleziona un tipo di join.
    
    Per maggiori informazioni su alcuni di questi tipi, consulta [Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm#jointypes).
- In Origine dati, seleziona un campo spaziale per la creazione del join.
    
    Tieni presente che Geometria è il nome campo predefinito per le origini file spaziali, ad eccezione di SQL Server, in cui gli utenti possono creare nomi campo personalizzati. I campi spaziali sono preceduti da un’icona a forma di globo ![Icona del globo che indica l’applicazione del ruolo geografico al campo.](/tableau/current/it-it/public/desktop/it-it/Img/globe.png).
- Per la seconda origine dati, seleziona un altro campo spaziale. Se la seconda origine dati non è un file spaziale e contiene i campi di latitudine e longitudine, seleziona Crea calcolo di join come clausola di join, in modo che i dati possano essere utilizzati in un join spaziale. Per maggiori informazioni, consulta [Funzioni spaziali](https://help.tableau.com/current/public/desktop/it-it/functions_functions_spatial.htm).
- Fai clic sul simbolo \= e seleziona Interseca dal menu a discesa. È possibile intersecare solo due campi spaziali.
    
    ![Finestra di dialogo di join di Tableau con opzioni di join interno, sinistro, destro ed esterno completo.](/tableau/current/it-it/public/desktop/it-it/Img/spatial_join2.png)

4. Al termine, chiudi la finestra di dialogo Crea join.
    
    La mappa si aggiorna per mostrare il conteggio degli avvistamenti di uccelli acquatici in ogni bacino e sei pronto per iniziare ad analizzare i tuoi dati spaziali.
    
    ![Mappa del Giappone, con diverse tonalità di verde che indicano la pendenza media.](/tableau/current/it-it/public/desktop/it-it/Img/maps_spatial_analysis.png)
    
    Per maggiori informazioni sulla creazione di diversi tipi di grafici, consulta [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/public/desktop/it-it/design_and_analyze.htm).

## Risoluzione dei problemi dei join spaziali

### Errore di SQL Server: geometria non compatibile con la geografia

Benché SQL Server supporti entrambi i tipi di dati di geografia e geometria, Tableau supporta solo il tipo di dati geografici da SQL Server nelle seguenti geografie: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258. Se provi ad aggiungere all’analisi un campo da una geografia diversa o un campo di geometria da SQL Server, verrà visualizzato un messaggio di errore.

### Ordinamento dei vertici

È possibile che nei diversi sistemi spaziali i vertici vengano ordinati in modo diverso. Se due file spaziali contengono due diversi ordini di vertici, potrebbero verificarsi problemi con l’analisi. In Tableau le specifiche di ordinamento vengono interpretate in base all’ordine dell’origine dei dati spaziali.

Per maggiori informazioni, consulta [Unione spaziale lenta e restituisce risultati invertiti utilizzando dati spaziali KML o SQL importati da Shapefile o GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=en-gb) e [Supporto dell’analisi spaziale avanzata con modifiche alle linee e ai bordi dei poligoni in Tableau](https://www.tableau.com/it-it/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau_ga=2.102831876.545437502.1654528953-1215196164.1596129853) nella Knowledge Base di Tableau.

## Vedi anche:

[File spaziale](https://help.tableau.com/current/public/desktop/it-it/examples_spatial_files.htm)

[Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm)

[Creare mappe Tableau da file spaziali](https://help.tableau.com/current/public/desktop/it-it/maps_shapefiles.htm)

[Creare mappe a doppio asse (a strati) in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_dualaxis.htm)