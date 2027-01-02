---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e6864268b785762e1b7458b4172e5d9d6fa7d9a83f0af0c5d6bc401986042fa
title: Een Tableau-dataverhaal toevoegen aan een dashboard
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3f5d5de4858c7f90f08bb98f1c2def1619ab44e38d9ca355fa4b2811ed5f4b2
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Tableau-dataverhaal toevoegen aan een dashboard

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Nadat u klaar bent met [Een dashboard maken](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_create.htm), kunt u het Dataverhaal\-object toevoegen aan uw dashboard om inzichten over uw visualisatie weer te geven die in natuurlijke taal zijn geschreven. Momenteel worden Tableau-dataverhalen alleen in het Engels geschreven en zijn beschikbaar in het Engels in Tableau Cloud, Tableau Server (versie 2023.1 en later) en Tableau Desktop. Er geldt geen limiet voor de datagrootte bij het maken van Dataverhalen. Na 45 seconden treedt er echter een time-out op bij het genereren van verhalen als er veel data worden geanalyseerd. Wij raden u aan om Dataverhalen te gebruiken met visualisaties met 1000 of minder datapunten.

**Opmerking:** Tableau-dataverhalen wordt geopend in een pop-upvenster, dus zorg ervoor dat u pop-ups toestaat. Als u de modus Volledig scherm gebruikt, kan Dataverhalen in een nieuw tabblad worden geopend.

1. Sleep het Dataverhaal\-object in uw Tableau-dashboard. Als u dat nog niet hebt gedaan, voeg een blad toe aan uw dashboard om Tableau-dataverhalen te gebruiken.  
    ![Dataverhaal-object met open boekpictogram gevonden in het deelvenster voor bewerken van het dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_story_object.png)
2. Configureer in het dialoogvenster Dataverhaal uw verhaal door eerst het werkblad te kiezen om over te schrijven. Wanneer u klikt op **Volgende** stuurt Tableau alle bijbehorende werkmapdata naar de Tableau Cloud- of Tableau Server-instantie waarop u bent ingelogd.  
    ![Deelvenster Configureren met opties om te kiezen over welk blad u wilt schrijven](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_story_configure_view.png)
3. Kies de dimensies en meetwaarden die u in uw verhaal wilt opnemen.  
    ![Deelvenster Configureren met de optie om dimensies en meetwaarden te slepen en neer te zetten die u in uw verhaal wilt opnemen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_story_configure_field.png)
4. Kies het type verhaal dat uw data het beste beschrijft:  
    ![Deelvenster Configureren met opties om het type verhaal te kiezen dat het beste bij uw data past: Discreet, Continu, Percentage van geheel of Spreidingsdiagram](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_story_configure_story.png)  
    Discreet is het beste voor kwalitatieve waarden, zoals namen of datums, zoals in staaf- of kolomdiagrammen.  
    Continu is het beste voor kwantitatieve waarden in de loop van de tijd, zoals uitgezet in een lijndiagram.  
    Percentage van geheel is het beste voor de verhoudingen van een geheel, zoals een cirkeldiagram.  
    Spreidingsdiagram is het beste voor relaties tussen numerieke waarden.
5. Klik op Gereed.

Om uw Dataverhaal te filteren door op verschillende secties van uw visualisatie te klikken, opent u het menu van uw visualisatie en klikt u op Gebruiken als filter.

Nadat uw verhaal is gegenereerd, klikt u op Instellingen bovenaan uw Dataverhaal\-object voor een begeleide ervaring die u helpt uw verhaal te personaliseren en te contextualiseren. Zie [Instellingen voor een Tableau-dataverhaal configureren](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_configure_edit.htm) voor meer informatie.  

**Opmerking:** Als u een discrepantie ervaart in uw Tableau-dataverhaal (bijvoorbeeld als de getallen in uw verhaal anders zijn dan in uw visualisatie), kan dit worden veroorzaakt door de manier waarop uw visualisatie is ingesteld. Probeer een nieuwe visualisatie op een ander blad te maken en voeg vervolgens een nieuw Dataverhaal toe met de techniek [Een verborgen blad gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_more_data.htm#Use) om het onderliggende probleem bloot te leggen.