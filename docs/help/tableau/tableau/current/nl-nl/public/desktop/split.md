---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f14208443c3319bde178052a23fef498232e888e35abc94b9cb6797adbe0089b
title: Een veld opsplitsen in meerdere velden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/split.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/split.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4972e599e109fbc787ee79093443d621261551ca6bab31759043ac5db00a906d
description: Split a string field into multiple fields in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een veld opsplitsen in meerdere velden

Als uw data tekenreeksvelden bevatten met meerdere afzonderlijke stukjes informatie (bijv. de voor- en achternaam van een klant), kunt u de waarden mogelijk opsplitsen in afzonderlijke velden.

![Een veld dat is verdeeld in twee kolommen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/split.png)

In Tableau Desktop kunt u opties voor splitsen gebruiken om waarden te scheiden op basis van een scheidingsteken of een herhaald patroon van waarden die in elke rij aanwezig zijn. In het voorbeeld van Customer Name is het algemene scheidingsteken een spatie (‘ ’) tussen de voor- en achternaam.

## Optie Zoek de spliting

Tableau Desktop, maar niet webbewerking in browsers, bevat een menuoptie voor automatische of aangepaste splitsingen. Deze is gebaseerd op de tekenreeksfunctie SPLIT. Deze kan ook handmatig in een berekening worden gebruikt voor volledige controle over de splitsing.

Niet alle databronnen ondersteunen SPLIT. U kunt zien of uw data de [SPLIT-functie](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_string.htm#SPLIT) ondersteunen door de menuopties Splitsen en Aangepast splitsen aan te vinken:

- Controleer op de pagina Databron het menu voor Splitsen en Aangepast splitsen.
    
    ![Een contextmenu van een veld met de optie om te splitsen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/split_split_command.png)
- Controleer in het deelvenster Data op een werkblad het menu voor Transformeren > Splitsen en Aangepast splitsen.
    
    ![Het rechtermuisknopmenu voor een veld in het deelvenster Data met weergave van splitsing en aangepaste splitsing onder de optie Transformeren](/tableau/current/nl-nl/public/desktop/nl-nl/Img/split_data_pane.jpg)

### Splitsen op het web

Webauthoring ondersteunt het splitsen vanuit een menu niet. Om data te splitsen terwijl u in de browser werkt, kunt u handmatig een SPLIT-berekening maken. Zie [Alternatieven voor splitsen vanuit het menu](#Alternat).

## Gesplitste velden

Een tekenreeksveld kan automatisch worden gesplitst op basis van een gemeenschappelijk scheidingsteken dat Tableau in het veld detecteert. U kunt de splitsing ook handmatig definiëren

Afhankelijk van het verbindingstype kunnen bij een splitsing de waarden van een veld automatisch worden gesplitst in maximaal tien nieuwe velden.

### Een veld automatisch splitsen

**Klik op de pagina Databron** in het raster op de vervolgkeuzepijl naast de veldnaam en selecteer vervolgens Splitsen.

**Klik in het deelvenster Data** met de rechtermuisknop op het veld dat u wilt splitsen en selecteer vervolgens Transformeren > Splitsen.

De resultaten van de splitsing zijn standaard berekende velden die u net als elk ander berekend veld kunt bewerken of verwijderen. Het datatype van de nieuwe velden die door de splitsing worden gegenereerd, kan variëren, afhankelijk van de patrooncombinatie die Tableau detecteert.

### Een veld splitsen met aangepast splitsen

Gebruik de optie 'Aangepast splitsen' voor meer controle over de splitsing. U kunt het scheidingsteken opgeven en de waarden splitsen bij de eerste N keer dat het scheidingsteken voorkomt, de laatste N keer dat het scheidingsteken voorkomt of bij alle keren dat het scheidingsteken voorkomt.

**Klik op de pagina Databron** in het raster op de vervolgkeuzepijl naast de veldnaam. Selecteer Aangepast splitsen.

**Klik vanuit het deelvenster Data** met de rechtermuisknop op het veld dat u wilt splitsen en selecteer vervolgens Transformeren > Aangepast splitsen.

De nieuwe velden die door de aangepaste splitsing worden gegenereerd, resulteren altijd in het datatype tekenreeks.

**Opmerking:** in sommige gevallen wordt het dialoogvenster Aangepast splitsen weergegeven als het genereren van nieuwe velden door de automatische splitsing te lang duurt of als Tableau geen gemeenschappelijk scheidingsteken kan vinden.

Aangepast splitsen is handig wanneer het aantal scheidingstekens per waarde verschilt. In deze gevallen kan automatisch splitsen niet worden gebruikt.

Stel bijvoorbeeld dat het veld Employee Info de volgende waarden bevatt:

- jsmith| accounting | north
- dnguyen | humanresources
- lscott | recruiting| west
- karnold |recruiting |west

De aangepaste splitsing kan zodanigen geconfigureerd dat er wordt gesplitst op het pijpteken (‘|’) en dat alle kolommen worden afgesplitst. Voor de waarde zonder regio is het derde resultaatveld voor die rij null (nietig).

![Dialoogvenster Aangepast splitsen met een pijpteken als scheidingsteken en de optie om alle kolommen af te splitsen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/split_custom.jpg)

### Alternatieven voor splitsen vanuit het menu

**Handmatig splitsen met de SPLIT-functie**

De SPLIT-functie werkt op een vergelijkbare manier als een aangepaste splitsing. Maar er wordt slechts één resultaatveld per berekening geretourneerd. U definieert het scheidingsteken en geeft aan welke waarde moet worden geretourneerd door een tokennummer op te geven.

Om bijvoorbeeld Customer Name te splitsen in First en Last Name, maakt u twee berekende velden:

- First Name: `SPLIT([Customer Name], " ", 1)`
- Last Name: `SPLIT([Customer Name], " ", 2)`

Het voorbeeld met Employee Info (zoals ‘jsmith| accounting | north’) zou drie berekende velden gebruiken:

- Username: `SPLIT([Employee Info], |, 1)`
- Department: `SPLIT([Employee Info], |, 2)`
- Region: `SPLIT([Employee Info], |, 3)`

Zie de [SPLIT-functie](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_string.htm#SPLIT) voor meer informatie.

**Handmatig splitsen met de functies LEFT en RIGHT**

Als u een specifiek deel van een tekenreeks wilt extraheren in plaats van deze te splitsen op basis van een scheidingsteken, kunt u de functies LEFT en RIGHT gebruiken. Deze retourneren alleen een deel van de tekenreeks op basis van een opgegeven aantal tekens.

Als de waarde van een rij bijvoorbeeld IGW8892 is:

<table class="table--plain" style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Berekening</td><td style="font-weight: bold;">Resultaat</td></tr><tr><td><code>RIGHT([Value], 4)</code></td><td>8892</td></tr><tr><td><code>LEFT([Value], 4)</code></td><td>IGW8</td></tr><tr><td><code>LEFT(RIGHT([Value], 2) , 1)</code></td><td>9</td></tr></tbody></table>

Zie LEFT en RIGHT in [Tekenreeksfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_string.htm) voor meer informatie.

**Gebruik reguliere expressies voor velden die gemengde scheidingstekens bevatten**

Velden kunnen niet automatisch worden gesplitst als de scheidingstypen verschillend zijn. Stel bijvoorbeeld dat het veld de volgende waarden bevatt:

- smith.accounting
- dnguyen-humanresources
- lscott\_recruiting
- karnold\_recruiting

In dergelijke gevallen kunt u overwegen om reguliere expressies te gebruiken om de gewenste informatie te extraheren. Zie [Aanvullende functies (Regex, Hadoop Hive, Google BigQuery)](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_additional.htm) voor meer informatie.

## Werken met splitsingen en aangepaste splitsingen

Waar u op moet letten bij het werken met splitsingen en aangepaste splitsingen.

- Nieuwe velden kunnen niet worden gebruikt als sleutels om tabellen samen te voegen, maar kunnen wel worden gebruikt om databronnen te mengen.
- Nieuwe velden kunnen niet worden gebruikt een draaipuntdiagram.
- Opties voor Splitsen en Aangepast splitsen worden niet ondersteund voor sets, groepen, parameters en bins.
- Microsoft SQL Server staat maximaal vier gesplitste velden toe.
- Als u meer dan tien nieuwe velden wilt genereren, kunt u overwegen om meerdere keren te splitsen. U kunt splitsen nogmaals gebruiken voor een veld uit de eerste splitsing dat nog steeds meerdere stukjes informatie bevat.

## Problemen met splitsingen en aangepaste splitsingen oplossen

Bekende problemen die u kunt ondervinden bij het gebruik van splitsingen en aangepaste splitsingen:

- **Opties voor splitsen en aangepast splitsen ontbreken voor een ondersteund databrontype:** opties voor splitsen en aangepast splitsen zijn alleen beschikbaar voor velden met het datatype tekenreeks.
- **Null-waarden:** nadat u een splitsing of een aangepaste splitsing hebt gemaakt, kunnen nieuwe velden null-waarden of helemaal geen waarden bevatten. Null-waarden of lege cellen ontstaan wanneer er geen waarden zijn voor de verwachte nieuwe velden.
- **Data zijn verwijderd:** Tableau kan delen van de veldwaarden als scheidingsteken gebruiken. Als een deel van de waarde van een veld als scheidingsteken wordt gebruikt, worden die waarden niet meer in de nieuwe velden weergegeven.
    
    Bijvoorbeeld:

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Oorspronkelijke waarde</td><td style="font-weight: bold;">Waarden van gesplitste velden</td></tr><tr><td>Zip-98102</td><td>98102</td></tr><tr><td>Zip-98109</td><td>98109</td></tr><tr><td>Zip-98119</td><td>98199</td></tr><tr><td>Zip-98195</td><td>98195</td></tr></tbody></table>

Bij het splitsen wordt er geen apart veld voor 'Zip-' aangemaakt, omdat die hele tekenreeks als scheidingsteken wordt gebruikt.