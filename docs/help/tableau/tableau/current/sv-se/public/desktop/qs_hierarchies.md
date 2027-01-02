---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea00259db658055896b70c247e468690b06f882709cf0560003a157e37e5bf83
title: Skapa hierarkier
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57be199c0f1a0175be6eec97743145ed9bb04017f9cc015807dd4dc96b7a6463
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa hierarkier

När du ansluter till en datakälla separerar Tableau automatiskt datumfälten i hierarkier, så att du enkelt kan dela upp visualiseringen. Du kan även skapa egna, anpassade hierarkier. Om du till exempel har en uppsättning fält, som heter Region, Län och Kommun, kan du skapa en hierarki ur dessa fält så att du snabbt kan gå nedåt i nivåer i visualiseringen.

## Skapa en hierarki

Skapa en hierarki:

1. I rutan **Data** drar du ett fält och släpper det direkt på ett annat fält.  
    
    **Obs!** När du vill skapa en hierarki ur ett fält i en mapp högerklickar (kontroll-klickar på Mac) du på fältet och väljer sedan **Skapa hierarki**.
2. När du uppmanas om det anger du ett namn på hierarkin och klickar på OK.
3. Dra ytterligare fält till hierarkin efter behov. Du kan även sortera om fälten i hierarkin genom att dra dem till en ny position.
    
    ![Skapa hierarkier i rutan Data.](/tableau/current/sv-se/public/desktop/sv-se/Img/hierarchies1.gif)
    
    ## Gå uppåt eller nedåt i en hierarki
    
    När du lägger till ett fält från en hierarki till visualiseringen kan du snabbt gå uppåt eller nedåt i hierarkin för att lägga till eller ta bort fler detaljnivåer.
    
    Gå uppåt eller nedåt i en hierarki i Tableau Desktop eller i webbredigering:
    
    - I visualiseringen klickar du på **+** eller **\-** på hierarkifältet.
        
        ![Skapa en hierarki i hyllan Kolumner.](/tableau/current/sv-se/public/desktop/sv-se/Img/hierarchy1.gif)
        
        När du redigerar eller visar visualiseringen på webben har du alternativet att klicka på **+** eller **\-** bredvid en fältetikett.
        
        ![Skapa en hierarki i visualiseringen.](/tableau/current/sv-se/public/desktop/sv-se/Img/hierarchy2.gif)
    
    ## Ta bort en hierarki
    
    Ta bort en hierarki:
    
    - I rutan **Data** högerklickar (kontroll-klickar på Mac) du på hierarkin och väljer Ta bort hierarki.
        
        Fälten i hierarkin tas bort från hierarkin och hierarkin försvinner från rutan Data.