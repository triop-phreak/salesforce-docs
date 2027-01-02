---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96934d05de369f799ccb72286aefe82153991a6fcf49c93a35f23fd25b476e93
title: Gebruik van Data opvragen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc8a9308de463b6123d2ff53041ff6f6d56cae0c3125341804e199986b0e81da
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruik van Data opvragen

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

De weergave Gebruik van Data opvragen is een vooraf gebouwd dashboard waarmee site- of serverbeheerders de gebruikspatronen en waarde van Data opvragen voor een site kunnen zien en begrijpen. Beheerders kunnen de groei van de betrokkenheid bij Data opvragen zien en de resultaten van interne trainingen of roll-outs volgen. Het dashboard belicht de belangrijkste gebruikers, databronnen en databroneigenaren van Data opvragen, samen met enkele belangrijke waardestatistieken.

![Een dashboard met het gebruik en de acceptatie van Data opvragen, waarbij het aantal gebruikers, query's en databronnen in de loop van de tijd wordt bijgehouden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_ask_data_usage.png)

Raadpleeg [Data opvragen in- of uitschakelen voor een site](https://help.tableau.com/current/server-linux/nl-nl/ask_data_enable.htm) om Data opvragen in te schakelen.

## Het dashboard verkennen

De weergave Gebruik van Data opvragen biedt informatie over Data opvragen voor de hele site. U kunt de volgende statistieken gebruiken om inzicht te krijgen in de gebruikersbetrokkenheid en de adoptie van selfserviceanalyses in uw organisatie te stimuleren.

![De functie Data opvragen is gebruikt door 22 gebruikers, 177 query's en 930 databronnen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_ask_data_usage_top.png)

Bovenaan het dashboard bieden drie belangrijke statistieken een overzicht van het gebruik van Data opvragen op de site.

- Aantal gebruikers op Data opvragen - Dit toont het totale aantal gebruikers van Data opvragen op de site.
- Aantal query's op Data opvragen - Dit toont het totale aantal query's van Data opvragen die op de site zijn uitgegeven.
- Aantal databronnen die zijn gebruikt met Data opvragen - Dit toont het totale aantal databronnen dat wordt gebruikt met Data opvragen.

![Twee lijndiagrammen geven de groei van verschillende gebruikers en eigenaren van databronnen in de loop van de tijd weer.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_ask_data_usage_middle.png)

Twee lijndiagrammen in het midden van het dashboard laten zien hoe Data opvragen in de loop van de tijd wordt gebruikt.

- Unieke gebruikers in de loop van de tijd - Dit toont het unieke aantal gebruikers van Data opvragen in de loop van de tijd.
- Unieke databroneigenaren in de loop van de tijd - Dit toont het unieke aantal databroneigenaren in de loop van de tijd.

![Drie staafdiagrammen tonen de belangrijkste gebruikers, databronnen en databroneigenaren van Data opvragen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_ask_data_usage_bottom.png)

Onderaan het dashboard tonen drie staafdiagrammen de belangrijkste gebruikers, databronnen en databroneigenaren van Data opvragen.

- Belangrijkste gebruikers van Data opvragen - Hier vindt u de belangrijkste gebruikers van Data opvragen en het totale aantal query's dat door elke gebruiker is uitgegeven.
- Belangrijkste databronnen van Data opvragen - Hier worden de belangrijkste databronnen van Data opvragen vermeld en het totale aantal query's dat voor elke databron is uitgegeven.
- Belangrijkste databroneigenaren van Data opvragen - Hier worden de belangrijkste databroneigenaren van Data opvragen vermeld en het totale aantal databronnen dat eigendom is van elke gebruiker.