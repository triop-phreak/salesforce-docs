---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47ee9c62e73ab9c71e1d9df49bc527db3d9de3e377fbeb68a3df84f4a7ce6750
title: Creare gerarchie
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cc8e7503a300ec30946c43e14865d6ccae942dfa28b1b7608ee948941a4ba07
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare gerarchie

Quando ti connetti a un’origine dati, Tableau separa automaticamente i campi data in gerarchie, in modo da poter suddividere facilmente la visualizzazione. Puoi inoltre creare gerarchie personalizzate. Se, ad esempio, disponi di un insieme di campi denominato Regione, Stato e Contea, è possibile creare una gerarchia da questi campi in modo da poter eseguire rapidamente il drill-down tra i livelli della visualizzazione.

## Creare una gerarchia

Per creare una gerarchia:

1. Nel riquadro **Dati** , trascina un campo e rilascialo direttamente sopra un altro campo.  
    
    **Nota:** quando desideri creare una gerarchia da un campo all’interno di una cartella, fai clic con il pulsante destro del mouse (CTRL + clic su un Mac), quindi seleziona **Crea gerarchia**.
2. Quando richiesto, immetti un nome per la gerarchia e fai clic su OK.
3. Trascina ulteriori campi nella gerarchia, in base alle esigenze. È inoltre possibile riordinare i campi nella gerarchia trascinandoli in una nuova posizione.
    
    ![Crea gerarchie nel riquadro Dati.](/tableau/current/it-it/public/desktop/it-it/Img/hierarchies1.gif)
    
    ## Eseguire il drill-up o il drill-down in una gerarchia
    
    Quando aggiungi un campo da una gerarchia alla visualizzazione, è possibile eseguire rapidamente il drill up o down nella gerarchia per aggiungere o sottrarre più livelli di dettaglio.
    
    Per eseguire il drill-up o il drill-down in una gerarchia in Tableau Desktop o in Web authoring:
    
    - Nella visualizzazione, fai clic sull’icona **+** o **\-** nel campo della gerarchia.
        
        ![Creare una gerarchia nello spazio Colonne.](/tableau/current/it-it/public/desktop/it-it/Img/hierarchy1.gif)
        
        Quando modifichi o vedi la visualizzazione sul Web, è possibile scegliere l’icona **+** o **\-** accanto a un’etichetta di campo.
        
        ![Crea una gerarchia nella visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/hierarchy2.gif)
    
    ## Rimuovere una gerarchia
    
    Per rimuovere una gerarchia:
    
    - Nel riquadro **Dati** , fai clic con il pulsante destro del mouse (CTRL + clic su un Mac) sulla gerarchia e seleziona Rimuovi gerarchia.
        
        I campi della gerarchia vengono rimossi da essa e questa scompare dal riquadro Dati.