---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdcbe6f519d554440bf67b90415f5baa43312cbaaed385f89226a9227dc0458a
title: Dynamische astitels gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc096b247c1ee235025b250381091bee89368d8ed16141603483d7bcf8351182
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dynamische astitels gebruiken

Dankzij de flexibiliteit van Tableau kunnen auteurs snel verschillende datasets analyseren en data op verschillende manieren visualiseren voor diepere analyses. Maar die flexibiliteit gaat gepaard met de verantwoordelijkheid om de data die in een visualisatie worden gebruikt, nauwkeurig door te geven. Het is bijvoorbeeld van cruciaal belang om de meeteenheden door te geven die veranderen op basis van een parameterwaarde. Stel dat u naar een visualisatie van het weer kijkt die een temperatuur van 25 graden aangeeft. In Fahrenheit zou dat een geweldige voorspelling voor een skivakantie kunnen zijn. Maar in graden Celsius zou die voorspelling betekenen dat u het beste naar het strand kunt gaan.

Als auteur kunt u dynamische astitels gebruiken om de astitel bij te werken op basis van de waarde van een parameter of een veld met één waarde (bijvoorbeeld een LOD-berekening). Als u [swap-parameters](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_swap.htm) gebruikt, worden de astitels zodanig bijgewerkt dat ze overeenkomen met de gebruikte data.

## Ondersteunde veldtypen

Een veld kan alleen als dynamische astitel worden gebruikt als het een van de volgende dingen is:

- Een veld met één waarde en een [FIXED-LOD-berekening](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_lod_fixed.htm)
- Een parameter
- Een constant berekend veld
- Een top 1-set

## Een dynamische astitel configureren

1. Sleep een continu veld vanuit een Tableau-werkblad naar een container.
2. Dubbelklik op de as om het dialoogvenster As bewerken te openen.
3. Selecteer in de sectie Astitels het veld dat u als astitel wilt gebruiken uit de lijst.
4. Sluit het dialoogvenster As bewerken.

Voor een complexere gebruikscase dient u eerst de stappen in [Voorbeeld: Meetwaarden verwisselen met behulp van parameters](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_swap.htm) te volgen. Volg dan deze stappen:

1. Dubbelklik op de X-as om het dialoogvenster As bewerken te openen.
2. Selecteer Parameter in de sectie Astitels en kies vervolgens de selector Tijdelijke aanduiding 2.
3. Sluit het dialoogvenster As bewerken.
4. Herhaal deze stappen voor de Y-as met tijdelijke aanduiding 1.

Wanneer de parameters hierna worden gewijzigd, worden de astitels aangepast aan de weergegeven data.

## Beperkingen en speciale gevallen

Dynamische astitels worden gewist wanneer het visualisatietype wordt gewijzigd met behulp van Laten zien. Als u ondertitels gebruikt, wordt de ondertitel na de dynamische astitel weergegeven, net als bij aangepaste titels. Automatische ondertitels worden alleen ingevuld als u een continue datumwaarde-as hebt die is gefilterd op één jaar met minimaal twee tijdsperioden. De functionaliteit voor dynamische astitels werkt niet wanneer u het werkblad gebruikt in [verhalen](https://help.tableau.com/current/pro/desktop/nl-nl/stories.htm) (een reeks visualisaties die samenwerken om informatie over te brengen).