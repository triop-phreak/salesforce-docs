---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d749822fb034f88048037c6fa6f401e2c2cf6a4719fae37d7edb8264bafdf7b
title: Espressioni Level of Detail FIXED
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfcb4bca061eab2e2ec49ef6cfc15aed89e55fb9ad2c8ce32c65f314741b5e5e
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Espressioni Level of Detail FIXED

Le espressioni Level of Detail FIXED calcolano un valore utilizzando le dimensioni specificate, senza riferimento alle dimensioni nella vista.

Gli esempi seguenti possono essere ricreati utilizzando l’origine dati Esempio - Supermercato.

## Esempio 1

La seguente vista mostra l’intervallo tra la data del primo acquisto di un cliente e un qualsiasi acquisto successivo:

![Un grafico a linee che mostra le vendite medie nel tempo, con una casella di testo che punta a un punto specifico nel grafico a linee con il testo: “i primi clienti tendono a effettuare acquisti iniziali più consistenti e continuano ad acquistare di più”.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_fixed_ex1_758x524.png)

### Procedura dettagliata

Ecco come creare la vista precedente, utilizzando l’origine dati Esempio - Supermercato fornita con Tableau Desktop.

1. Crea due campi calcolati: un’espressione Level of Detail FIXED e una sottrazione di data.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formula</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Prima data di acquisto</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Nome cliente] : MIN([Data ordine])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Giorni dal primo acquisto</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Data ordine])-DATETRUNC('day', [Prima data di acquisto])</td></tr></tbody></table>
2. Trascina i Giorni dal primo acquisto dall’area Misurazioni del riquadro Dati all’area Dimensioni.
    
    Poiché questo campo calcolato contiene un’operazione di sottrazione, il risultato è un numero e così Tableau lo assegna alla categoria misurazione, Dovrai tuttavia utilizzarlo come dimensione.
3. Trascina i Giorni dal primo acquisto su Colonne.
4. Fai clic su Giorni dal primo acquisto su Colonne e scegli Continuo.
5. Trascina Vendite su Righe.
6. Modifica l’aggregazione per Vendite su Righe da SUM ad AVG.
7. Aggiungi un calcolo rapido tabella in Vendite su Righe: Totale parziale.
8. Trascina Prima data di acquisto su Colore.
9. Fai clic su + nel campo YEAR (Prima data di acquisto) su Colore per aggiungere il livello successivo nella gerarchia di date: QUARTER(Prima data di acquisto).
    
    ![Quando il puntatore del mouse viene passato sopra un campo nella scheda Indicatori, vengono visualizzate informazioni con il testo: "anno della data del primo acquisto".](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_fixed_ex1b.png)
10. Tableau non inserirà automaticamente due campi su Colore, ma puoi fare clic sull’icona a sinistra del campo QUARTER(Prima data di acquisto) e scegliere Colore:
    
    ![Un menu a discesa accanto a un campo nella scheda Indicatori si espande, rivelando numerose opzioni, tra cui viene selezionato Colore.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_fixed_ex1c.png)
11. Trascina la legenda dei colori sul lato sinistro della vista, sotto la scheda Indicatori.
    
    La tua vista ora dovrebbe essere visualizzata in questo modo:
    
    ![Un grafico a linee che mostra le vendite medie cumulative per trimestre dal 2013 al 2016.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_fixed_ex1d.png)

La visualizzazione fornisce le informazioni necessarie man mano che interagisci con essa. Seleziona i singoli trimestri nella legenda dei colori sulla sinistra per vedere come i clienti acquisiti in singoli trimestri specifici hanno continuato a spendere nei trimestri successivi. Nota che i clienti acquisiti nell’inizio (2013) tendono a spendere a con maggiore incidenza, anche in considerazione del fatto che hanno avuto più tempo per farlo; pertanto le linee blu (per 2013) sono più alte sull’asse x rispetto alle altre linee. Se avessi usato un valore di data standard sull’asse y, la vista sarebbe stata più facile da creare, ma le linee non sarebbero iniziate tutte con le stesse coordinate e quindi sarebbe stato più difficile confrontare le frequenza di acquisizione.

Puoi inoltre trascinare il colore fuori da YEAR(Prima data di acquisto) o QUARTER(Prima data di acquisto) per visualizzare in maniera più chiara l’andamento stagionale o annuale.

## Esempio 2

La seguente espressione Level of Detail FIXED calcola la somma delle vendite per regione:

`{FIXED [Region] : SUM([Sales])}`

Questa espressione level of detail, denominata \[Vendite per regione\], viene quindi inserita in Testo per mostrare le vendite totali per regione:

![Tabella che mostra la somma delle vendite per stato degli Stati Uniti, organizzate per regione.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_fixed_states.png)

Il livello di dettaglio della vista è \[**Regione**\] più \[**Stato**\], ma poiché l’espressione Level of Detail FIXED non considera il livello di dettaglio della vista, il calcolo utilizza solo la dimensione \[**Regione**\] e perciò i valori per i singoli stati in ciascuna regione sono identici. Per ulteriori spiegazioni, consulta [Espressioni Level of Detail e aggregazione](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_lod_replication.htm).

Se la parola chiave INCLUDE era stata utilizzata nell’espressione Level of Detail al posto di FIXED, i valori sarebbero diversi per ogni stato, perché Tableau aggiungerebbe la dimensione nell’espressione (\[Regione\]) con qualsiasi dimensione aggiuntiva nella vista (\[Stato\]) per determinare i valori dell’espressione. Il risultato sarebbe:

![Tabella che mostra la popolazione degli stati per regione.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_fixed_states_include.png)