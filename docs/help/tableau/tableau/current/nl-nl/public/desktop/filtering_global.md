---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adcc5222ae23b806c1c722e02aeb0308e2e9e5466b039a06693340290f7f7aa1
title: Filters toepassen op meerdere werkbladen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/filtering_global.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/filtering_global.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7216103e4bea714654eeb8af42f5bb387e42ff33306328795e2d4a749d5f0865
description: Apply filters to multiple worksheets that use the same or related data sources.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Filters toepassen op meerdere werkbladen

Wanneer u een filter toevoegt aan een werkblad, wordt dit filter standaard toegepast op het huidige werkblad. Soms wilt u het filter echter wellicht op andere werkbladen in de werkmap toepassen.

U kunt specifieke werkbladen selecteren waarop u het filter wilt toepassen, of het filter algemeen toepassen op alle werkbladen die dezelfde databron of gerelateerde databronnen gebruiken. U kunt bijvoorbeeld een filter hebben dat alleen een specifieke regio of een specifiek product bevat waarin u geïnteresseerd bent. In plaats van dit filter telkens toe te voegen wanneer u een nieuw werkblad maakt, kunt u het filter gewoon één keer maken en het vervolgens toepassen op meerdere werkbladen.

Zie [Het tabblad Algemene filters](https://www.ryansleeper.com/dashboard-element-4-the-global-filters-tab/) op de website van [Ryan Sleeper](https://www.ryansleeper.com/tableau-tips/) en [Dashboardontwerp: Interactiviteit toevoegen](https://interworks.com/blog/rcurtis/2017/05/22/tableau-deep-dive-dashboard-design-adding-interactivity/) op de [Interworks-blog](https://interworks.com/blog/).

## Filters toepassen op alle werkbladen die een gerelateerde primaire databron gebruiken

Met deze optie wordt het filter toegepast op alle werkbladen die gerelateerde databronnen als de primaire databron gebruiken.

**Opmerking:** Om een filter toe te passen op werkbladen die een gerelateerde primaire databron gebruiken voor webauthoring, moeten relaties tussen de databronnen worden ingesteld in Tableau Desktop en vervolgens op internet worden gepubliceerd.  
  
Zie [Data uit meerdere databronnen filteren](https://help.tableau.com/current/public/desktop/nl-nl/filter_across_datasources.htm) voor meer informatie.

Om filter toe te passen op alle werkbladen die een gerelateerde primaire databron gebruiken:

- Klik met de rechtermuisknop op het veld in de container Filters en selecteer Toepassen op werkbladen > Alle die gebruikmaken van gerelateerde databronnen.

Filters die deze optie gebruiken, zijn algemeen in de werkmap.

Filters die van toepassing zijn op alle gerelateerde gegevensbronnen, zijn gemarkeerd met een pictogram. Het filter wordt automatisch gemaakt op alle bestaande werkbladen en op alle nieuwe werkbladen die u maakt en die een gerelateerde databron gebruiken.

Alle wijzigingen die u in het filter aanbrengt, zijn van invloed op al deze werkbladen.

## Filters toepassen op alle werkbladen die de huidige primaire databron gebruiken

Met deze optie wordt het filter toegepast op alle werkbladen die de huidige primaire databron van het werkblad als de primaire databron gebruiken.

Om een filter toe te passen op alle werkbladen die de huidige primaire databron gebruiken:

- Klik met de rechtermuisknop op het veld in de container Filters en selecteer Toepassen op werkbladen > Alle die gebruikmaken van deze databron.

Filters die deze optie gebruiken, zijn algemeen in de werkmap.

Filters die op alle werkbladen van toepassing zijn, zijn gemarkeerd met een databronpictogram ![Het pictogram Databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/shared_filters2.png). Het filter wordt automatisch gemaakt op alle nieuwe werkbladen die u maakt nadat u een veld naar de weergave hebt gesleept.

Alle wijzigingen die u in het filter aanbrengt, zijn van invloed op al deze werkbladen.

**Opmerking:** Als u meerdere databronnen in één weergave combineert, wordt door de optie Alle die gebruikmaken van deze databron het filter toegevoegd aan alle bladen die dezelfde primaire databron gebruiken in het huidige blad. De bladen waarop het filter wordt toegepast, zijn niet gebaseerd op de databron van het filterveld.

## Filters toepassen op geselecteerde werkbladen

Met deze optie opent u een dialoogvenster waarin u een keuze kunt maken uit een lijst met werkbladen die dezelfde databron of gerelateerde databronnen gebruiken.

Om een filter toe te passen op geselecteerde werkbladen:

- Klik met de rechtermuisknop op het veld in de container Filters en selecteer Toepassen op werkbladen > Geselecteerde werkbladen.
- Selecteer in het dialoogvenster Filter toepassen op werkbladen de werkbladen waarop u het filter wilt toepassen. Als een van de bladen al een filter voor hetzelfde veld bevat, worden in het dialoogvenster details over het filter weergegeven.
    
    Als u het blad selecteert, overschrijft het huidige filter alle bestaande filterselecties.
    
    ![Proces om filters op werkbladen toe te passen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/shared_filters4.png)

Filters die van toepassing zijn op een selectie werkbladen, worden gemarkeerd met het werkbladpictogram ![Het pictogram Gedeeld filter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/shared_filters3.png). Wijzigingen die u in het filter aanbrengt, zijn van invloed op alle geselecteerde werkbladen.

## Filters alleen toepassen op het huidige werkblad

Deze optie is alleen van toepassing op het huidige werkblad. Deze optie is standaard geselecteerd wanneer u nieuwe filters maakt. Filters die lokaal zijn voor het huidige werkblad, worden zonder extra pictogrammen getoond.

Om een filter alleen op het huidige werkblad toe te passen:

- Klik met de rechtermuisknop op het veld in de container Filters en selecteer Toepassen op werkbladen > Alleen dit werkblad.

Als u een filter toepast op alle werkbladen of geselecteerde werkbladen en vervolgens de instelling wijzigt om het filter alleen op het huidige werkblad toe te passen, worden de filters niet uit alle andere werkbladen verwijderd. In plaats daarvan worden de filters losgekoppeld en worden ze allemaal lokaal gemaakt voor hun respectievelijke werkbladen. U kunt naar elk werkblad gaan en het filter verwijderen of de selecties wijzigen.

## Alle werkbladen op een dashboard filteren

Met deze optie wordt het filter toegepast op alle werkbladen in het dashboard die dezelfde databron of gerelateerde databronnen gebruiken als de primaire databron.

Om alle werkbladen op een dashboard te filteren:

- Klik in een dashboard op het vervolgkeuzemenu op een filterkaart en selecteer Toepassen op werkbladen > Geselecteerde werkbladen.
- Klik in het dialoogvenster Filter toepassen op werkbladen op Alles op dashboard en klik vervolgens op OK.

**Opmerking:** In eerdere versies van Tableau Desktop Public werd de optie Alle die gebruikmaken van deze databron "Algemeen maken" genoemd en de optie Alleen dit werkblad heette "Lokaal maken".