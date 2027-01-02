---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4ba639e239a78d517da7df2f7127c07bed08ca4a18c5e81910bef158bb73982
title: Creare gerarchie
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a069b6e1a4a6b6a29360778d14e093b19556a467104d9315119b7c6249697c88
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
    
    ![Crea gerarchie nel riquadro Dati.](/tableau/next/it-it/public/desktop/it-it/Img/hierarchies1.gif)
    
    ## Eseguire il drill-up o il drill-down in una gerarchia
    
    Quando aggiungi un campo da una gerarchia alla visualizzazione, è possibile eseguire rapidamente il drill up o down nella gerarchia per aggiungere o sottrarre più livelli di dettaglio.
    
    Per eseguire il drill-up o il drill-down in una gerarchia in Tableau Desktop o in Web authoring:
    
    - Nella visualizzazione, fai clic sull’icona **+** o **\-** nel campo della gerarchia.
        
        ![Creare una gerarchia nello spazio Colonne.](/tableau/next/it-it/public/desktop/it-it/Img/hierarchy1.gif)
        
        Quando modifichi o vedi la visualizzazione sul Web, è possibile scegliere l’icona **+** o **\-** accanto a un’etichetta di campo.
        
        ![Crea una gerarchia nella visualizzazione.](/tableau/next/it-it/public/desktop/it-it/Img/hierarchy2.gif)
    
    ## Rimuovere una gerarchia
    
    Per rimuovere una gerarchia:
    
    - Nel riquadro **Dati** , fai clic con il pulsante destro del mouse (CTRL + clic su un Mac) sulla gerarchia e seleziona Rimuovi gerarchia.
        
        I campi della gerarchia vengono rimossi da essa e questa scompare dal riquadro Dati.