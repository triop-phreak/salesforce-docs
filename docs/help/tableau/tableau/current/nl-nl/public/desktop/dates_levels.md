---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36d03728ba1c44399f675ef7ab280b0972665464bda47dd233be027d225c7206
title: Datumniveaus wijzigen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 995e747649c8752b9c9464d05650afc43edfd79216b2a907f7f1db08af821b1d
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datumniveaus wijzigen

Om het datumniveau van een veld te wijzigen, sleept u het naar Rijen of Kolommen (of een andere container), klikt u op het contextmenu en selecteert u vervolgens een niveau.

Elk niveau heeft een voorbeeld om het effect van de instelling te laten zien.

![Selecteer het dataniveau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_level_selection.gif)

**Meer info**: Zie [Datums in Tableau drijven me tot wanhoop!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) op de [VizPainter](https://vizpainter.com/)\-blog van Tableau Visionary Josh Milligan voor gerelateerde concepten over datums. Zie de gratis videopresentatie [Grootste analyse aller tijden: Datumberekeningen overwinnen](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minuten) voor een uitgebreide demonstratie van datumgedeelten en datumwaarden.

In Tableau Desktop worden multidimensionale databronnen (kubus) alleen ondersteund in Windows. Voor kubusdatums (multidimensionaal) worden de niveaus die beschikbaar zijn in het contextmenu bepaald door de niveaus die zijn gedefinieerd in de datumhiërarchie.

## Datumniveau-instellingen

De datumniveau-instellingen zijn geordend in secties voor datumgedeelten en datumwaarden.

Datumgedeelten geven u data die zijn geaggregeerd tot het niveau van een specifiek gedeelte van een datum. Bijvoorbeeld de maand mei voor een bepaald jaar of de achtste dag van een maand.

![Keuzemenu met de volgende datumopties gehighlight: jaar, kwartaal, maand, dag en meer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_level_date_part.png)

_Gedeelten van datum_

Datumwaarden geven u de werkelijke datum, afgekapt tot een specifiek niveau, zoals mei 2015 of 8 mei 2015.

![Keuzemenu met de volgende datumwaarden gehighlight: jaar, kwartaal, maand, weeknummer, dag en meer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_level_date_value.png)

Datumwaarden (ook wel afgekapte datums of datumtruncs genoemd)

Om het meest gedetailleerde detailniveau te krijgen, ook wel data op rijniveau of recordniveau genoemd, kunt u Exacte datum selecteren.

![Vervolgkeuzemenu met de exacte datumoptie gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_level_exact.png)

Exacte datum

Wanneer u een bepaald niveau selecteert, voert Tableau een berekening uit op het datumveld. Stel dat een bepaalde rij in uw databron de datum 23-1-2016 bevat. Het jaar is 2016, het kwartaal is 1 omdat januari in het eerste kwartaal valt, en het weeknummer is 4 omdat 23 januari in de vierde week valt.

Hoe het datumniveau wordt berekend, hangt af van hoe Datumeigenschappen zijn geconfigureerd voor de databron. Zie [Datumeigenschappen voor een databron](https://help.tableau.com/current/public/desktop/nl-nl/date_properties.htm) voor meer informatie.

**Opmerking:** Niet alle datumniveaus zijn altijd relevant. Als de datumopmaak bijvoorbeeld geen tijdinformatie bevat, zoals uren, minuten of seconden, worden er met deze opties geen data aan uw weergave toegevoegd.

## Meerdere datumniveaus in dezelfde visualisatie gebruiken

U kunt tegelijkertijd met data op verschillende detailniveaus werken. Hiervoor klikt u op het besturingselement ![Een plusteken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_plusminus.png) op een datumveld in de weergave. Dit wordt ook wel inzoomen op een datum genoemd. Als u bijvoorbeeld inzoomt op een discrete datum YEAR(Order Date), voegt Tableau een tweede veld toe aan de rechterkant van de oorspronkelijke datum, QUARTER(Order Date). U kunt doorgaan met inzoomen totdat u de beste beschikbare granulariteit voor het datumveld heeft bereikt.

U kunt datumvelden ook meerdere keren naar de container Rijen of Kolommen slepen om ze te nesten en op verschillende detailniveaus in te zoomen.

Deze weergave zoomt bijvoorbeeld in vanaf het jaarniveau om ook het kwartaalniveau weer te geven.

![Een lijndiagram met de winst en omzet per kwartaal van 2012 tot en met 2015.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_3.png)

Door een van de datumvelden te verwijderen en vervolgens Maand te selecteren vanuit het contextmenu van het resterende datumveld kunt u elke maand over alle jaren bekijken.

![Een lijndiagram dat de winst en omzet per maand weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_4.png)

Om een nog fijnere granulariteit weer te geven, selecteert u Maand in de onderste, continue sectie van het contextmenu van het veld.

![Een veldcontextmenu met opties om data te filteren op maand, kwartaal, jaar en meer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_4point5.png)

Tableau geeft vervolgens de datums weer over het hele bereik van beschikbare jaren, op een gedetailleerd niveau van maand tot maand.

![Een lijndiagram dat winst- en verkooptrends weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_5.png)