---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6abf67c9af73f38c24f76ce6f72eec32ee85d5cd60e306ebfbbcf2efe6fae22d
title: Geografische data combineren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e9268bb23ad56209ea43ca1d7f944db157eb015c5e32c9c52885593794687f2
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geografische data combineren

Dit voorbeeld laat zien hoe u geografische data kunt combineren in Tableau met behulp van twee kleine voorbeelddatabronnen. Volg de stappen in dit onderwerp om te leren hoe u een bestand maakt dat uw geografische data definieert, hoe u twee databronnen combineert en hoe u de onderstaande kaartweergave bouwt met behulp van de twee databronnen.

De onderstaande ingesloten weergave toont beroemde theaters over de hele wereld en is gemaakt door geografische data te combineren met een andere databron. Wijs met de muis de markeringen aan in de weergave om informatie over elk theater te zien. Als u de stappen in dit onderwerp wilt volgen, klikt u op Downloaden in de onderstaande weergave en selecteert u vervolgens Tableau-werkmap. Hiermee wordt de weergave in Tableau Desktop geopend.

## Stap 1: Een bestand maken dat uw geografische data definieert

Wanneer u een databron hebt met geografische informatie die niet automatisch wordt gegeocodeerd in Tableau, is de eerste stap het aanmaken van een tweede databron waarin de breedtegraad- en lengtegraadwaarden voor die informatie zijn gedefinieerd. U maakt later verbinding met dit bestand in Tableau Desktop en combineert het met uw oorspronkelijke databron.

Maak een tweede databron met de volgende informatie:

- **Kolom Geografische naam**: Deze kolom bevat alle geografische informatie die u op een kaartweergave wilt plotten en komt doorgaans overeen met de naam van een geografische kolom in uw oorspronkelijke data. Als uw oorspronkelijke databron bijvoorbeeld een kolom met de naam Straat heeft, moet uw tweede databron ook een kolom met de naam Straat bevatten. De data in deze kolom zijn dan alle straatadressen die u op een kaartweergave wilt plotten.
    
    Als de kolom niet overeenkomt met de naam van een geografische kolom in uw oorspronkelijke databron, moet u mogelijk de relaties tussen uw twee databronnen in Tableau Desktop bewerken. Zie [Stap 3](#Step3) voor meer informatie.
    
    Tot slot mag deze kolom niet overeenkomen met de namen van geografische rollen die al in Tableau voorkomen, zoals **Bestuurlijk gebied**, **Netnummer** of **CBSA/MSA**.
    
    **Opmerking:** De data in deze kolommen kunnen tekenreeksen of getallen zijn. Als uw locaties echter getallen zijn, met name getallen met voorloopnullen (bijvoorbeeld 00501), zorg er dan voor dat het datatype van het veld is ingesteld op Tekenreeks in Tableau. Zie [Datatypen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_datatypes.htm) voor meer informatie.
- **Kolommen Breedtegraad en Lengtegraad**: De waarden in deze kolommen moeten in decimale graden zijn (bijvoorbeeld 47,651808, -122,356881).

Hieronder ziet u een voorbeeld van een originele databron met geografische locaties en een tweede databron die deze geografische locaties definieert.

<table><colgroup><col><col></colgroup><tbody><tr><td><b>Oorspronkelijke databron</b></td><td><b>Tweede databron</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/blend_geodata2.png" alt="Een deel van een tabel over theaters met de volgende kolomkoppen: naam, geschat aantal zitplaatsen en straatadres."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/blend_geodata1.png" alt="Een deel van een tabel met de volgende kolomkoppen: straatadres, breedtegraad en lengtegraad."></td></tr></tbody></table>

## Stap 2: Verbinding maken met de databronnen

1. Maak verbinding met de oorspronkelijke databron.
2. Maak verbinding met de databron die uw geografische data definieert.
    
    ![Datavenster met de naam, het adres en de namen van meetwaarden van dimensies.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata3.png)

## Stap 3: Relaties bewerken

(Optioneel) Als de twee databronnen dezelfde kolomnamen delen, worden uw data automatisch gecombineerd wanneer u velden aan de weergave toevoegt. Als het bestand dat u hebt gemaakt om uw geografische data te definiëren echter niet dezelfde kolomnaam heeft als de geografische data in uw oorspronkelijke databron, moet u een relatie tussen die twee velden maken met behulp van de optie Relaties bewerken. Zie [Uw data combineren](https://help.tableau.com/current/public/desktop/nl-nl/multiple_connections.htm#step4relationships) voor meer informatie over het bewerken van relaties.

### Stap 4: De data op een kaartweergave plotten

1. Selecteer in het deelvenster Data de tweede databron die uw geografische data definieert. Wijs onder Meetwaarden de geografische rol Breedtegraad toe aan het veld Breedtegraad en de geografische rol Lengtegraad aan het veld Lengtegraad. Zie [Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm) voor meer informatie.
    
    ![Wijs geografische rollen toe aan velden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata4.gif)
2. Selecteer in het deelvenster Data de oorspronkelijke databron en sleep vervolgens het veld dat u op een kaart wilt plotten naar **Detail** op de kaart **Markeringen**.
    
    ![Sleep een dimensieveld naar Detail.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata5.gif)
    
    **Opmerking:** Dit veld moet het datatype Tekenreeks hebben en een dimensie zijn. Zie [Datatypen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_datatypes.htm) voor meer informatie over het wijzigen van het dadatype van een veld.
3. Selecteer in het deelvenster Data de tweede databron en dubbelklik vervolgens op Breedtegraad en Lengtegraad om deze toe te voegen aan de containers Kolommen en Rijen.
    
    Het linkpictogram ![Een roodoranje kettingpictogram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata8.png) geeft aan dat het veld Straatadres is gecombineerd met het veld Straatadres in de oorspronkelijke databron. Een onderbroken linkpictogram ![Een pictogram van een gebroken blauwe ketting.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata9.png) geeft aan dat het veld Straatadres niet is gecombineerd met het veld Straatadres in de oorspronkelijke databron.
    
    ![Een deelvenster Data waarin twee datasets, dimensies en opties voor filteren en sorteren worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata6.png)

De weergave is nu compleet. Elke markering vertegenwoordigt een adres uit de oorspronkelijke databron.

![Een wereldkaart met blauwe markeringen die de gemiddelde breedtegraad en lengtegraad aangeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_geodata7.png)

## Zie ook

[Het verschil tussen datacombinatie en aangepaste geocodering](https://help.tableau.com/current/public/desktop/nl-nl/maps_customgeocode_datablend.htm)