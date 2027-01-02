---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d8abd3573eca2e436fac7a5ffc09099d1110310d862694fcda5d45f1727b27f
title: Serverversie bekijken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/version_server_view.md
canonical_url: https://help.tableau.com/current/server/nl-nl/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7200341bf846809ed4fdfc589e8e4b2e3cab9e4d2cc4f571b8ac4e72cffe8ded
description: View the Tableau Server and TSM version numbers.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Serverversie bekijken

Het is belangrijk om te weten welke versie van Tableau Server u gebruikt. Het bepaalt over welke functionaliteit en mogelijkheden u beschikt. De versie is ook belangrijk wanneer u een upgrade uitvoert. In sommige gevallen is de manier waarop u een upgrade uitvoert namelijk afhankelijk van welke versie u gebruikt en naar welke versie u upgradet. Het is gemakkelijk om na te gaan welke versie u gebruikt, als u eenmaal weet hoe u deze kunt vinden.

- Versie bekijken in Tableau Server: alle servergebruikers kunnen de versie van Tableau Server bekijken via het Help-menu in de webinterface van de server.
- Versie bekijken in Tableau Services Manager (TSM): TSM-beheerders kunnen de versies van TSM en Tableau Server bekijken via de TSM-opdrachtregel (CLI).

## De serverversie bekijken in de Tableau Server\-webinterface

- Terwijl u bent ingelogd bij Tableau Server, klikt u op het informatiepictogram (![Het pictogram Info.](/tableau/current/nl-nl/server/nl-nl/Img/icon_info.png)) en Over Tableau Server.
    
    ![Een vervolgkeuzemenu met de opties voor de Help-functie voor zoeken en server, Ondersteuning en Over Tableau Server.](/tableau/current/nl-nl/server/nl-nl/Img/help_menu.png)
    
    De versie van Tableau Server wordt vermeld in het dialoogvenster Over Tableau Server:
    
    ![Een dialoogvenster met informatie over de versie van Tableau Server en het copyright.](/tableau/current/nl-nl/server/nl-nl/Img/about_server_windows.png)

## De serverversie en TSM-versie bekijken via de TSM-opdrachtregel

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    `tsm version`

In de uitvoer worden de versies van Tableau Services Manager (TSM) en Tableau Server vermeld.

Bijvoorbeeld:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## Korte versie, lange versie en versiecode

Als u het versienummer wilt weten, wilt u meestal de 'korte' versie weten. Dit versienummer wordt weergegeven in het dialoogvenster Over Tableau Server en bestaat uit drie delen: groot, klein en onderhoud. Het korte versienummer heeft de volgende notatie: `nnnn.n.n`. Bijvoorbeeld: `2018.2.5`.

Een langere versie bevat de nummers van de grote en kleine versie, evenals andere informatie over de build en heeft de volgende notatie: `nnnnn.nn.nnnn.nnnn`, bijvoorbeeld: 20182.18.1214.0751. Wanneer u een verwijzing naar `<version_code>` ziet In deze documentatie wordt hiermee deze langere versie bedoeld. De meest voorkomende verwijzing naar deze `version_code` of de lange versie in de documentatie is wanneer we het hebben over installatielocaties of paden naar de scripts of bindirectory's.

Tableau Server is geïnstalleerd onder een map `\packages` op locaties waarvan de lange versie in de padnaam is opgenomen. Dit betekent dat wanneer u naar een locatie in de map `\packages` navigeert, u de lange versie moet gebruiken. Bijvoorbeeld de map `\scripts` : Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

Bijvoorbeeld: `C:\Program Files\Tableau\Tableau Server\packages\scripts.20182.18.1214.0751`

### Naar het lange versienummer zoeken

Deze langere versie wordt ook, tussen haakjes, weergegeven in het dialoogvenster Over Tableau Server:

![Een dialoogvenster met het versienummer van Tableau Server, 2018.2.5 (20182.18.1214.0751), en 64-bits Windows.](/tableau/current/nl-nl/server/nl-nl/Img/about_server_windows-long.png)