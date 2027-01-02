---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c6ae964a142b4cbc58504569325c3bc5aa242f1403dcf41059368270fa94afe
title: Unione di dati riepilogativi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/multipleconnections_summarydata.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/multipleconnections_summarydata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1b5990fa8dd09090806592d01d19237dbd27e1921738634097e642a183f3c70
description: Use data blending to combine primary data with summary data from a large source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Unione di dati riepilogativi

L’unione dei dati è un metodo per combinare i dati. L’unione dei dati funziona integrando i dati dell’origine dati primaria con i dati dell’origine dati secondaria.

Quando una delle origini dati in uso è di grandi dimensioni, puoi ridurre il tempo query utilizzando la funzione di unione dei dati per combinare i dati nell’origine dati primaria con i dati di riepilogo provenienti dall’origine dati secondaria (origine dati di grandi dimensioni).

Ad esempio, supponiamo di avere due origini dati: Store - Nord e Store - Sud. Store - Nord è l’origine dati primaria e Store - Sud è l’origine dati secondaria di grandi dimensioni. Per ridurre i tempi query quando lavori con un’origine dati di grandi dimensioni come Store - Sud, puoi utilizzare la funzione di unione dei dati per eseguire l’unione solo dei dati di riepilogo dell’origine dati secondaria di grandi dimensioni (Store - Sud) con i dati nell’origine dati primaria più piccola e presumibilmente più veloce.

Per eseguire l’unione dei dati di riepilogo, puoi eseguire queste operazioni:

1. Crea una relazione tra le origini dati.
2. Porta i dati di riepilogo dall’origine dati primaria all’origine dati secondaria.
3. Confronta i dati dell’origine dati primaria con i dati di riepilogo nell’origine dati secondaria.

## Fase 1: Crea una relazione tra le origini dati primaria e secondaria

1. Scarica e apri quanto segue da Tableau Public.
    
    1. Accedi a [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1).
    2. Fai clic su Scarica cartella di lavoro nell’angolo in alto a destra.
    
    Nella cartella di lavoro, la dimensione Data dell’ordine è già presente nello spazio Colonne rendendolo il primo campo della vista e stabilendo _Store - Nord_ come origine dati primaria per il foglio. L’origine dati _Archivio - Sud_ è inclusa anche nella cartella di lavoro e funge da origine dati secondaria di grandi dimensioni.
2. Seleziona Dati > Modifica relazioni.
3. Nella finestra di dialogo Relazioni, seleziona Personalizza e quindi fai clic su Aggiungi.
4. Nella finestra di dialogo Aggiungi/Modifica mapping campo, in entrambi gli elenchi fai clic sulla freccia accanto a Data ordine, seleziona **Anno (data ordine)** e quindi fai clic su OK.
5. Nella finestra di dialogo Relazioni, fai clic nuovamente su Aggiungi.
6. Nella finestra di dialogo Aggiungi/Modifica mapping campo, in entrambi gli elenchi, fai clic su **Tipo prod. 1** e quindi su OK.
    
    ![Finestra di dialogo Relazioni con Personalizza selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/blending_summary_relationship.png)

## Fase 2: Porta i dati di riepilogo dall’origine dati primaria all’origine dati secondaria

1. Nel riquadro Dati seleziona l’origine dati Store - Nord.
2. Seleziona Analisi > Crea campo calcolato.
3. Nella finestra di dialogo di calcolo, procedi come segue:
    
    1. Nella casella di testo del nome, immetti **Vendite per Store - Sud**.
    2. Nella casella di testo della formula, digita la funzione ZN, la funzione SOMMA e il campo Vendite aggregate dall’origine dati Store - Sud.
        
        La formula deve essere simile alla seguente: `ZN(SUM([Store - South].[Sales Total]))`
        
        Questa formula raccoglie solo i dati di vendita dall’origine dati secondaria di grandi dimensioni.
        
        ![Formula per calcolare le vendite totali di un negozio.](/tableau/current/it-it/public/desktop/it-it/Img/blending_summary_secondarycalc.png)
4. Seleziona Analisi > Crea campo calcolato.
5. Nella finestra di dialogo di calcolo, procedi come segue:
    
    1. Nella casella di testo del nome, accedi a **Vendite aggregate (Nord e Sud)**.
    2. Nella casella di testo della formula, digita quanto segue:
        
        `IF ISNULL([Sales for Store - South]) THEN 0 ELSE [Sales for Store - South]END`
        
        `+`
        
        `IF ISNULL (SUM([Sales Total])) THEN 0 ELSE SUM([Sales Total]) END`
        
        Questa formula aggiunge i dati di vendita dall’origine dati secondaria di grandi dimensioni ai dati di vendita dell’origine dati primaria per ottenere le vendite combinate per Store - Sud e Store - Nord.
        
        ![Finestra che mostra il codice per una formula per calcolare le vendite totali.](/tableau/current/it-it/public/desktop/it-it/Img/blending_summary_combinedcalc.png)

## Fase 3: Confronta i dati dell’origine dati primaria con i dati di riepilogo dell’origine dati secondaria

1. Dal riquadro Dati, trascina **Data ordine** allo spazio Colonne e **Prod 1** allo spazio Righe.
2. Trascina **Nomi misure** nello spazio Righe e quindi nello spazio Filtri.
3. Nella finestra di dialogo Filtro fai clic su Nessuno e quindi seleziona **Vendite aggregate**, **Vendite per Store - Sud**, **Vendite aggregate (Nord e Sud)**.
    
    ![Finestra di dialogo Filtro con i seguenti valori selezionati ed evidenziati: Totale vendite, Vendite per negozio - Sud e Totale vendite (Nord e Sud).](/tableau/current/it-it/public/desktop/it-it/Img/blending_summary_filter.png)
4. Dal riquadro Dati, trascina **Valori misure** su Testo.

Il risultato finale è una vista che riepiloga i dati dell’origine dati primaria e i dati dell’origine dati secondaria nella categoria Prodotto e Anno ordine.

![Dashboard che mostra le vendite per tipo di prodotto e anno.](/tableau/current/it-it/public/desktop/it-it/Img/blending_summary_final.png)

**Nota:** i dati relativi alle vendite di esempio in Store - Nord e Store - Sud sono identici e pertanto ottengono gli stessi risultati sia per il campo **Vendite aggregate** che per il campo **Vendite per Store - Sud**.