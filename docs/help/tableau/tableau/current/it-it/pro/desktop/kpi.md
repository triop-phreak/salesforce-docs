---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ffd15bcbb29fe6ab7a997a305c0775f909f177156226e9090654fa78d8d0d42
title: Visualizzare gli indicatori chiave di prestazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/kpi.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/kpi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e32b96707c710da802bf7816911d48417fadb1795f1d644550097205c4a5bcfc
description: Create a view that visualizes Key Progress Indicators using threshold calculations and shapes.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Visualizzare gli indicatori chiave di prestazione

In questo articolo viene illustrato come creare una vista in cui vengono mostrati gli indicatori chiave di prestazione (KPI). Un indicatore chiave di prestazione è un valore misurabile che indica il livello di efficienza con cui un’azienda sta raggiungendo i propri principali obiettivi aziendali. A un livello generale, la procedura richiede di eseguire quanto segue:

1. Creare una vista che includa i campi (misure) che si desiderano valutare.
2. Creare un campo calcolato che determini la soglia di demarcazione tra successo e fallimento.
3. Aggiornare la vista per utilizzare gli indicatori di forma specifici del KPI affinché mostri i valori che si trovano al di sopra e al di sotto della soglia.

**Nota**: quando si è connessi a Microsoft Analysis Services, i calcoli KPI definiti nel cubo non sono disponibili in Tableau. Come indicato nella procedura riportata di seguito, è possibile scrivere i propri calcoli KPI direttamente all’interno di Tableau e quindi utilizzare i relativi parametri per creare analisi di simulazione sugli indicatori KPI estremamente flessibili. Per maggiori informazioni sulle considerazioni particolari relative alle origini dati multidimensionali, consulta [Origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm).

Nello scenario viene utilizzata l’origine dati Esempio - Supermercato fornita con Tableau Desktop per mostrare come creare una vista KPI che mostri un segno di spunta verde per qualsiasi dato di vendita superiore a $ 25.000 e una X rossa per qualsiasi dato di vendita inferiore a $ 25.000.

## Creare una vista che includa il campo che si desidera valutare

In questo caso, il campo è Vendite.

1. Connettiti all’origine dati Esempio - Supermercato.
2. Nel riquadro Dati, trascina Sottocategoria in Righe e Regione in Colonne.
3. Nel riquadro Dati, trascina Vendite in Testo nella scheda Indicatori.

## Creare un campo calcolato che determini la soglia di demarcazione tra successo e fallimento

1. Nel menu Analisi seleziona Crea campo calcolato per aprire l’editor di calcolo. Assegna un nome all’indicatore KPI del calcolo e digita o incolla quanto segue nella formula:
    
    `IF SUM ([Sales]) > 25000 THEN "Above Benchmark" ELSE "Below Benchmark" END`
2. Fai clic su OK.

## Aggiornare la vista per l’utilizzo di indicatori di forma specifici dei KPI

1. Nella scheda Indicatori, seleziona Forma dall’elenco a discesa della vista:
    
    ![Forma selezionata dall'elenco a discesa della vista nella scheda Indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/kpi1.png)
2. Trascina il campo KPI dall’area Misure del riquadro Dati a Forma nella scheda Indicatori.
3. Fai clic su Forma nella scheda Indicatori per aprire la finestra di dialogo Modifica forma.
    
    Per ulteriori informazioni sulle forme, vedi Forma in [Modificare il tipo di indicatore nella vista](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_marktypes.htm).
4. Dall’elenco a discesa Seleziona tavolozza forme, scegli KPI.
    
    Ora puoi associare valori specifici del campo KPI a forme specifiche.
5. Fai clic su Superiore a benchmark in Seleziona elemento dati, quindi sul segno di spunta verde nella tavolozza.
6. Fai clic su Inferiore a benchmark in Seleziona elemento dati, quindi sul segno di spunta rosso nella tavolozza.
    
    La finestra di dialogo Modifica forma avrà ora il seguente aspetto:
    
    ![Finestra di dialogo Modifica forma con opzioni per configurare la forma del KPI selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/kpi2.png)
7. Fai clic su OK per chiudere la finestra di dialogo Modifica forma.
    
    Le forme nella vista mostrano gli indicatori corretti. Ora dovrai solo nascondere i numeri delle vendite.
8. Trascina SUM(Sales) nella scheda Indicatori su Dettaglio.
    
    ![Somma della dimensione delle vendite visualizzata nella sezione Dettagli della scheda Indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/kpi3.png)

Ora hai una vista completa che mostra le prestazioni dei singoli prodotti (sottocategorie) nelle quattro regioni:

![Una visualizzazione che mostra le prestazioni di diverse sottocategorie di prodotti in quattro regioni.](/tableau/current/it-it/pro/desktop/it-it/Img/kpi4.png)

La vista in se' potrebbe non essere estremamente interessante, ma potrebbe essere un’aggiunta utile a una dashboard che presenta ulteriori metriche di prestazione.