---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b64d7cf5294e0cfa998a999fdf64430dc70cda3984c18eb57b9a5cd8e2d8145
title: Colorare una vista usando i gruppi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10745536b06aa1b69034a7f4a20980e43b32d18a07f7ee6f76a5c02a6504caa8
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
    
    - In Tableau Desktop, fai clic sul pulsante Gruppo ![Icona di allegato a forma di graffetta e icona del menu contestuale.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc1.png) presente sulla barra degli strumenti o fai clic con il pulsante destro del mouse e seleziona Gruppo.
    - In Tableau Server o Tableau Cloud fai clic sull’icona Gruppo nelle informazioni.
    
    ![Grafico a dispersione con due cluster di punti dati, uno in basso a sinistra e uno in alto a destra, con un’icona di allegato evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc14.png)

Vengono raggruppati gli indicatori selezionati e tutti gli altri membri vengono combinati in una categoria "Altro". Il nuovo campo gruppo viene aggiunto automaticamente a Colore. Per ulteriori informazioni sul raggruppamento dei campi tramite la categoria Altro, vedi [Includere un altro gruppo](https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups_creating.htm#Include).

![Grafico a dispersione che mostra la relazione tra profitto e vendite, segmentata per sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc15.png)

**Nota:** se sono già presenti dei campi in Colore, questi vengono spostati in Dettaglio e sostituiti con il campo del gruppo.

Quando crei dei gruppi selezionando gli indicatori, è possibile che questi ultimi rappresentino più dimensioni. Ad esempio, puoi disporre di un grafico a dispersione che mostri un confronto tra le Vendite e il Profitto in base alla Regione e alla Sottocategoria. In questo caso, una selezione di indicatori rappresenta i membri delle due dimensioni, Regione e Sottocategoria. Quando la selezione rappresenta più dimensioni, il menu Gruppo ti consente di scegliere di raggruppare in base a Tutte le dimensioni o a una determinata dimensione.

![Grafico a dispersione con informazioni che mostrano le opzioni relative all’allegato.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc16.png)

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

<table class="table--plain"><tbody><tr><th>Tutte le dimensioni</th><th>Sottocategoria</th><th>Regione</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/ad-hoc17.png" alt="Grafico a dispersione che mostra la relazione tra profitto e vendite, segmentata per sottocategoria."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/ad-hoc18.png" alt="Grafico a dispersione con due cluster di punti dati."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/ad-hoc19.png" alt="Un grafico a dispersione rappresenta visivamente la correlazione tra profitto e vendite, con distinzioni regionali in diversi colori."></td></tr><tr><td style="vertical-align: top;">Si combinano i 5 indicatori, mentre gli indicatori restanti vengono aggiunti a una categoria "Altro".</td><td style="vertical-align: top;">Vengono combinati tutti gli indicatori associati a una delle tre sottocategorie, mentre i restanti vengono aggiunti a una categoria "Altro".</td><td style="vertical-align: top;">Vengono combinati tutti gli indicatori associati alle quattro regioni, mentre i restanti vengono aggiunti a una categoria "Altro".</td></tr></tbody></table>