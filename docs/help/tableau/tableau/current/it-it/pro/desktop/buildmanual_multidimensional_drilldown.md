---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da113273d50f1bcfba2df98175d4b76a217f76f5fdee95729466bb1b21f718dd
title: Eseguire il drill down e il drill up in una gerarchia delle origini dati del cubo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d37fc8bcee9bf6d2df945621818284fe72a98d896ca5fcfa0f915e81a5b2a4bb
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Eseguire il drill down e il drill up in una gerarchia delle origini dati del cubo

**Nota:** le seguenti informazioni si applicano solo a determinate origini dati multidimensionali.

Le origini dati multidimensionali (cubo) contengono gerarchie. Uno dei modi più utili per navigare tra le gerarchie consiste nel drill down o nel drill up. Ad esempio, se esamini i totali delle vendite per vari anni, puoi eseguire il drill down e visualizzare le vendite per tutti i mesi in ogni anno. In alternativa, se esamini i totali delle vendite per tutti i mesi, puoi eseguire il drill up visualizzare le vendite per ogni anno.

## Gerarchie nelle origini dati del cubo

**Quando sei connesso alle origini dati del cubo, non puoi creare o personalizzare gerarchie in Tableau**. Le gerarchie devono essere create nel cubo **prima** di connetterti a Tableau.

Le gerarchie vengono visualizzate con l’icona seguente nel riquadro Dati: ![cube\_hierarchy1.png](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy1.png)

Di seguito è riportato un esempio di gerarchia:

![Gerarchia delle categorie di prodotti espansa con categorie di prodotti, sottocategorie e nomi di prodotti.](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy2.1.png)

**Nota**: puoi eseguire il drill up o il drill down solo nei campi che fanno parte di una gerarchia.

## Eseguire il drill up e il drill down per **tutti** i membri della dimensione in una gerarchia

Per eseguire il drill up e il drill down per tutti i membri della dimensione in una gerarchia:

- Nello spazio Colonne o Righe, oppure nella scheda Indicatori, fai clic sul segno più (+) in un campo per eseguire il drill down o sul segno meno (-) per eseguire il drill up.
    
    ![ Esegui il drill up e il drill down per tutti i membri della dimensione in una gerarchia.](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy5.gif)

## Eseguire il drill up e il drill down per i **singoli** membri della dimensione in una gerarchia

Per eseguire il drill down e il drill up per i singoli membri della dimensione in una gerarchia:

- Fai clic con il pulsante destro del mouse su un’intestazione di tabella e seleziona Drill down o Drill up .
    
    ![Esegui il drill down e il drill up per i singoli membri della dimensione in una gerarchia.](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy6.gif)
    
    Questo è spesso indicato come drill down non uniforme perché si espongono solo i membri di interesse invece di esporre tutti i membri di un dato livello.
    
    Per esempio, qui di seguito puoi vedere la differenza tra il drill down per tutti gli elementi della dimensione e il drill down per i singoli elementi della dimensione.
    
    **Singolo membro della dimensione: biciclette**
    
    ![Una tabella che mostra gli importi delle vendite suddivisi in categorie e sottocategorie di prodotti.](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy3.png)
    
    **Tutti i membri della dimensione**
    
    ![Una tabella che mostra gli importi delle vendite suddivisi per sottocategorie di prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/cube_hierarchy4.png)

Un motivo per utilizzare un drill non uniforme è se l’origine dati ha una gerarchia irregolare (layout asimmetrico). Potresti anche voler vedere i figli solo per il membro di interesse.

**Nota**: eseguire il drill down e il drill up dei risultati nel filtrare i dati.