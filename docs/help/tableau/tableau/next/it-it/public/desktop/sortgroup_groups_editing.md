---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc0a8db48bc1e9d7fa66dd9a6cf35c85da309efc861d441f8f020b7baead1cbb
title: Colorare una vista usando i gruppi
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bd94861d510b0ab4237ffb6b774119f19b3796d391e6441623daaa28269282e
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Colorare una vista usando i gruppi

Oltre a correggere gli errori dei dati e a combinare le dimensioni, puoi identificare i gruppi di indicatori correlati in maniera visiva selezionando direttamente gli indicatori. Questa tecnica è particolarmente utile quando lavori con un grafico a dispersione o una vista che non dispone di intestazioni selezionabili per la definizione del gruppo.

1. Premi il tasto CTRL o MAIUSC sulla tastiera per selezionare uno o più indicatori nella vista. In Mac, utilizza il tasto Maiuscole.
2. Per creare un gruppo, svolgi le operazioni seguenti:
    
    - In Tableau Desktop, fai clic sul pulsante Gruppo ![Icona di allegato a forma di graffetta e icona del menu contestuale.](/tableau/next/it-it/public/desktop/it-it/Img/ad-hoc1.png) presente sulla barra degli strumenti o fai clic con il pulsante destro del mouse e seleziona Gruppo.
    - In Tableau Server o Tableau Cloud fai clic sull’icona Gruppo nelle informazioni.
    
    ![Grafico a dispersione con due cluster di punti dati, uno in basso a sinistra e uno in alto a destra, con un’icona di allegato evidenziata.](/tableau/next/it-it/public/desktop/it-it/Img/ad-hoc14.png)

Vengono raggruppati gli indicatori selezionati e tutti gli altri membri vengono combinati in una categoria "Altro". Il nuovo campo gruppo viene aggiunto automaticamente a Colore. Per ulteriori informazioni sul raggruppamento dei campi tramite la categoria Altro, vedi [Includere un altro gruppo](https://help.tableau.com/v0.0/public/desktop/it-it/sortgroup_groups_creating.htm#Include).

![Grafico a dispersione che mostra la relazione tra profitto e vendite, segmentata per sottocategoria.](/tableau/next/it-it/public/desktop/it-it/Img/ad-hoc15.png)

**Nota:** se sono già presenti dei campi in Colore, questi vengono spostati in Dettaglio e sostituiti con il campo del gruppo.

Quando crei dei gruppi selezionando gli indicatori, è possibile che questi ultimi rappresentino più dimensioni. Ad esempio, puoi disporre di un grafico a dispersione che mostri un confronto tra le Vendite e il Profitto in base alla Regione e alla Sottocategoria. In questo caso, una selezione di indicatori rappresenta i membri delle due dimensioni, Regione e Sottocategoria. Quando la selezione rappresenta più dimensioni, il menu Gruppo ti consente di scegliere di raggruppare in base a Tutte le dimensioni o a una determinata dimensione.

![Grafico a dispersione con informazioni che mostrano le opzioni relative all’allegato.](/tableau/next/it-it/public/desktop/it-it/Img/ad-hoc16.png)

Nell’esempio precedente, i 5 indicatori selezionati rappresentano una regione e le combinazioni di sottocategoria seguenti.

- Ovest, fotocopiatrici
- Ovest, rilegatrici
- Ovest, accessori
- Est, fotocopiatrici
- Centrale, fotocopiatrici
- Sud, arte
- Sud, buste
- Sud, etichette
- Ovest, buste
- Ovest, etichette

Le viste riportate di seguito mostrano i risultati del raggruppamento per Tutte le dimensioni, Sottocategoria e Regione.

<table class="table--plain"><tbody><tr><th>Tutte le dimensioni</th><th>Sottocategoria</th><th>Regione</th></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/it-it/Img/ad-hoc17.png" alt="Grafico a dispersione che mostra la relazione tra profitto e vendite, segmentata per sottocategoria."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/it-it/Img/ad-hoc18.png" alt="Grafico a dispersione con due cluster di punti dati."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/it-it/Img/ad-hoc19.png" alt="Un grafico a dispersione rappresenta visivamente la correlazione tra profitto e vendite, con distinzioni regionali in diversi colori."></td></tr><tr><td style="vertical-align: top;">Si combinano i 5 indicatori, mentre gli indicatori restanti vengono aggiunti a una categoria "Altro".</td><td style="vertical-align: top;">Vengono combinati tutti gli indicatori associati a una delle tre sottocategorie, mentre i restanti vengono aggiunti a una categoria "Altro".</td><td style="vertical-align: top;">Vengono combinati tutti gli indicatori associati alle quattro regioni, mentre i restanti vengono aggiunti a una categoria "Altro".</td></tr></tbody></table>