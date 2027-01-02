---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6369143769cd5ebf965f4778bbcb1fc520ab44cf5b2ea88f1aa37c3352c6090d
title: Afstanden tussen datapunten en locaties op een kaart meten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_measure_distance.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_measure_distance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f81f65efa8181f0261bf08b529d09311076a9b63df06d862c2a9092435f590b
description: Use the Radial tool to measure approximate distances between points on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Afstanden tussen datapunten en locaties op een kaart meten

Wanneer u data in een kaartweergave bekijkt, vraagt u zich mogelijk af hoe die data zich verhouden tot de omliggende geografie, locaties of oriëntatiepunten. Om dit soort vragen te beantwoorden, kunt u de tool Radial gebruiken om geschatte afstanden in uw kaartweergave te meten.

In het onderstaande overzicht ziet u het aantal aardbevingen met een sterkte van 6,0 en hoger dat wereldwijd heeft plaatsgevonden tussen januari 1994 en februari 2014.

![Puntenkaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_measure_distance1.png)

Op wereldschaal is dit een heel krachtig beeld. Maar u of uw publiek wil misschien inzoomen en bepaalde gebieden nader bekijken. U wilt bijvoorbeeld weten hoeveel aardbevingen er de afgelopen 10 jaar in Indonesië hebben plaatsgevonden, specifiek binnen een straal van 160 kilometer van de hoofdstad Jakarta.

U kunt hiervoor de tool Radial gebruiken om alle aardbevingen binnen een straal van ongeveer 160 kilometer van de hoofdstad te vinden.

Volg de onderstaande stappen om te leren hoe u afstand kunt meten met de tool Radial.

## Stap 1: inzoomen op een gebied of locatie

De eerste stap bij het meten van afstanden op kaarten met de tool Radial is inzoomen op een gebied of locatie in de kaartweergave. Zie [Zoomen en pannen in weergaven, en markeringen selecteren](https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_pan_zoom.htm) voor meer informatie over het in- en uitzoomen op de weergave.

U kunt de functie Kaart zoeken ook gebruiken om snel naar een locatie op uw kaart te gaan. Zie [Zoeken naar locaties op uw kaart](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsearch.htm) voor meer informatie over het zoeken op kaarten.

**Opmerking**: u moet meerdere keren inzoomen op de kaart voordat u de afstand kunt meten met de tool Radial. De gemeten afstand wordt niet weergegeven als u te ver buiten de kaart bent ingezoomd. Zie het gedeelte [Nauwkeurigheid van meetwaarden](#MeasurementAccuracy) voor meer informatie.

![Puntenkaart van de Verenigde Staten ingezoomd op Tokio na een zoekopdracht op een kaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_measure_distance2.png)

## Stap 2:selecteer de tool Radial

Nadat u hebt ingezoomd op een bepaald gebied of een bepaalde locatie in uw weergave, selecteert u het tool Radial op de weergavewerkbalk en klikt en sleept u over de weergave. De gemeten afstand wordt rechts van de cirkel weergegeven die wordt getoond wanneer u over de weergave sleept.

Zie [Markeringen selecteren](https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_pan_zoom.htm#Select) voor meer informatie over het gebruik van de tool Radial.

**Opmerking:** als u geen gemeten afstand ziet, moet u verder inzoomen op een locatie of gebied in de weergave.

![Een kaart van Tokio met een cirkel met een straal van 32 kilometer rond het centrum.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_measure_distance3.png)

**Opmerking:** als de weergavewerkbalk verborgen is, drukt u op **S** op uw toetsenbord om de tool Radial te gebruiken.

Terwijl u sleept, selecteert de tool Radial de markeringen die zich binnen de straal van de cirkel bevinden. In dit voorbeeld is de straal 100 mijl en het middelpunt Jakarta. Dit betekent dat volgens deze data alle geselecteerde aardbevingen (25) zich in de afgelopen tien jaar binnen een straal van ongeveer 160 kilometer van Jakarta hebben voorgedaan.

![Een kaart van Tokio, Japan, met drie bezienswaardigheden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_measure_distance4.png)

## Nauwkeurigheid van meetwaarden

Standaard kennen meetwaarden van de tool Radial een kleine foutmarge, omdat afstanden in de kaartprojectie overdreven worden en langer worden naarmate u zich verder van de evenaar verwijdert. Dit betekent dat u met de tool Radial alleen afstanden bij benadering kunt meten.

Met de tool Radial kunt u de afstand nauwkeuriger meten naarmate u dichter bij de evenaar bent en naarmate u verder op de weergave inzoomt.

**Opmerking:** de tool Radial is zodanig ontworpen dat er geen gemeten afstand wordt weergegeven als u te ver uitzoomt, omdat de meetwaarde dan onnauwkeurig kan zijn.

## De meeteenheden wijzigen

Standaard bepaalt de landinstelling van uw werkmap welke eenheden de tool Radial gebruikt om afstand te meten. Als de landinstelling van uw werkmap is ingesteld op een land dat het imperiale stelsel gebruikt, meet de tool Radial de afstand in voet en mijl. Als de landinstelling van uw werkmap is ingesteld op een land dat het metrieke stelsel gebruikt, meet de tool Radial de afstand in meters en kilometers.

U kunt de eenheden wijzigen die de tool Radial gebruikt om afstand te meten voor elke kaartweergave in uw werkmap.

Selecteer hiervoor Kaart \> Kaartopties. Klik vervolgens onder Eenheden op het vervolgkeuzemenu en kies uit de volgende opties:

- Als u afstanden in meters en kilometers wilt meten, selecteert u Metrisch.
- Als u afstanden in voet en mijl wilt meten, selecteert u U.S.
- Als u wilt dat de meeteenheden worden bepaald door de landinstellingen van uw werkmap, selecteert u Automatisch.

De eenheden die u kiest, worden samen met de werkmap opgeslagen en blijven behouden als u de kaartweergave publiceert naar Tableau Server, Tableau Cloud of Tableau Public.

## Zie ook:

[Een kaartschaal tonen](https://help.tableau.com/current/public/desktop/nl-nl/maps_customize_interaction.htm#scale)