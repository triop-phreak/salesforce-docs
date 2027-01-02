---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7c3ce58229dbb827c2590411680aa7ee68193e42fe6f42941bdfd754b36b124
title: Hiërarchieën maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efdc67823ae6c8a96eb02cdda0f54c7dc18c76f64cf852d35ddb311b5b8d403c
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hiërarchieën maken

Wanneer u verbinding maakt met een databron, scheidt Tableau automatisch datumvelden in hiërarchieën, zodat u de visualisatie eenvoudig kunt opsplitsen. U kunt ook uw eigen aangepaste hiërarchieën maken. Als u bijvoorbeeld een set velden met de namen Regio, Staat en Provincie hebt, kunt u een hiërarchie van deze velden maken, zodat u snel kunt inzoomen op de verschillende niveaus in de visualisatie.

## Een hiërarchie maken

Een hiërarchie maken:

1. In het deelvenster **Data** sleept u een veld naar een ander veld en zet u het daarop neer.  
    
    **Opmerking:** Wanneer u een hiërarchie wilt maken van een veld in een map, klikt u met de rechtermuisknop (control-klik op een Mac) op het veld en selecteert u vervolgens **Hiërarchie maken**.
2. Wanneer u daarom wordt gevraagd, voert u een naam in voor de hiërarchie en klikt u op OK.
3. Sleep indien nodig extra velden naar de hiërarchie. U kunt de volgorde van velden in de hiërarchie ook wijzigen door ze naar een nieuwe positie te slepen.
    
    ![Hiërarchieën maken in het deelvenster Data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/hierarchies1.gif)
    
    ## Minder of meer details weergeven in een hiërarchie
    
    Wanneer u een veld uit een hiërarchie aan de visualisatie toevoegt, kunt u snel minder of meer details weergeven in een hiërarchie om meer detailniveaus toe te voegen of te verwijderen.
    
    Om meer of minder details weer te geven in een hiërarchie in Tableau Desktop of in webauthoring:
    
    - Klik in de visualisatie op de pictogrammen **+** of **\-** op het hiërarchieveld.
        
        ![Maak een hiërarchie in de container Kolommen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/hierarchy1.gif)
        
        Wanneer u de visualisatie op het web bewerkt of bekijkt, hebt u de mogelijkheid om op de pictogrammen **+** of **\-** te klikken naast een veldlabel.
        
        ![Maak een hiërarchie in de visualisatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/hierarchy2.gif)
    
    ## Een hiërarchie verwijderen
    
    Een hiërarchie verwijderen:
    
    - Klik in het deelvenster **Data** met de rechtermuisknop (op een Mac met de Control-toets) op de hiërarchie en selecteer Hiërarchie verwijderen.
        
        De velden in de hiërarchie worden verwijderd en de hiërarchie verdwijnt uit het Data-deelvenster.