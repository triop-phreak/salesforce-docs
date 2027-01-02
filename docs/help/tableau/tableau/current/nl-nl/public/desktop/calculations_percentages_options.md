---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 398c1a9b8e772e1a29208f85f241e3247f14b509377e1da93033e9eef063c506
title: Percentages berekenen in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_percentages_options.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_percentages_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b6364334ed062a8dfeedcdde0076890a6fa9f8286e0a7e2e0f9181761ca1e6f
description: Calculate percentages in Tableau and choose among percentage options like Percent of Total.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Percentages berekenen in Tableau

Elke analyse in Tableau kan worden uitgedrukt in percentages. In plaats van bijvoorbeeld de verkopen voor elk product weer te geven, wilt u misschien de verkopen van elk product weergeven als een percentage van de totale verkopen voor alle producten.

## Over percentages

Er zijn twee factoren die bijdragen aan de percentageberekening:

### 1\. De data waarmee u alle percentageberekeningen vergelijkt

Percentages zijn een verhouding van getallen. De teller is de waarde van een bepaalde markering. De noemer hangt af van het soort percentage dat u wilt, en is het getal waarmee u alle berekeningen vergelijkt. De vergelijking kan gebaseerd zijn op de hele tabel, een rij, een deelvenster, enzovoort. Standaard gebruikt Tableau de hele tabel. Andere percentageberekeningen zijn beschikbaar via het menu-item Percentage van. Zie [Percentage-opties](#Options).

Onderstaande figuur is een voorbeeld van een teksttabel met percentages. De percentages worden berekend met de Verkoop\-meetwaarde geaggregeerd als een sommatie, en zijn gebaseerd op de gehele tabel.

![Een afbeelding van een teksttabel met percentages ingeschakeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent4.png)

### 2\. De aggregatie

Percentages worden berekend op basis van de aggregatie voor elke meetwaarde. Standaardaggregaties omvatten sommatie, gemiddelde en verschillende andere. Zie [Data-aggregatie in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_aggregation.htm) voor meer informatie.

Voorbeeld: als de aggregatie die is toegepast op de Verkoop\-meetwaarde een sommatie is, betekent de standaard percentageberekening (percentage van tabel) dat elk weergegeven getal de SUM(Verkoop) voor die markering is, gedeeld door de SUM(Verkoop) voor de gehele tabel.

Naast het gebruik van vooraf gedefinieerde aggregaties kunt u ook aangepaste aggregaties gebruiken bij het berekenen van percentages. U definieert uw eigen aggregaties door een berekend veld te maken. Zodra het nieuwe veld is gemaakt, kunt u percentages in dit veld gebruiken op dezelfde manier als in andere velden. Zie [Aggregaatfuncties in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_aggregate_create.htm) voor meer informatie.

Percentageberekeningen kunnen ook worden toegepast op gedesaggregeerde data. In dit geval worden alle waarden uitgedrukt als het percentage van een sommatie. U kunt geen andere aggregatie kiezen.

#### Voorbeeld

In de onderstaande weergave ziet u een genest staafdiagram dat is gemaakt met twee dimensies en een meetwaarde die als maximum is geaggregeerd. Bovendien zijn de data kleurgecodeerd door een dimensie en is de standaard percentageberekening toegepast. Merk op dat de aslabels zijn aangepast om de procentberekening weer te geven.

Uit de knopinfo blijkt dat de maximale verkoop voor meubels in het oosten in 2011, 17,70% bedraagt van het maximum voor de hele tabel. Wat is het maximum voor de tabel? Als u de weergave opnieuw maakt, ziet u dat het maximum werd bereikt in het zuiden, in de categorie Technologie, in het jaar 2011. De knopinfo voor dit staafsegment laat een maximale verkoop van 100% zien.

![Een afbeelding van een staafdiagram met ingeschakelde percentages. De knopinfo geeft ook percentage-informatie weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent3.png)

In de volgende weergave worden twee gedesaggregeerde meetwaarden weergegeven als een spreidingsdiagram. Opnieuw is de standaard percentageberekening toegepast, zoals blijkt uit de aangepaste aslabels.

Uit de knopinfo blijkt dat het geselecteerde datapunt -0,475 procent van de totale winst en 0,3552 procent van de totale verkoop vertegenwoordigt. Percentageberekeningen zijn gebaseerd op de gehele databron.

![Een afbeelding die een spreidingsdiagram met percentages weergeeft. De percentages worden zowel in de knopinfo als langs de assen weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent11.png)

## Percentages berekenen

Percentages berekenen in uw visualisatie:

- Selecteer Analyse \> Percentages vanen selecteer vervolgens een percentage-optie.

## Percentage-opties

Bij het berekenen van een percentage moet een totaal worden opgegeven waarop het percentage is gebaseerd. De standaard percentageberekening is gebaseerd op de gehele tabel. U kunt ook voor een andere optie kiezen.

De optie die u kiest, wordt uniform toegepast op alle meetwaarden die op een werkblad verschijnen. U kunt Percentage van kolom niet voor één meetwaarde kiezen en Percentage van rij voor een andere.

De percentage-opties in het menu Analyse komen overeen met de percentagetabelberekeningen. Wanneer u een percentage-optie selecteert, voegt u feitelijk een tabelberekening Percentage van totaal toe. Zie [Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm) voor meer informatie.

Als u niet zeker weet wat de huidige percentageberekening betekent, geef dan de eindtotalen weer. Dit biedt meer informatie over elke rij en kolom. Als u bijvoorbeeld Percentage van rij selecteert terwijl u de eindtotalen weergeeft, zult u zien dat het totaal voor elke rij exact 100% is. Zie [Totalen weergeven in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/calculations_totals_grandtotal_turnon.htm) voor meer informatie over eindtotalen.

De percentageberekeningsopties worden in de volgende secties beschreven. De eindtotalen worden telkens weergegeven.

### Percentage van tabel

Wanneer u Percentage van > Tabel selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor het gehele werkblad (tabel). Technologie in de regio Oost maakt bijvoorbeeld 3,79% uit van de totale verkoop in 2014. Uit de eindtotalen voor de rijen blijkt dat 2014 31,95% uitmaakt van de totale verkoop. Het optellen van de eindtotalen voor rijen of kolommen levert 100% van het totaal op.

![Een afbeelding van een teksttabel met de percentages van de tabel ingeschakeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent5.png)

### Percentage van kolom

Wanneer u Percentage van > Kolom selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor de kolom. De waarden in het rode vak vormen bij elkaar opgeteld 100%.

![Een afbeelding van een teksttabel met de percentages van kolommen ingeschakeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent6.png)

### Percentage van rij

Wanneer u Percentage van rij selecteert, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor de rij. De waarden in het rode vak vormen bij elkaar opgeteld 100%.

![Een afbeelding van een teksttabel met de percentages van rijen ingeschakeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent7.png)

### Percentage van deelvenster

Wanneer u Percentage van > Deelvenster selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor de deelvensters in de weergave. Deze optie is gelijk aan Percentage van tabel wanneer de tabel uit slechts één deelvenster bestaat.

In de volgende weergave vormt het rode vak één deelvenster; de waarden in het rode vak vormen bij elkaar opgeteld 100%.

![Een afbeelding van een teksttabel met de eindtotalen ingeschakeld en het deelvenster technologie gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent8.png)

### Percentage van rij in deelvenster

Wanneer u Percentage van > Rij in deelvenster selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor een rij binnen een deelvenster. Deze optie is gelijk aan Percentage van rij wanneer de tabel slechts één deelvenster breed is.

In de volgende weergave vormt het rode vak een rij binnen een deelvenster; de waarden in het rode vak vormen bij elkaar opgeteld 100%.

![Een afbeelding van een teksttabel met de rij Oost gemarkeerd in het deelvenster Technologie. Eindtotalen zijn ingeschakeld om de percentages van een enkele rij binnen een deelvenster weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent9.png)

**Opmerking**: Als u Namen van meetwaarden als de binnendimensie in de container Kolommen plaatst (oftewel de meest rechtse dimensie), retourneert Tableau 100% voor elke markering, omdat u de waarden voor meerdere namen van meetwaarden niet kunt optellen. U kunt de waarden voor SUM(Verkoop) en SUM(Winst) bijvoorbeeld niet optellen.

### Percentage van kolom in deelvenster

Wanneer u Percentage van > Kolom in deelvenster selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor een kolom binnen een deelvenster. Deze optie is gelijk aan Percentage van kolom wanneer de tabel slechts één deelvenster hoog is.

In de volgende weergave vormt het rode vak een kolom binnen een deelvenster; de waarden in het rode vak vormen bij elkaar opgeteld 100%.

![Een afbeelding van een teksttabel met de kolom 2001 gemarkeerd in het deelvenster Technologie. Eindtotalen zijn ingeschakeld om de percentages van een enkele kolom binnen een deelvenster weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent10.png)

Als u Namen van meetwaarden als de binnendimensie in de container Rijen plaatst (oftewel de meest rechtse dimensie in de container), retourneert Tableau 100% voor elke markering, omdat u de waarden voor meerdere namen van meetwaarden niet kunt optellen. U kunt de waarden voor SUM(Verkoop) en SUM(Winst) bijvoorbeeld niet optellen.

### Percentage van cel

Wanneer u Percentage van > Cel selecteert in het menu Analyse, wordt elke meetwaarde op het werkblad uitgedrukt als een percentage van het totaal voor elke individuele cel in de weergave. In de meeste weergaven wordt slechts één waarde per cel weergegeven, in welk geval alle cellen een percentage van 100% weergeven. Maar in sommige gevallen, bijvoorbeeld wanneer u data desaggregeert, kan een enkele cel meerdere waarden bevatten:

![Een tabel met de winsten per maand en kwartaal voor de Verenigde Staten, waarbij de winstpercentages voor januari 2013 zijn gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_percent12.png)

## Zie ook

[Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm)