---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 446c6a652ef9d6539c2a5edb0a582a4b75b7eee0b47f7477aeb2b2f8a5927aec
title: Gepubliceerde extracten vernieuwen vanuit Tableau Desktop
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02fd2c513cf2c8fafe007f40813eaa7382284902167d30773d3d7f3e52cd1e9c
description: Refresh published extracts from Tableau Desktop.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gepubliceerde extracten vernieuwen vanuit Tableau Desktop

U kunt updates van gepubliceerde extracten vanuit Tableau Desktop verzenden.Deze optie is het meest geschikt voor het vernieuwen van data-extracten die u op uw lokale netwerk bewaart.

1. Maak in Tableau Desktop verbinding met de databron die is gepubliceerd naar Tableau Cloud, of open een werkmap die er verbinding mee maakt.
    
    Om verbinding te maken met de server, gebruikt u het adres **https://online.tableau.com**.
    
    In het deelvenster Data wordt bij een databron die op een Tableau-server is gepubliceerd, een Tableau-pictogram naast de naam weergegeven.
    
    ![Voorbeeld van Superstore-databron op server.](/tableau/next/nl-nl/online/nl-nl/Img/DataSourceOnServer.png)
2. Selecteer Data > Tableau Data Server en kies een van de volgende opties:
    
    - Vernieuwen van bron
        
        Vernieuwt het extract (volledig of incrementeel) met behulp van de data in de oorspronkelijke databron.
        
        Deze opdracht is alleen beschikbaar voor extracten die een verbinding hebben met de oorspronkelijke databron.Als u rechtstreeks verbinding hebt gemaakt met een extractbestand en dit vervolgens hebt gepubliceerd, is de verbinding met de oorspronkelijke databron niet inbegrepen.
    - Data uit databron toevoegen
        
        Hiermee wordt het extract bijgewerkt vanuit een andere databron in de werkmap.
    - Data uit bestand toevoegen
        
        Hierbij wordt het extract bijgewerkt vanuit de inhoud van een bestand als het oorspronkelijke databrontype van het extract dezelfde op bestanden gebaseerde databron, of hetzelfde extractbestand is.

**Opmerking:** Als u de optie Tableau Data Server niet ziet, is uw databron mogelijk niet gepubliceerd naar Tableau Cloud (in dat geval wordt het bovenstaande pictogram niet weergegeven).Als u de Tableau Data Server-optie ziet, maar er geen vernieuwingsopdrachten beschikbaar zijn, bestaat de databron wel op de server, maar is het geen extract.Het kan dan bijvoorbeeld gaan om een liveverbinding met data die op internet worden gehost.

## Zie ook

Onderwerpen in de sectie [Data extraheren](https://help.tableau.com/current/pro/desktop/nl-NL/help.htm#extracting_data.htm) in de Tableau Help.