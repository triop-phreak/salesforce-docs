---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3ab4d466d15d8394768cf2c0da0afbed4f2bb2008109c22df1b25cfccceeb4b
title: Het formaat van tabellen en cellen aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be57a9d48c2f2286c799d4a9e8c4456c288885c1011bdc8665e800c7d4af6fa1
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het formaat van tabellen en cellen aanpassen

U kunt het formaat wijzigen van de rijen, kolommen en cellen waaruit een tabel bestaat. De beste manier om het formaat van uw tabel aan te passen, hangt af van het weergavetype en de tabelcomponenten waarvan u het formaat wilt aanpassen.

## Opdrachten gebruiken om het formaat van rijen en kolommen aan te passen

1. Selecteer in een werkblad in Tableau Desktop de optie Opmaken \> Celgrootte.  
    Vouw in een werkblad in Tableau Cloud of Tableau Server het menu Passend maken uit en selecteer Celgrootte.  
    ![Menu met formaatopties voor het web.](https://help.tableau.com/current/public/desktop/nl-nl/Resources/Images/Formatting_web_fit_menu.png "Uitgevouwen menu Passend maken met optie voor celgrootte.")
2. Kies de opdracht Langer, Korter, Breder of Smaller. Zie [Snelkoppelingen voor het wijzigen van de grootte van rijen en kolommen (Tableau Desktop)](https://help.tableau.com/current/public/desktop/nl-nl/shortcut.htm#Shortcuts_rows_columns) om deze opdrachten snel toe te passen.

In de onderstaande weergave hebben we bijvoorbeeld de opdrachten Breder en Langer gebruikt om de weergave leesbaarder te maken.

![Een tabel met verkoopdata, gesegmenteerd per regio en kwartaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/cellsize1.png)

**Opmerking:** Voor een bepaald veld hebben alle leden dezelfde breedte en dezelfde hoogte. U kunt het formaat van afzonderlijke veldleden niet aanpassen.

## Het formaat van rijen en kolommen handmatig aanpassen

Om het formaat van de breedte of hoogte van kopteksten of assen van rijen en kolommen handmatig aan te passen:

1. Plaats uw cursor op de verticale of horizontale rand van een koptekst of as.
2. Wanneer u de cursor voor het aanpassen van het formaat ziet ![Pictogram voor horizontaal slepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_horizdrag.png), klikt u op de rand en sleept u deze naar links en rechts of omhoog en omlaag.

![Een afbeelding waarin wordt getoond hoe u het formaat van een kolom handmatig kunt aanpassen door de rand naar rechts of links te slepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_manual1.png)

**Opmerking**: Bij webbewerking wordt de cursor voor het wijzigen van de grootte niet weergegeven in tabellen met te veel data. U kunt dit probleem omzeilen en de kolomgrootte aanpassen door de data te filteren (bijvoorbeeld door met de rechtermuisknop te klikken en slechts één waarde te behouden), de kolomgrootte naar wens aan te passen en vervolgens het filter te verwijderen.

## Het formaat van een gehele tabel aanpassen

U kunt het formaat van de gehele tabel vergroten of verkleinen door Groter of Kleiner te selecteren in het menu Celgrootte. Om bijvoorbeeld de breedte van de kolommen en de hoogte van de rijen voor de hieronder getoonde weergave te vergroten, kunt u Celgrootte > Groter selecteren. Met deze optie vergroot u zowel de breedte als de hoogte van de deelvensters op een visueel aantrekkelijke manier. U kunt zien dat het formaat van de kopteksten van de rijen horizontaal toeneemt wanneer u het formaat van de tabel aanpast.

## Het formaat van cellen aanpassen

Elke tabel die u in Tableau kunt maken, heeft de cel als basiscomponent. Voor een teksttabel is de cel wat u zou verwachten. Het is het snijpunt van een rij en een kolom, waar de tekst wordt weergegeven.

Afhankelijk van de weergave die u maakt, is het echter niet altijd mogelijk of nuttig om de cel te identificeren, zoals in het geval van een spreidingsdiagram.

Het manipuleren van cellen om uw dataweergave te verbeteren, is handig wanneer dimensies de binnenste velden zijn in zowel de container Rijen als Kolommen. In dit geval zijn er twee snelkoppelingen die u kunt selecteren in het menu Opmaken > Celgrootte:

- Vierkante cel: Past de weergave aan zodat de cel een hoogte-breedteverhouding van 1:1 heeft. Dit resulteert in een vierkante cel, wat handig is voor dichtheidskaarten.
- Tekstcel: Past de weergave aan zodat de cel een hoogte-breedteverhouding van 3:1 heeft. Dit is handig voor teksttabellen.

U kunt bijvoorbeeld de onderstaande teksttabel zien waarop Vierkante cel en Tekstcel is toegepast. Tekstcel zorgt voor een hoogte-breedteverhouding van 3:1 voor de cel en resulteert in een compacte tabel die gemakkelijk te lezen is.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Vierkante cel</b></td><td><b>Tekstcel</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/cellsize4.png" alt="Een tabel met verkoopdata per segment en per jaar van de order."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/cellsize6.png" alt="Een tabel met verkoopdata over verschillende segmenten en jaren."></td></tr></tbody></table>

De hieronder getoonde dichtheidskaart wordt aangepast door Vierkante cel te selecteren in het menu Opmaken \> Celgrootte. Hierdoor wordt een hoogte-breedteverhouding van 1:1 voor de cel afgedwongen, wat resulteert in een compacte tabel die gemakkelijk te analyseren is. U kunt ook de schuifregelaar voor Grootte gebruiken op de kaart Markeringen om het formaat van elke markering aan te passen.

![Een heatmap die de verkopen per segment en kwartaal van 2012 tot en met 2015 weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/cellsize5.png)

Nadat u de celgrootte hebt gewijzigd, kunt u Ctrl+B en Ctrl+Shift+B gebruiken om de tabelgrootte te verkleinen of te vergroten, terwijl de hoogte-breedteverhouding van de cel behouden blijft. Op een Mac zijn de toetsaanslagen Command+B en Shift+Command+B.