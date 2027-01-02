---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fdcc20a0f1012fec8cc0d5929c406c970a671cdf00dc70c68aecd078d37b3e9
title: Extracten bijwerken op Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c1c8b63267fa3b99cf620c345e014abd965c9c8b287a9cd83a3861906894937
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-databronnen die gebruikmaken van extracten bijwerken

U hebt de volgende opties voor het bijwerken van extractdatabronnen die zijn gepubliceerd naar Tableau Server of Tableau Cloud:

- **Optie 1:** U kunt de databron of een werkmap die ermee is verbonden, toevoegen aan een vernieuwingsschema in Tableau Server of Tableau Cloud (alleen voor cloudgebaseerde databronnen).
- **Optie 2:** U kunt de databron in Tableau Desktop bijwerken en vervolgens opnieuw publiceren.
- **Optie 3:** U kunt de databron op Tableau Server of Tableau Cloud vanuit Tableau Desktop aanvullen of vernieuwen, zonder dat u eerst het extract in Tableau Desktop hoeft aan te vullen of te vernieuwen.

In de rest van dit onderwerp wordt optie 3 beschreven.

## Tableau Server- of Tableau Cloud\-extracten uit Tableau Desktop bijwerken

Voordat u een extractdatabron op Tableau Server of Tableau Cloud probeert bij te werken, controleert u eerst of Tableau Desktop is verbonden met een gepubliceerde databron. U kunt controleren of Tableau Desktop is verbonden met een gepubliceerde databron via het Tableau Server-pictogram naast de naam van de databron in het deelvenster Data:

![Voorbeeld van Superstore-databron op server.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/DataSourceOnServer.png)

Om de gepubliceerde databron bij te werken, doet u het volgende:

1. Klik in Tableau Desktop met de rechtermuisknop (control-klik op een Mac) op de databron in het deelvenster Data
2. Selecteer Tableau Data Serveren kies een van de volgende opties:

- Server- en sitepad bewerken
    
    Als u de locatie van de databron in Tableau Server of Tableau Cloud hebt gewijzigd, kiest u deze optie om Tableau Desktop naar de nieuwe, juiste locatie te laten verwijzen.
- Vernieuwen van bron
    
    Vernieuwt het extract (volledig of incrementeel) met behulp van de oorspronkelijke data.
    
    Deze opdracht is alleen beschikbaar voor extracten die een verbinding met de oorspronkelijke data bevatten. Als u rechtstreeks verbinding hebt gemaakt met een extractbestand (.hyper) en dit vervolgens hebt gepubliceerd, is de verbinding met de oorspronkelijke data niet inbegrepen en is deze optie daarom niet beschikbaar.
- Van databron toevoegen
    
    Werkt het extract bij vanuit een andere open (en compatibele) databron. Als u rechtstreeks verbinding hebt gemaakt met een extractbestand (.hyper) en dit vervolgens hebt gepubliceerd, is de verbinding met de oorspronkelijke data niet inbegrepen en is deze optie daarom niet beschikbaar.

**Opmerking:** Als u de optie Tableau Data Server ziet, maar de opdrachten in het submenu niet beschikbaar zijn, bestaat de databron wel op de server, maar is het geen extract.

Het is ook mogelijk om een extract op Tableau Server bij te werken met behulp van een opdrachtregelprogramma. Zie [Tableau-opdrachtregelhulpprogramma voor data-extractie](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_TDE.htm) voor meer informatie.