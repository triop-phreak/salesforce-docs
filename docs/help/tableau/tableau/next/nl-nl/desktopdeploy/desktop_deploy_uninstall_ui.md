---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12fe55b5998b0247fb7375b7bb67dff330233da7d59dfb186178dd40ccf9c8b8
title: Het verwijderprogramma voor de gebruikersinterface gebruiken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/v0.0/desktopdeploy/nl-nl/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02a5d21c40a7da052148a5e1f955f8d4290c10657398491df9a13328a755e774
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het verwijderprogramma voor de gebruikersinterface gebruiken

Er kunnen meerdere Tableau Desktop\- en Tableau Prep Builder-installaties op uw computer staan. Als u oudere versies wilt verwijderen of een nieuwe installatie met standaardinstellingen wilt uitvoeren, kunt u de producten volledig verwijderen, inclusief voorkeuren, opgeslagen applicatiestatus en voorbeeldbestanden.

**Windows**

1. Ga naar Controlepaneel > Programma's \> Programma's en functies.
2. Klik in de lijst met programma's met de rechtermuisknop op het Tableau-product en selecteer Verwijderen/Wijzigen.
3. Selecteer in het menu Instellingen wijzigen Verwijderen.
4. Navigeer naar C:/Program Files/Tableau.
5. Verwijder de map Tableau <versie\> voor de versie van het Tableau-product dat u hebt verwijderd.

**Mac**

1. Verwijder de Tableau-toepassing uit de map Toepassingen.
2. Verwijder Mijn Tableau-opslagplaats uit de map Documenten. Zorg ervoor dat u door de gebruiker gemaakte bestanden bewaart. Als alternatief voor het verwijderen van Mijn Tableau-opslagplaats, kunt u ook de naam van de map wijzigen. Bijvoorbeeld: _Back-up van mijn Tableau-opslagplaats_.
3. Verwijder uit de map Bibliotheek onder Voorkeuren alle bestanden waarvan de naam met com.tableau begint.
4. Verwijder in de map Bibliotheek onder de status Opgeslagen toepassing alle mappen waarvan de naam met com.tableau begint.

Sommige mappen op de Mac zijn verborgen.

- Druk op Command+Shift+Punt om verborgen mappen weer te geven.
- Zo navigeert u naar verborgen mappen:
    1. Selecteer in Finder Naar > Naar map... (Command+Shift+G).
    2. Typ in het dialoogvenster de mapnaam, bijvoorbeeld ~/Library/Preferences.

> De ~ is een snelkoppeling voor de home-map van de huidige gebruiker, te vinden op /Users/<_username_\>. Als Tableau Desktop of Tableau Prep door meerdere gebruikers op de betreffende computer wordt gebruikt, herhaal dan stap 2 tot en met 4 voor elke gebruiker.