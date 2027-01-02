---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ba961e8ac2a34af38c2fe0b0b894819dd9fd861f1b6f68815a86cfd636549b0
title: De werkruimte voor het maken van kaarten in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfa9ed79f1446e10c4b089bda84d233b210c6f7275343e732f4c9aa4afd50a20
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# De werkruimte voor het maken van kaarten in Tableau

De werkruimte voor het maken van kaarten in Tableau bestaat uit de volgende elementen.

  

![Werkruimte voor kaarten, gelabeld met 6 punten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace1.png)

## ![Pictogram voor nummer 1.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number1.png) Het deelvenster Data

In het deelvenster Data worden uw locatiedata georganiseerd in dimensies en meetwaarden. Normaal gesproken moeten uw locatievelden (bijvoorbeeld namen van landen, provincies en plaatsen) dimensies zijn en uw breedte- en lengtegraadvelden meetwaarden. Er zijn echter enkele scenario's waarbij de velden voor breedte- en lengtegraad dimensies kunnen zijn.

In het deelvenster Data betekent een wereldbolpictogram naast een locatieveld dat er een geografische rol aan dat veld is toegewezen. Zie [Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm) voor meer informatie.

![Deelvenster Data met bijschriften die verwijzen naar velden waarop geografische rollen zijn toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace2.png)

**A**: Wereldbolpictogram: geeft aan dat een veld een geografisch veld is en automatisch door Tableau kan worden toegewezen.

**B**: Locatievelden: deze categorische velden, vaak locatienamen, vindt u onder Dimensies. Ze worden vaak door Tableau herkend.

**C**: Velden voor breedte- en lengtegraad gegenereerd: wanneer uw databron geografische velden bevat, genereert Tableau vaak de velden voor breedte- en lengtegraad. U kunt deze gebruiken om uw kaart te maken, of u kunt uw eigen velden voor breedte- en lengtegraad toevoegen.

## ![Pictogram voor nummer 2.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number2.png) De kaart Markeringen

Met de kaart Markeringen bepaalt u het detailniveau en visuele details van uw kaartweergave. Op de kaart Markeringen kunt u locaties naar Detail slepen om meer details toe te voegen, velden naar Kleur, Grootte of Label slepen om visuele details toe te voegen of het kaarttype wijzigen van een puntenkaart in een polygoonkaart.

![De kaart Markeringen met bijschriften die verwijzen naar de gebieden op de kaart waar u het markeringstype kunt wijzigen, een label kunt toevoegen of details kunt toevoegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace3.png)

**A**: Voeg locatievelden toe aan Detail om een kaart te maken en de weergave gedetailleerder te maken.

**B**: Selecteer het markeringstype Automatisch voor een puntenkaart en het markeringstype Kaart voor een polygoonkaart (gevuld).

**C**: Voeg velden toe aan Kleur, Grootte en Label om de visuele details van de markeringen (datapunten) in de weergave te wijzigen.

## ![Pictogram voor nummer 3.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number3.png) De Weergavewerkbalk

De weergavewerkbalk bevat veel hulpmiddelen die u nodig kunt hebben om uw kaartdata te verkennen.

![De werkbalk van de werkruimte Kaarten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace4.png)

**A**: Gebruik het pictogram Kaart zoeken om naar locaties op uw kaart te zoeken.

**B**: Gebruik de plus- en minpictogrammen om in en uit te zoomen op de kaart.

**D**: Gebruik het pictogram Zoomgebied om in te zoomen op een specifiek gebied op de kaart.

**E**: Gebruik het pictogram Pannen om de kaart te bewegen.

**F**: Gebruik de selectietools om datapunten binnen een rechthoek, cirkel of getekend gebied te selecteren. U kunt afstanden ook meten met de tool voor cirkelselectie. Zie [Afstanden tussen datapunten en locaties op een kaart meten](https://help.tableau.com/current/public/desktop/nl-nl/maps_measure_distance.htm) voor meer informatie.

## ![Pictogram voor nummer 4.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number4.png) Het menu Kaart

Het menu Kaart bevat verschillende kaartspecifieke opties:

- Selecteer **Kaart** > **Achtergrondkaarten** om een dienst voor kaarten (zoals Mapbox of een WMS-server) toe te voegen of om te schakelen tussen de achtergrondkaarten die beschikbaar zijn in uw werkmap. Zie [Uw eigen achtergrondkaart importeren](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm#Import) voor meer informatie.
- Selecteer **Kaart** > **Achtergrondafbeeldingen** om een statische afbeelding in plaats van een achtergrondkaart aan uw weergave toe te voegen.
- Selecteer **Kaart** > **Geocodering** om locaties die Tableau niet herkent, in uw werkmap te importeren. Zie [Locaties die Tableau niet herkent geocoderen en deze op een kaart tekenen](https://help.tableau.com/current/public/desktop/nl-nl/custom_geocoding.htm) voor meer informatie.
- Selecteer **Kaart** > **Locaties bewerken** om uw locatiedata te bewerken zodat deze overeenkomen met de kaartdata van Tableau. Zie [Onbekende of dubbelzinnige locaties bewerken](https://help.tableau.com/current/public/desktop/nl-nl/maps_editlocation.htm) voor meer informatie.
- Selecteer **Kaart** > **Kaartlagen** om de stijl van uw achtergrondkaart aan te passen, kaartlagen toe te voegen of te verwijderen, of Amerikaanse datalagen toe te voegen. Zie [De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm) voor meer informatie.
- Selecteer **Kaart** > **Kaartopties** om de interactie te bepalen bij pannen en zoomen, het zoeken naar locaties of het gebruik van de weergavewerkbalk. Zie [De interactie met de kaart aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_customize_interaction.htm) voor meer informatie.

## ![Pictogram voor nummer 5.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number5.png) De containers Kolommen en Rijen

In de containers Kolommen en Rijen plaatst u de velden voor de breedte- en lengtegraad. Lengtegraad wordt in de container Kolommen geplaatst en Breedtegraad in de container Rijen, ongeacht of dit uw breedte- en lengtegraadvelden zijn of de gegenereerde velden die Tableau maakt.

![De containers Rijen en Kolommen op een Tableau-werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace5.png)

## ![Pictogram voor nummer 6.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_workspace_number6.png) De kaartvisualisatie

Dit is uw kaart. Wanneer u wijzigingen aanbrengt in uw kaart, wordt de visualisatie bijgewerkt. Deze visualisatie is dynamisch en interactief. Beweeg de cursor over de markeringen voor meer informatie over de locatie. U kunt de informatie die in de knopinfo wordt weergegeven, bewerken met de knop Knopinfo op de kaart Markeringen. Zie [Knopinfo toevoegen aan markeringen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties.htm#TooltipProp) en [Weergaven maken in Knopinfo (visualisatie in Knopinfo)](https://help.tableau.com/current/public/desktop/nl-nl/viz_in_tooltip.htm) voor meer informatie.

  

Naast de opties die beschikbaar zijn in de werkruimte voor het maken van kaarten, biedt Tableau nog veel meer opties voor het analyseren van uw data. U kunt [aangepaste gebieden maken](https://help.tableau.com/current/public/desktop/nl-nl/maps_custom_territories.htm), [data uit uw weergave filteren](https://help.tableau.com/current/public/desktop/nl-nl/filtering.htm), [parameters instellen](https://help.tableau.com/current/public/desktop/nl-nl/parameters_create.htm), [sets maken](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sets_create.htm) en nog veel meer.

## Zie ook

[Aan de slag met kaarten maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_maps.htm)