---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99a10fb0e39d1574c77426baa43ba87195ae300371ea9fcaf73e555a395d5134
title: Het verschil tussen datacombinatie en aangepaste geocodering
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19c08e30e4edf79387e3e891f6bfc886739bed7ea0de5496b6038f5f0e8e9fcd
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het verschil tussen datacombinatie en aangepaste geocodering

Als uw data geografische locaties bevatten die niet automatisch worden gegeocodeerd in Tableau, zijn er twee manieren om deze op een kaartweergave te plotten: datacombinatie en aangepaste geocodering. Met zowel datacombinatie als aangepaste geocodering kunt u uw eigen locaties op een kaart plotten. Datacombinatie is eenvoudiger in te stellen en u kunt met data uit elke databron werken. Met aangepaste geocodering kunt u bestaande rollen uitbreiden en hiërarchieën maken. Aangepaste geocodering kan eenvoudiger te gebruiken zijn zodra dit is ingesteld en geïmporteerd.

In dit onderwerp wordt het verschil uitgelegd tussen het combineren van geografische informatie met een andere databron en het importeren van aangepaste geocoderingsdata in Tableau.

Hieronder volgt een snelle vergelijking van datacombinatie en aangepaste geocodering.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Mogelijkheid</b></td><td class="BodyE-Column1-Body1"><b>Datacombinatie</b></td><td class="BodyD-Column1-Body1"><b>Aangepaste geocodering</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Uw eigen locaties plotten op een kaartweergave</td><td class="BodyE-Column1-Body2">ja</td><td class="BodyD-Column1-Body2">ja</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Elk type data gebruiken</td><td class="BodyE-Column1-Body1">ja</td><td class="BodyD-Column1-Body1">Nee, alleen tekstbestanden</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Nieuwe geografische rollen toevoegen</td><td class="BodyE-Column1-Body2">Nee</td><td class="BodyD-Column1-Body2">ja</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Toevoegen aan een bestaande geografische rol</td><td class="BodyE-Column1-Body1">Nee</td><td class="BodyD-Column1-Body1">ja</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Nieuwe geografische hiërarchieën maken</td><td class="BodyE-Column1-Body2">Nee</td><td class="BodyD-Column1-Body2">ja</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Kan worden hergebruikt voor andere werkmappen</td><td class="BodyB-Column1-Body1">Nee</td><td class="BodyA-Column1-Body1">ja</td></tr></tbody></table>

## Datacombinatie

Datacombinatie is de eenvoudigste manier om uw data te plotten op een kaartweergave. Datacombinatie werkt geweldig als u één niveau van geografische informatie toevoegt met een breedtegraad en lengtegraad. U kunt elke databron gebruiken, in tegenstelling tot aangepaste geocodering, waarbij u alleen tekstbestanden kunt gebruiken. U kunt de geografische databron delen met andere werkmappen op Tableau Server. U kunt de prestaties van uw kaart ook versnellen door een extract te maken dat alleen uw geocoderingsdata bevat.

Hieronder volgt een algemene procedure voor het combineren van geografische data. Zie [Geografische data combineren](https://help.tableau.com/current/public/desktop/nl-nl/maps_customgeocode_ex_datablend.htm) voor een meer gedetailleerd voorbeeld.

### Om geografische data te combineren

1. Maak een databron die uw geografische data definieert.
2. Maak in Tableau Desktop verbinding met de oorspronkelijke data die u in kaart wilt brengen en maak vervolgens verbinding met de databron die uw geografische data definieert.
3. Combineer de twee databronnen. Zie [Uw data combineren](https://help.tableau.com/current/public/desktop/nl-nl/multiple_connections.htm) voor meer informatie.
4. Plot de data op een kaartweergave.

## Aangepaste geocodering

Aangepaste geocodering is een flexibelere manier om uw data op een kaart te plotten. Aangepaste geocodering is beschikbaar voor alle werkmappen op een computer zodra de aangepaste geocoderingsdata zijn geïmporteerd. De aangepaste geocoderingsdata worden gekopieerd naar een werkmappakket (.twbx) of een gepubliceerde werkmap die een aangepaste geografische rol gebruikt. Hierdoor worden de werkmappen ongeveer 40 MB groter.

Als u een upgrade uitvoert van Tableau Desktop, moet u mogelijk uw aangepaste geocodering vernieuwen om te kunnen profiteren van eventuele verbeteringen die aan de geocoderingsdata in Tableau zijn aangebracht.

Bij aangepaste geocodering kunt u extra kolommen gebruiken om grotere geografische locaties te definiëren. Als u bijvoorbeeld een set Amerikaanse censusgebieden maakt, moet u mogelijk definiëren in welke bestuurlijk gebied van de VS deze vallen. U kunt extra kolommen opnemen om grotere geografische locaties in het importbestand te definiëren.

U kunt ook meerdere bestanden gebruiken voor meerdere geografische rollen die een overeenkomende relatie hebben. Dit betekent dat ze grotere geografische data delen, zoals land of staat/provincie. Zodra de aangepaste geocoderingsdata zijn geïmporteerd, ziet u extra geografische rollen die aan uw geografische data kunnen worden toegewezen.

Tot slot kunt u met aangepaste geocodering extra plaatsen toevoegen aan een bestaande geografische rol, bijvoorbeeld door nieuwe steden toe te voegen aan de stadsrol. U kunt hiermee ook een hiërarchie van geografische rollen definiëren die de ingebouwde hiërarchieën (bijvoorbeeld censusgebieden in bestuurlijke gebieden) uitbreidt of een nieuwe hiërarchie definieert (bijvoorbeeld subgebieden in gebieden).

Zie [Locaties die Tableau niet herkent geocoderen en deze op een kaart tekenen](https://help.tableau.com/current/public/desktop/nl-nl/custom_geocoding.htm) voor meer informatie over aangepaste geocodering.

## Zie ook

[Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm)