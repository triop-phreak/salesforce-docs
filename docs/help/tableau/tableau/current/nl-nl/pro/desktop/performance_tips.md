---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48ef0866110c880d16f66e244467acf722f39f99e8cc7873f1b082b5a3614ee7
title: Werkmapprestaties optimaliseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/performance_tips.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4af5d4fa41a441da15821c080059cad741d4c360182864c1ca8dac39d03041a7
description: Overview of tips for optimizing workbook performance in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmapprestaties optimaliseren

Wanneer we _prestaties_ noemen, dan bedoelen we de snelheid waarmee u in Tableau kunt werken. Het kan gaan om de snelheid van data-analyse, bijvoorbeeld wanneer u in Tableau Desktop werkt aan een grote bedrijfsdatabase waartoe u op afstand toegang hebt. Of het kan de snelheid zijn van het laden van weergaven of dashboards die u op uw desktop vanuit Tableau Server kunt openen.

Als u met kleine hoeveelheden data werkt, zijn veel van de aanbevelingen in deze sectie optioneel voor u. Uw werkmap presteert waarschijnlijk net zo snel als u verwacht. Maar als u met honderden miljoenen records werkt, is het ontwerpen van een efficiënte werkmap van cruciaal belang voor de snelheid waarmee u kunt werken. Wij raden u aan de onderwerpen en tips in deze sectie te bekijken voordat u begint met het maken van uw eerste weergave.

Prestatieverbeteringen doorvoeren betekent bijna altijd dat er compromissen gesloten moeten worden. Bijvoorbeeld: Offert u snelheid op om er zeker van te zijn dat u over de meest actuele data beschikt? Is het belangrijk om _alle_ data op te nemen voor analyse of is een snellere subset voldoende? Hoe groter en complexer de data, hoe langer het duurt om ze te interpreteren en weer te geven. Maar er zijn dingen die u kunt doen om het proces te versnellen. U kunt het verfijnen van de prestaties van uw werkmap zien als het werken aan een puzzel met meerdere stukjes. Kies uit de onderwerpen in deze sectie om de stukjes te vinden die uw specifieke puzzel oplossen.

De onderwerpen in deze sectie over prestaties bespreken het grote geheel en geven vervolgens meer details weer van specifieke functionaliteit. Het begint met databases, data en extracten en richt zich vervolgens op zaken die van invloed zijn op uw databron, uw werkmappen, uw berekeningen en visualisaties. In de volgende onderwerpen wordt besproken hoe u de werkmapprestaties kunt vastleggen en analyseren. Tot slot kijken we hoe u de uploadtijden naar Tableau Server kunt verkorten.

**Meer informatie**: voor aanvullende, meer diepgaande en gerelateerde informatie raadpleegt u:  
Whitepaper [Efficiënte werkmappen ontwerpen](https://www.tableau.com/nl-nl/learn/whitepapers/designing-efficient-workbooks) op tableau.com  
Gratis videopresentaties [Efficiënte werkmappen ontwerpen](https://youtu.be/Si_ieb51DSs) (1 uur) en [Best practices voor dashboardprestaties](https://youtu.be/D2dzCp9CBy0) (50 minuten)  
[Het stroomdiagram voor prestatieoptimalisatie van Tableau](https://interworks.com/blog/rrouse/2018/05/16/the-tableau-performance-optimization-flowchart/), [De Tableau-prestatiechecklist](https://interworks.com/blog/bfair/2015/02/23/tableau-performance-checklist/) en de [Blogreeks Checklist Tableau-prestaties](https://interworks.com/blog/series/the-tableau-performance-checklist) op de [InterWorks-blog](https://interworks.com/blog/).

## Algemene tips

Deze algemene lijst met overwegingen vormt een startpunt voor het leren optimaliseren van werkmappen. De lijst is afkomstig van de TL;DR-pagina in het whitepaper [Efficiënte werkmappen ontwerpen](https://www.tableau.com/nl-nl/learn/whitepapers/designing-efficient-workbooks).

- Hoe meer uw data zijn opgeschoond en hoe beter ze overeenkomen met de structuur van uw vragen, hoe sneller uw werkmappen worden uitgevoerd en hoe gelukkiger u zult zijn. Maak alleen verbinding met de data die u voor de analyse nodig hebt.
- Met extracten kunt u de meeste werkmappen snel en eenvoudig sneller laten werken. Als u geen realtimedata nodig hebt en niet met miljarden rijen data werkt, moet u deze eens proberen.
- De meeste langzame dashboards worden veroorzaakt door een slecht ontwerp, met name door te veel grafieken op één dashboard of door te veel data tegelijk te willen tonen. Houd het simpel. Geef uw gebruikers de mogelijkheid om stapsgewijs meer details te bekijken, in plaats van te proberen alles te tonen en dan te filteren (geleide analyse).
- Werk niet met data die u niet nodig hebt, zowel wat betreft de velden waarnaar u verwijst als de granulariteit van de records die u retourneert. Gebruik filters, verberg ongebruikte velden en aggregeer.
- Zorg ervoor dat u de filters efficiënt gebruikt wanneer u de data reduceert.
- Tekenreeksen en datums zijn langzaam, getallen en booleaanse waarden zijn snel.
- Er is geen wondermiddel tegen inefficiënte werkmappen. Kijk eerst eens naar de prestatieregistratie om te zien waar de tijd naartoe gaat. Langlopende query's? Veel query's? Langzame berekeningen? Complexe weergave? Gebruik dit inzicht om uw inspanningen in de juiste richting te richten.
- Door te upgraden naar de nieuwste versie kunt u de prestaties verbeteren zonder dat u iets anders nodig hebt.
- Als het langzaam gaat in de databron, zal het ook langzaam gaan in Tableau Desktop. Als het langzaam gaat in Tableau Desktop, zal het (bijna altijd) ook langzaam gaan in Tableau Server.
- Prestaties verbeteren is sterk individueel afgestemd op de context van uw omgeving, data, analyses en werkmap. Wat in de ene situatie werkt, werkt mogelijk niet in een andere. Test en herhaal om te zien wat in uw specifieke geval wel werkt.

## Andere artikelen in deze sectie