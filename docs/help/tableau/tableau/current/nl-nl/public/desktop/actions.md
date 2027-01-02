---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b7c3aaf9783eb465fc38fee098a571a480ea51fe873e8d2fc6ea3480d85349a
title: Acties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ffdf402370450eb225d18ebdf82909aa9c924829f359bf79f2e86f82a59724b
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties

Voeg context en interactiviteit toe aan uw data met behulp van acties. Gebruikers voeren interactie uit met uw visualisaties door markeringen te selecteren of de cursor over markeringen te bewegen, of door een link in een tooltipmenu te selecteren. De acties die u instelt, kunnen reageren met navigatie en wijzigingen in de weergave.

In een dashboard dat de huizenverkopen per buurt weergeeft, kunnen acties bijvoorbeeld relevante informatie over een geselecteerde buurt weergeven. Zo kunt u door een buurt in één weergave te selecteren bijvoorbeeld een kaart highlighten, een lijst met huizen filteren en een webpagina met relevante openbare gegevens openen. Zie [Een algemene handleiding voor dashboardacties](https://public.tableau.com/nl-nl/s/blog/2015/06/rough-guide-dashboard-actions) in de Tableau Public-blog voor gerelateerde informatie en voorbeelden.

## Actietypen

Er zijn verschillende actietypen en elk type dient een ander doel:

- **Filter**. Gebruik de data uit een bepaalde weergave om data in een andere weergave te filteren.
- **Highlight**. Vestig de aandacht op interessante punten door alle andere grijs weer te geven.
- **Naar URL**. Maak hyperlinks naar externe bronnen, zoals een webpagina of bestand.
- **Ga naar blad**. Vereenvoudig de navigatie naar andere werkbladen, dashboards of verhalen in dezelfde werkmap.
- **Parameter wijzigen**. Laat gebruikers parameterwaarden wijzigen door directe interactie met markeringen in een visualisatie.
- **Setwaarden wijzigen**. Laat gebruikers de waarden in een set wijzigen door directe interactie met markeringen in een visualisatie.

## Volgorde van bewerkingen

In Tableau worden acties in een specifieke volgorde uitgevoerd:

1. Parameter
2. Set
3. Filter
4. Naar blad
5. Highlight
6. Naar URL

Binnen elk type worden acties in alfabetische volgorde uitgevoerd. Dit betekent dat, als er twee filteracties zijn, '_Een filteractie_' wordt uitgevoerd vóór '_Dit is een filter_'.

## Andere artikelen in deze sectie