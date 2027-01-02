---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b052ba28aa990fa9ff0fcaf8f68213f8589988881bcdf63f93b28a2ca81deea
title: Hulpdimensies
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26448250a850f9281756f1deb8507634dc2f002240bf21f364e027251cb176ba
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hulpdimensies

**Opmerking**: het volgende is alleen van toepassing op bepaalde multidimensionale databronnen.

Oracle Essbase-databases hebben soms speciale dimensies die worden gebruikt om vergelijkende waarden, zoals werkelijk versus gebudgetteerd of huidig jaar versus voorgaande jaren, te modelleren. Deze dimensies zijn de hulpdimensies en worden vaak ingesteld als Scenario of Jaren. Hieronder worden bijvoorbeeld de leden van een dimensie Scenario weergegeven.

![Een horizontaal staafdiagram dat de werkelijke verkopen, het budget, de variantie en het variantiepercentage van het Gen2-scenario illustreert.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension1.png)

In de bovenstaande weergave ziet u de werkelijke verkopen, de gebudgetteerde verkopen, enzovoort. Maar wat als u de werkelijke verkopen met de gebudgetteerde verkopen wilt vergelijken in een puntengrafiek? In dat geval moet u instellen dat de dimensie Scenario moet worden gebruikt als hulpdimensie. Wanneer u een dimensie instelt als hulpdimensie, kunt u vervolgens opgeven welk lid van de hulpdimensie u voor elke meetwaarde in de weergave wilt gebruiken. Hieronder ziet u bijvoorbeeld een puntengrafiek die de werkelijke verkopen ten opzichte van de gebudgetteerde verkopen per regio weergeeft.

![Een horizontaal staafdiagram waarin de verkoop per regio wordt vergeleken.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension2.png)

U kunt zien dat de meetwaarde Verkoop twee keer wordt gebruikt in de weergave: één keer om de werkelijke verkopen weer te geven en één keer om de gebudgetteerde verkopen weer te geven.

**U gebruikt als volgt een dimensie als hulpdimensie:**

1. Klik met de rechtermuisknop op de dimensie in het deelvenster Data en selecteer **Instellen als hulpdimensie**.
    
    ![Er is een keuzemenu met de optie 'Instellen als hulpdimensie' geselecteerd.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension3.png)
    
    De dimensie in het deelvenster Data (in dit voorbeeld Scenario) kan niet meer als dimensieveld worden gebruikt in de weergave. Het gebied Meetwaarden van het deelvenster Data geeft aan dat er een hulpdimensie is (in dit voorbeeld geeft (op scenario) de hulpdimensie aan).
    
    ![Deelvenster Data met een scenariotabel en maatregelen per scenario.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension4.png)
2. Sleep een meetwaarde naar de weergave.
3. Open het veldmenu voor de meetwaarde in de weergave en selecteer het lid van de hulpdimensie waaraan u de meetwaarde wilt verankeren.
    
    ![Een menu met opties voor het veld 'Verkoop', waarbij de cursor boven de optie 'Budget' zweeft.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension5.png)

**U verwijdert als volgt een hulpdimensie:**

Open het vervolgkeuzemenu bovenaan het deelvenster Data en selecteer **Hulpdimensie wissen**.

![Een contextmenu voor dimensies met de optie om de hulpdimensie (scenario) te wissen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/utility_dimension6.png)

Wanneer u de hulpdimensie verwijdert, zijn meetwaarden die ernaar verwijzen in de weergave niet meer geldig.