---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03b9925e3ff80d2158d225d8338a34a3d1b25ee05df135ec1bb5e77cb05e1c89
title: Ad-hocberekeningen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_adhoc.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_adhoc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62082023c88c0422ba1eaedccfd477f3383de4ab9e37ef77c4be97b5a1584c2d
description: Understand ad-hoc (in-line) calculations you create and update directly on a field in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ad-hocberekeningen

Ad-hocberekeningen zijn berekeningen die u kunt maken en bijwerken terwijl u met een veld op een container in de weergave werkt. Ad-hocberekeningen worden ook wel berekeningen met vrije invoer of inline berekeningen genoemd.

## Een ad-hocberekening maken

<table class="table--plain"><tbody><tr><td><p>Dubbelklik op een bestaand veld om te beginnen met bewerken.</p></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/calc_adhoc1.png" alt="De container Kolommen met Jaar (Besteldatum) en de container Rijen met Som (Winst)."></td></tr><tr><td>U kunt ook dubbelklikken op een lege container of op een leeg gedeelte van een container om een nieuwe berekening te maken.</td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/calc_adhoc2.png" alt="De container Kolommen met Jaar (Besteldatum) en een lege container Rijen."></td></tr><tr><td>Typ om de expressie bij te werken of sleep nieuwe velden naar de expressie vanuit het deelvenster <span class="uicontrol">Data</span> of een andere locatie in de weergave.</td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/calc_adhoc3.png" alt="De container Kolommen met Maand (Besteldatum) en de container Rijen met een berekening die gelijk is aan de som van de winst gedeeld door de som van de verkopen."></td></tr><tr><td><p>Druk op Enter of Tab of klik buiten de expressie om de expressie door te voeren, de berekening te sluiten en de weergave bij te werken.</p><p>Druk op Ctrl+Enter (of Command+Enter op een Mac) om de expressie door te voeren en de weergave bij te werken zonder de berekening te sluiten.</p></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/calc_adhoc4.png" alt="De container Kolommen met Jaar (Besteldatum) en de container Rijen met de aggregatie van de winstsom gedeeld door de omzet."></td></tr></tbody></table>

Ad-hocberekeningen worden ondersteund op de containers Rijen, Kolommen, Markeringen en Meetwaarden. Ze worden niet ondersteund op de container Filters of Pagina's.

Als u in Tableau Desktop werkt, worden fouten in ad-hocberekeningen rood onderstreept. Wijs de fout met de muis aan om een suggestie voor het oplossen van de fout te zien.

**Opmerking**: ad-hocberekeningen worden niet benoemd en opgeslagen in het deelvenster Data maar worden opgeslagen wanneer u de werkmap sluit. Als u een ad-hocberekening wilt opslaan voor gebruik in andere werkmapbladen, kopieert u deze naar het deelvenster Data. In Tableau Desktop (maar niet in de browser) wordt u gevraagd de berekening een naam te geven. Zodra u een ad-hocberekening een naam geeft, komt deze overeen met alle berekeningen die u met de berekeningseditor hebt gemaakt, en is deze beschikbaar in andere werkbladen in de werkmap. Zie [Aan de slag met berekeningen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_create.htm)

## Ad-hocberekeningen met meerdere regels

Terwijl u een ad-hocberekening typt, kunt u op Shift+Enter drukken om een nieuwe regel te beginnen. In een ad-hocberekening is echter alleen de huidige regel zichtbaar. Dit kan verwarrend zijn voor iemand die de berekening bekijkt of bewerkt zonder te weten dat deze meerdere regels bevat.

De eerste regel van een ad-hocberekening met meerdere regels kan een opmerking zijn die als titel voor de berekening dient. Dit is de enige regel die zichtbaar is op de container nadat de berekening is doorgevoerd:

//City and State

\[City\] + ', ' + \[State\]

## Ad-hocberekeningen en aggregatie

Als Tableau bepaalt dat de expressie die u invoert een meetwaarde is (ofwel een getal retourneert), wordt er automatisch een aggregatie aan de expressie toegevoegd wanneer u de expressie doorvoert. Als u bijvoorbeeld `DATEDIFF('day',[Ship Date],[Order Date])` in een ad-hocberekening typt en vervolgens op Enter drukt, ziet u het volgende:

SUM(DATEDIFF('day',\[Ship Date\],\[Order Date\]))

Als u een veld gebruikt dat al een geaggregeerd veld in een ad-hocberekening is (bijvoorbeeld SUM(\[Profit\])), is het resultaat een geaggregeerde berekening. Wanneer u bijvoorbeeld de ad-hocberekening `SUM([Profit])/SUM([Sales])` doorvoert, is het resultaat:

AGG(SUM(\[Profit\])/SUM(\[Sales\]))

Zie [Aggregaatfuncties in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_aggregate_create.htm) voor meer informatie over geaggregeerde berekeningen.

## Ad-hocberekeningen voor inzicht en experimenten

Normaal gesproken maakt u on-the-fly ad-hocberekeningen om dingen te doen zoals:

- Een vermoeden testen
- Een wat-als-scenario uitproberen
- Fouten opsporen in een complexe berekening

## Ad-hocberekeningen beheren

Gebruik de volgende toetsaanslagen om ad-hocberekeningen te beheren.

- Dubbelklik in een bestaand veld op de container Rijen, Kolommen, Markeringen of Meetwaarden om deze te openen als een ad-hocberekening.
- Dubbelklik ergens anders op een van deze containers om een nieuwe ad-hocberekening te maken.
- Druk op Esc om een ad-hocberekening te annuleren.
- Druk op Enter om een ad-hocberekening door te voeren, waardoor de weergave wordt bijgewerkt en de ad-hocberekening wordt gesloten. Druk op Ctrl Enter om de wijziging door te voeren en de weergave bij te werken zonder de ad-hocberekening te sluiten.
- Als u in Tableau Desktop werkt en er bevindt zich een veld rechts van de huidige ad-hocberekening op dezelfde container, wordt dat veld geopend als een ad-hocberekening wanneer u op Tab drukt. Als u op Tab drukt terwijl er rechts van de huidige ad-hocberekening op de container geen veld staat, wordt een nieuwe ad-hocberekening geopend. Shift+Tab heeft dezelfde functionaliteit, behalve dat u hiermee naar links gaat.
- Wanneer u dubbelklikt op een benoemd veld op een container om het te bewerken, wijzigt u niet het oorspronkelijke benoemde veld.

Bovendien zijn de volgende regels van toepassing op het gebruik van ad-hocberekeningen.

- Er kan slechts één ad-hocberekening tegelijk geopend zijn.
- Als een veld waaraan een geografische rol of een boekjaarinstelling is gekoppeld, wordt toegevoegd aan een ad-hocberekening, neemt de ad-hocberekening die rol of instelling over.
- Het contextmenu voor een ad-hocberekening ondersteunt dezelfde opties als voor andere velden van hetzelfde type in de weergave, inclusief de mogelijkheid om de aggregatie of indeling te wijzigen.
- Ad-hocberekeningen zijn niet beschikbaar wanneer u groepen, sets, hiërarchieën of parameters maakt.
- Ad-hocberekeningen zijn geldig voor het maken van trendlijnen, voorspellingen en referentielijnen, -banden en -distributies.