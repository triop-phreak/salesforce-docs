---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c45d35cf9ec1e21f8d887e61ad72606e34b3bfcdefb95914ceb769667358971
title: Parameters in een Tableau-dataverhaal vernieuwen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaac8f599f7caa92319493707b89bbb80a1f7a506c06ba9c522d21d41bde3504
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Parameters in een Tableau-dataverhaal vernieuwen

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Als u een parameter aan uw dashboard hebt toegevoegd en Dataverhalen gebruikt, zult u merken dat uw visualisatie wordt vernieuwd door op de parameter te klikken, maar niet het verhaal. Dit gebeurt omdat de parameter de onderliggende data niet vernieuwd zoals een filter dat doet.

Om uw Tableau-dataverhaal te vernieuwen met de parameterdata, voegt u een knop 'Vernieuwen' toe aan uw dashboard, waarmee uw verhaal wordt bijgewerkt zodat het aansluit bij uw parameter.

1. Maak een nieuw blad in uw werkmap.
2. Maak een Berekend veld in het nieuwe blad met de volgende informatie:

> > Naam: Vernieuwen
> > 
> > Inhoud: 'vernieuwen'

![Een berekend veld dat de naam 'Vernieuwen' en het woord 'vernieuwen' bevat](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_parameter_calcfield.png)

1. Klik op OK en sleep vervolgens het nieuwe berekende veld (Vernieuwen) naar uw nieuwe blad.
2. Klik met de rechtermuisknop op het veld en klik op Koptekst tonen om de koptekst te verbergen.

![Het geopende menu voor Vernieuwen met 'Koptekst tonen' geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_parameter_showheader.png)

1. Kies een vorm voor uw knop.

![Het geopende menu voor de Markering met Vierkant geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_parameter_shape.png)

1. Keer terug naar uw dashboard en sleep het blad met de knop Vernieuwen naast de parameters naar uw dashboard.
2. Wijs de knop aan met de muis, selecteer Meer opties en klik op Titel om de titel te verbergen.
3. Wijs de knop aan met de muis en klik op Gebruiken als filter.

![Het object wordt geselecteerd, er wordt op het filterpictogram geklikt en 'Gebruiken als filter' wordt geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_parameter_refreshfilter.png)

1. Pas uw parameter aan en klik vervolgens op de nieuwe knop Vernieuwen. Met de knop wordt uw verhaal bijgewerkt zodat het aansluit bij de parameter.