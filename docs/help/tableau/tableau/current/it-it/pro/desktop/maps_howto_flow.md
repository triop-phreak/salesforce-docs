---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fba8764ea0399c95e020d8c4be6080aa19f272d87f0a59f8555d05a5cf8bc62
title: Creare mappe che mostrano un percorso nel tempo in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e23bf2227887f3de5156c1b2b0db98238eab2c83f0be2ee7b11d320e1b8f8449
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare mappe che mostrano un percorso nel tempo in Tableau

In Tableau Desktop puoi creare mappe che mostrano un percorso nel tempo, simili a quella proposta nell’esempio di seguito. Le mappe di questo tipo prendono il nome di mappe di flusso o mappe di percorso.

Le mappe di flusso sono ideali per la visualizzazione del percorso di un elemento nel tempo, come ad esempio il percorso di un temporale.

In questa sezione è presente un esempio che illustra come creare una mappa di flusso. Segui l’esempio indicato in basso per scoprire come configurare l’origine dati e creare la vista per una mappa di flusso.

![mappa di flusso di Tableau](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps1.png)

## La tua origine dati

**Nota**: a partire dalla versione 10.4 di Tableau è possibile collegarsi a file spaziali che contengono geometrie lineari. Se si dispone di dati spaziali con geometrie lineari, potrebbero non essere necessari i passaggi seguenti. Per imparare a creare una mappa di flusso utilizzando dati spaziali con geometrie lineari, consulta [Creare mappe Tableau da file spaziali](https://help.tableau.com/current/pro/desktop/it-it/maps_shapefiles.htm).

Per creare una mappa di flusso, l’origine dati deve includere i seguenti tipi di informazioni:

- Coordinate di latitudine e longitudine per ogni punto dati in un percorso
- Una colonna per definire l’ordine di connessione dei punti (che possono essere informazioni sulla data o numeri applicati manualmente, come 1, 2, 3, 4, 5)
- Un ID univoco per ogni percorso
- Un numero sufficiente di punti dati per tracciare ogni percorso con una linea

Ad esempio, la seguente tabella è un frammento dell’origine dati Temporale, inclusa nella [Cartella di lavoro di esempio Creare mappe di flusso in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) su Tableau Public. Contiene dati sui percorsi dei temporali e colonne per **Latitudine** e **Longitudine**, **Data** e **Nome del temporale**. In questo esempio la colonna Data viene utilizzata come criterio di ordinamento per connettere i punti dati, mentre la colonna Nome del temporale viene utilizzata come ID univoco per ogni percorso.

Sebbene nell’esempio siano mostrati solo pochi punti dati per il temporale PAKHAR, l’effettiva origine dati presenta voci sufficienti per fornire un percorso dettagliato per ogni temporale registrato nel 2012.

Tieni presente che nella tabella sono incluse anche due colonne opzionali: Bacino e Velocità del vento. Questi campi possono essere utilizzati per applicare filtri in modo rapido e aggiungere dettagli visivi alla vista. Scoprirai in che modo nella sezione [Creare la vista mappa](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome del temporale</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Data</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitudine</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitudine</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bacino</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Velocità del vento (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 00:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 06:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 12:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 18:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">27/03/2012 00:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27/03/2012 6:00:00</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114,300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pacifico occidentale</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Blocchi di base della mappa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Spazio Colonne</b>:</td><td><i>Longitudine</i> (misura continua, ruolo geografico di longitudine assegnato)</td></tr><tr><td><b>Spazio Righe</b>:</td><td><i>Latitudine</i> (misura continua, ruolo geografico di latitudine assegnato)</td></tr><tr><td><b>Dettaglio</b>:</td><td><i>Dimensione</i> (ID univoco per ogni percorso)</td></tr><tr><td><b>Percorso</b>:</td><td><i><i>Campo data</i> o ordine</i> in base al quale definire l’ordine per il collegamento dei punti dati</td></tr><tr><td><b>Tipo di indicatore</b>:</td><td><i>Linea</i></td></tr></tbody></table>

## Creare la vista mappa

Per seguire l’esempio, scarica la [Cartella di lavoro di esempio Creare mappe di flusso in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) da Tableau Public e aprila in Tableau Desktop.

1. Apri un nuovo foglio di lavoro.
2. Nel riquadro **Dati**, in Misurazioni, fai doppio clic su **Latitudine** e **Longitudine**.
    
    I campi Latitudine e Longitudine vengono aggiunti agli spazi Colonne e Righe e viene creata una vista mappa con un punto dati.
3. Da Dimensioni, trascina **Nome del temporale** su Dettaglio nella scheda Indicatori.
    
    La vista mappa viene aggiornata con un punto dati per ogni temporale nell’origine dati. Nei prossimi passaggi restringerai il numero di temporali visualizzando solo quelli verificatisi nella zona del Pacifico occidentale nel 2012.
4. Da Dimensioni, trascina **Data** nello spazio Filtri.
5. Nella finestra di dialogo Campo filtro \[Data\] che viene visualizzata, seleziona Anni, quindi fai clic su Avanti.
6. Nella finestra di dialogo Filtro \[Anno della data\] che viene visualizzata, fai clic su 2012, quindi su OK.
    
    La vista mappa viene aggiornata per mostrare solo i temporali verificatisi nel 2012.
7. Da Dimensioni, trascina Bacino nello spazio Filtri.
8. Nella finestra di dialogo Campo filtro \[Bacino\] che viene visualizzata, seleziona **Pacifico occidentale**, quindi fai clic su OK.
    
    La vista mappa viene aggiornata per mostrare solo i temporali verificatisi nella parte occidentale dell’Oceano Pacifico.
    
    ![Mappa con cerchi blu distribuiti lungo l’Oceano Pacifico occidentale che rappresentano le posizioni delle tempeste.](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps2.png)
9. Nella scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Linea.
    
    ![Menu a discesa nella scheda Indicatori espansa per mostrare varie opzioni relative al tipo di grafico, con il grafico a linee selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps3.png)
    
    Nella scheda Indicatori viene visualizzato un pulsante Percorso e la vista mappa viene aggiornata con una linea che collega ogni punto dati.
    
    ![Mappa dei percorsi delle tempeste nell’Asia orientale nel 2012.](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps4.png)
10. Da Dimensioni, trascina **Data** su Percorso nella scheda Indicatori.
    
    La linea scompare. Questo perché il campo Data è impostato su anni distinti. Poiché il campo data nell’origine dati Temporale include giorno, mese, anno e ora, questo non è il livello corretto di dettaglio per questo campo.
11. Nella scheda Indicatori, fai clic con il pulsante destro del mouse sul campo **Anno(Data)** e seleziona Data esatta.
    
    Ora la vista mappa viene aggiornata con un punto dati per ogni data e ora registrate. Ora è possibile vedere i singoli percorsi di ogni temporale.
    
    ![Mappa dei percorsi delle tempeste nell’Asia orientale nel 2012.](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps5.png)
12. Da Misurazioni, trascina **Velocità del vento** su Dimensione nella scheda Indicatori.
    
    La vista mappa viene aggiornata per mostrare le diverse velocità del vento durante ogni percorso dei temporali.
13. Nella scheda Indicatori, fai clic con il pulsante destro del mouse sul campo **SUM(Velocità del vento)** e seleziona Misurazione \> Media.
14. Da Dimensioni, trascina **Nome del temporale** su Colore nella scheda Indicatori.
    
    A ogni percorso del temporale viene assegnato un colore. La mappa di flusso è ora completa.

Ora puoi visualizzare i percorsi per ogni temporale registrato verificatosi nel bacino del Pacifico occidentale nel 2012. Puoi anche vedere in quale punto del percorso sono state registrate velocità del vento più elevate.

![Mappa dei percorsi delle tempeste nell’Asia orientale nel 2012.](/tableau/current/it-it/pro/desktop/it-it/Img/flow_maps6.png)

## Vedi anche:

[Concetti di mapping in Tableau](https://help.tableau.com/current/pro/desktop/it-it/maps_build.htm)

[Creare mappe che mostrano i percorsi tra origini e destinazioni in Tableau](https://help.tableau.com/current/pro/desktop/it-it/maps_howto_origin_destination.htm)

Post della Community di Tableau: [Origin-Destination Maps (or Flow Maps)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)