---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 783e70259b2237fb81b5318e39ca7ccc3e78597c9c728d4003e6b4b8f518c083
title: Datumeigenschappen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/date_properties.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/date_properties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 261908b69f9d00fb6ff085187a93a60f03166006af144a3e41896c8f753fe567
description: Set date properties for a data source, including calendar, week start, and fiscal year start.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datumeigenschappen voor een databron

U kunt datumeigenschappen voor een databron instellen. Daarvoor klikt u met de rechtermuisknop (control-klik op Mac) op een databron in het deelvenster Data en selecteert u Datumeigenschappen. De

## Datumeigenschappenopties

### Standaardkalender

Geeft aan welk kalendersysteem moet worden gebruikt, Standaard Gregoriaans of ISO-8601 Op week gebaseerd. Het instellen van de standaardkalender bepaalt hoe datums standaard in de weergave worden gebruikt. Zie [Datumfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_date.htm)

![Vensters met datumeigenschappen, met opties voor het configureren van datums, zoals het standaardkalendertype, de begindag van de week, de beginmaand van het fiscale jaar en de datumnotatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_properties.png)

### Begin van week

Geeft aan welke dag als de eerste dag van de week wordt beschouwd. U kunt het Begin van week op databronniveau overschrijven voor bepaalde datumfuncties door een `start_of_week`\-parameter op te nemen. Zie [Datumfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_date.htm).

De initiële waarde voor deze instelling wordt soms bepaald door uw databron. Als de databron de begindag van de week niet initialiseert, raadpleegt Tableau de landinstellingen van het systeem. De dag die als de eerste dag van de week wordt beschouwd, verschilt van regio tot regio. Zondag is bijvoorbeeld de eerste dag van de week in de VS, terwijl maandag de eerste dag is in de EU.

Deze instelling is niet beschikbaar voor multidimensionale databronnen, omdat deze informatie wordt gedefinieerd wanneer de kubusontwerper de datumtijd-dimensie maakt.

Nadat een databron is gemaakt, wordt de waarde Begin van week niet automatisch bijgewerkt om gesynchroniseerd te blijven met het hostbesturingssysteem (bijvoorbeeld als de gepubliceerde databron in een ander land wordt gebruikt). Kalenderbesturingselementen weerspiegelen de landinstelling van de werkmap en de instelling voor Begin van week van de databron.

**Opmerking**: Een uitzondering is een weekafkapping die het weeknummer weergeeft. Deze functie maakt gebruik van de instelling voor Begin van week van de databron om een consistente weeknummerwaarde in de kalender te garanderen.

### Start van boekjaar

Geeft aan welke maand als de eerste maand van het boekjaar wordt beschouwd. Deze instelling wordt op de hele databron toegepast.

#### Specifieke datumvelden

Om aan te geven of een bepaald veld de standaardkalender (1 januari - 31 december) of de fiscale kalender gebruikt: 

1. klik met de rechtermuisknop op het veld in het deelvenster Data;
2. selecteer Standaardeigenschappen > Start van boekjaar.

Voor elk datumveld in de weergave kunt u vervolgens opgeven of u de standaardkalender of de fiscale kalender wilt gebruiken. Zie [Datums belastingjaar](https://help.tableau.com/current/public/desktop/nl-nl/dates_fiscal.htm) voor meer informatie.

### Datumopmaak

Geeft de standaardopmaak aan voor datumvelden op locaties zoals de knopinfo of labels. Als u de standaarddatumopmaak wilt overschrijven, klikt u met de rechtermuisknop op het veld in het deelvenster Data en selecteert u Standaardeigenschappen > Datumopmaak en stelt u vervolgens een opmaak in.

## Sorteren op dag van de week

Als Tableau de namen van dagen van de week alfabetisch sorteert, controleer dan de landinstelling van uw werkmap. De lokale instelling vertelt Tableau hoe de dagen van de week in de juiste chronologische volgorde moeten worden gesorteerd. Zie [Taal en landinstelling](https://help.tableau.com/current/public/desktop/nl-nl/workbook_language.htm) voor informatie over het instellen van de landinstelling.

Als geen van de ondersteunde landinstellingen geschikt is, kunt u de dagen van de week handmatig sorteren. Zie [Data sorteren in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sorting_computed_howto.htm).

## Ondersteunde datumopmaak

Bij het werken met datums haalt Tableau automatisch de datumopmaak op uit de databron.

Zie de tabel met ondersteunde datumopmaaksymbolen in [Aangepaste datumopmaak](https://help.tableau.com/current/public/desktop/nl-nl/dates_custom_date_formats.htm) voor een lijst met ondersteunde datumopmaakopties.