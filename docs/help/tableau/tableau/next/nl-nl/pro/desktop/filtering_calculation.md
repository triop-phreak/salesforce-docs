---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ed59faea9e960fb5378a60e46274d161392894324e0322444b9957398eabcee
title: Segmentatiefilters maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4e721e1d552ef8b11c9704ec9714ce605534d5b55203df9ae19d491a8a06400
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Segmentatiefilters maken

Segmentatiefilters, ook wel segmentaties of berekeningsfilters genoemd, zijn dimensiefilters die zich voor multidimensionale databronnen anders gedragen dan voor relationele databronnen.

In Tableau worden multidimensionale databronnen alleen ondersteund in Windows.

Er is sprake van een segmentatiefilter wanneer:

- De dimensie die u in de container Filters plaatst, zich niet ook op een andere container in de weergave bevindt.
- Het filter is gedefinieerd om meerdere waarden op te nemen. Bijvoorbeeld:
    
    ![Dialoogvenster Berekeningsfilter met het tabblad Algemeen geselecteerd en de categorieën voor meubilair en kantoorbenodigdheden geselecteerd in de lijst met categorieën.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/caclfilter_1.png)

Voor relationele databronnen is er niets bijzonders aan een segmentatiefilter. Tableau berekent de waarden voor elke meetwaarde in de weergave opnieuw met behulp van de geconfigureerde aggregaties.

Maar omdat multidimensionale databronnen data bevatten die in de databron zijn geaggregeerd, kan er geen aggregatie worden gedefinieerd voor de "segmentatie" die het dimensiefilter door de waarden van individuele meetwaarden snijdt. Tableau voert daarom automatisch een sommatie uit. En omdat er meerdere waarden zijn gedefinieerd, is het resultaat de som van een groep sommen.

Bekijk bijvoorbeeld de weergave die hieronder wordt getoond en waarin de winst per regio en staat wordt getoond.

![Een staafdiagram dat de winst per staat en regio weergeeft.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/hve_calcfilter1.png)

Een segmentatiefilter dat de leden K3 en K4 van de dimensie Kwartaal bevat, wordt dan toegepast op de data.

![Een filtermenu voor een spreadsheet met de opties Algemeen, Voorwaarde, Top, Alles, 0, 1, K1, K2, K3 en K4.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/hve_calcfilter2.png)

In de resulterende weergave bedraagt de winst voor Oregon in de regio West 2.567. Dit getal werd berekend door de datawaarden voor K3 en K4 bij elkaar op te tellen.

![Een staafdiagram dat de winst per staat weergeeft, met de hoogste winst in West Oregon.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/hve_calcfilter3.png)

Het sommatiesymbool (Σ) dat u in de container Filters in de weergave hierboven ziet, geeft aan dat dit een segmentatiefilter is. Als de oorspronkelijke aggregatie voor een veld niet-optellend is (bijvoorbeeld Aantal uniek), kunnen de waarden die u ziet na het toepassen van een segmentatiefilter onverwacht zijn.