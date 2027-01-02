---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8ce1f012703065f2e74b9a7e5ba2b02eec21cd476505cd0cfcef474234ffb41
title: Tips voor het werken met uw data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d5c7df6b8ee4df2e34903bd8fcacef1f89260c02a6d3122fe0f209a43abf2ee
description: Tips for formatting data for analysis, like pivoting crosstabs and removing blank cells.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tips voor het werken met uw data

Data kunnen op verschillende manieren worden georganiseerd. Om te profiteren van Tableau Desktop raadt Tableau aan dat u verbinding maakt met data die zijn opgemaakt voor analyse. Concreet gaat het om data die:

- zo gedetailleerd mogelijk in plaats van geaggregeerd zijn (zoals dagelijkse weerdata in plaats van maandelijkse gemiddelden)
- georganiseerd zijn als databasetabel (in plaats van een op kolommen georiënteerde tabel zoals een kruistabel)
- ontdaan zijn van externe informatie (alles dat niet de data en de kopteksten ervan betreft)

Wanneer data zijn gestructureerd voor analyse, is het veel gemakkelijker om vragen te stellen en te beantwoorden. Tableau kan ruwe data aggregeren tot het gewenste niveau, in plaats van te beperken tot de aggregaties die al in de data aanwezig zijn. Indien nodig kunnen groepen en hiërarchieën worden gemaakt, en berekeningen kunnen tijdens de analysestroom worden uitgevoerd.

Tableau Desktop omvat basisopties voor opschonen en de Data-interpreter. Voor complexere opmaakproblemen kan Tableau Prep nodig zijn.

In de volgende secties over Tableau Desktop worden enkele veelvoorkomende indelingen of problemen behandeld die het analyseren van uw data lastig kunnen maken. Ook worden suggesties geboden voor het oplossen ervan.

## Data draaien in kruistabelindeling

Wanneer data in kruistabelindeling zijn opgemaakt, is de tabel op kolommen georiënteerd. In een op kolommen georiënteerde tabel worden de variabelen opgeslagen als kolomkoppen. Tableau Desktop is echter geoptimaliseerd voor op rijen georiënteerde data. In een op rijen georiënteerde tabel worden de variabelen opgeslagen in de rijwaarden.

Stel dat u bijvoorbeeld een op kolommen georiënteerde tabel hebt, waarin de scores voor wiskunde, natuurkunde en geschiedenis voor leerlingen worden weergegeven.

![Kruistabel met het leerlingnummer, het geslacht, de schoolregio en drie vakken (wiskunde, natuurkunde en geschiedenis) van drie leerlingen. De kolommen met vakken zijn gemarkeerd met een lichtoranje highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_crosstab.png)

Tableau Desktop is geoptimaliseerd om verbinding te maken met op rijen georiënteerde tabellen. Hierbij zijn waarden voor wiskunde, natuurkunde en geschiedenis geordend onder een kolom met de naam 'Vak'. De scores voor elke leerling zijn geordend onder een kolom met de naam 'Score'. U kunt de kolommen in de rijen draaien door uw Excel-data handmatig te bewerken. U kunt ook verbinding maken met uw Excel-data vanaf Desktop en vervolgens de optie voor draaien gebruiken. Zie [Data draaien van kolommen naar rijen](https://help.tableau.com/current/public/desktop/nl-nl/pivot.htm) voor meer informatie over draaien.

![Voorbeeld van een draaitabel met kruistabelindeling waarin het leerlingnummer, het geslacht, de schoolregio, het vak en het cijfer worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_crosstab_pivot.png)

## Vooraf geaggregeerde data verwijderen

Data kunnen vaak vooraf worden geaggregeerd. Dat wil zeggen dat data sommen, gemiddelden, medianen, enz., kan bevatten. Een veelvoorkomend voorbeeld van vooraf geaggregeerde data is de vorm van sub- en eindtotalen. Data over sub- en eindtotalen worden berekend op basis van de ruwe data, maar maken geen deel uit van de ruwe data zelf.

Stel dat u een tabel hebt die een rij met subtotalen bevat.

![Kruistabel met het leerlingnummer, het geslacht, de schoolregio en drie vakken (wiskunde, natuurkunde en geschiedenis) van vijf leerlingen. Onderaan de tabel staat een rij met subtotalen gemarkeerd met een lichtoranje highlight. Hierin staat de som van de cijfers van de leerlingen voor elk vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_preagg.png)

In dit geval moeten vooraf geaggregeerde data worden verwijderd. Als u sub- en eindtotalen in uw analyse wilt gebruiken, verwijdert u dit soort informatie handmatig uit uw tabel. Maak vervolgens verbinding met uw Excel-data vanaf Desktop en bereken subtotalen en totalen met behulp van de optie voor totalen. Zie [Totalen weergeven in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/calculations_totals_grandtotal_turnon.htm) voor meer informatie. U kunt ook verbinding maken met uw Excel-data vanuit Desktop door Data-interpreter in te schakelen en vervolgens de optie Totalen te gebruiken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/public/desktop/nl-nl/data_interpreter.htm) voor meer informatie.

![Kruistabel met het leerlingnummer, het geslacht, de schoolregio en drie vakken (wiskunde, natuurkunde en geschiedenis) van vijf leerlingen. Onderaan de tabel staat een rij met subtotalen gemarkeerd met een lichtoranje highlight. Deze verwijzen naar de som van de cijfers van de leerlingen voor elk vak. Ook is de rij met een rood kruis gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_preagg_remove.png)

## Inleidende tekst verwijderen of uitsluiten

Excel-data die als rapport wordt aangeleverd, kunnen titels of blokken met inleidende tekst bevatten. Omdat Desktop kolomkoppen of rijwaarden in de eerste rij van een tabel verwacht, kan deze informatie problemen veroorzaken tijdens uw analyse.

Stel dat u een tabel hebt die de titel en datum van een rapport bevat.

![Voorbeeld van een kruistabel met details met een lichtoranje highlight in de bovenhoek en de tekst 'Excel-rapport, januari 2017'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_introstuff.png)

In dit geval moeten de titel- en datuminformatie worden verwijderd. Als u een titel en datum voor een rapport wilt gebruiken, voert u een van de volgende handelingen uit:

- Verwijder deze informatie handmatig uit uw Excel-data. Maak vervolgens verbinding met uw Excel-data vanuit Desktop en voeg een rapporttitel toe met behulp van de optie voor titels. Zie [Afzonderlijke onderdelen van de weergave opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_titlecaption.htm) voor meer informatie.
- Verbind uw Excel-data vanuit Desktop, schakel Data-interpreter in en gebruik vervolgens de optie Totalen. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/public/desktop/nl-nl/data_interpreter.htm) voor meer informatie.
- Als u deze informatie niet uit uw Excel-data kunt verwijderen, maakt u een benoemd bereik en maakt u verbinding met het benoemde bereik vanuit Desktop. Zie [Excel](https://help.tableau.com/current/public/desktop/nl-nl/examples_excel.htm) voor meer informatie.

![Voorbeeld van een kruistabel waarin overbodige details in de bovenhoek rood zijn doorgestreept. De details bevatten de tekst: "Excel-rapport, januari 2017".](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_introstuff_remove.png)

## Hiërarchische kopteksten afvlakken tot één rij

Over het algemeen verwacht Tableau Desktop dat alleen de eerste rij in uw Excel-data kolomkoppen bevat. Data die meerdere lagen met kolomkoppen bevat, kan problemen veroorzaken tijdens uw analyse.

Stel dat u een tabel hebt die één hoofdkop en meerdere subkoppen bevat.

![Kruistabel met het leerlingnummer, het geslacht, de schoolregio en drie vakken (wiskunde, natuurkunde en geschiedenis) van vier leerlingen. Bovenaan de tabel ziet u de koptekst 'Californië', gemarkeerd met een lichtoranje highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_hierheaders.png)

In dit geval moet de hiërarchie van kopteksten worden afgevlakt of verwijderd. Hiervoor kunt u handmatig een nieuwe kolom maken voor elke koptekst in de hiërarchie, rechtstreeks in uw Excel-data. U kunt ook verbinding maken met uw Excel-data vanuit Tableau Desktop en vervolgens Data-interpreter inschakelen. Controleer of uw kopteksten correct zijn afgevlakt. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/public/desktop/nl-nl/data_interpreter.htm) voor meer informatie over Data-interpreter.

![Kruistabel met leerlingnummers, staat, geslacht, school en proefwerkcijfers. De kolom Staat heeft een lichtgroene highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_hierheaders_flat.png)

### Ervoor zorgen dat er geen lege cellen zijn

Als u nieuwe kolommen voor uw hiërarchische kopteksten maakt, zorg er dan voor dat elke cel in de nieuwe kolommen waarden bevat.

![Voorbeeld van een draaitabel met kruistabelindeling waarin het leerlingnummer, het geslacht, de schoolregio, het vak en het cijfer worden weergegeven. De kolom Staat heeft een lichtoranje highlight en er staat alleen maar tekst in acht van de in totaal tien rijen in de kolom.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_blankcells.png)

Hoewel u dezelfde waarde voor elke rij kunt herhalen, is het belangrijk dat elke rij de data bevat die deze koppelen aan de data die is opgeslagen in de hiërarchische koptekst. U dient lege cellen handmatig uit uw Excel-data te verwijderen.

![Voorbeeld van een draaitabel met kruistabelindeling waarin het leerlingnummer, het geslacht, de schoolregio, het vak en het cijfer worden weergegeven. De kolom Staat heeft een lichtgroene highlight en is ingevuld in elk van de tien rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_blankcells_none.png)

## Lege rijen verwijderen

Zorg dat er geen lege rijen in uw data voorkomen. Om lege rijen te corrigeren, moet u de lege rijen uit uw Excel-data verwijderen.

![Voorbeeld van een draaitabel met kruistabelindeling waarin het leerlingnummer, het geslacht, de schoolregio, het vak en het cijfer worden weergegeven. Er zijn twee lege rijen, gemarkeerd met een lichtoranje highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_blankrows.png)

## Ontbrekende kopteksten toevoegen

Zorg dat er geen kolomkoppen ontbreken. Om ontbrekende kopteksten te corrigeren, moet u de ontbrekende kopteksten handmatig rechtstreeks aan uw Excel-data toevoegen.

![Voorbeeld van een draaitabel met kruistabelindeling waarin het leerlingnummer, het geslacht, de schoolregio, het vak en het cijfer worden weergegeven. Er zijn twee lege kolomkoppen, gemarkeerd met een lichtoranje highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/excel_tips_blankheaders.png)