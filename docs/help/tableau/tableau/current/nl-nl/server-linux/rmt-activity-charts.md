---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5091d57a8cf9650f7231643c0479abd542117050efe90a13d4532f5ac91c87c4
title: Activiteitenpagina's van de Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32d13cd21b9f978a6679ff3912ed23c5a0cfc3021e5d237f7becebe475f1b948
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Activiteitenpagina's van de Tableau Resource Monitoring Tool

De Resource Monitoring Tool van Tableau bevat dashboards waarmee u verschillende prestatiedata kunt bewaken en analyseren, zoals gebruik van hardwarebronnen, gebruikersactiviteit en de status van Tableau Server-processen. Ze kunnen nuttig zijn bij het identificeren van prestatieknelpunten en de algemene status van uw Tableau Server.

In dit onderwerp wordt de informatie op de pagina **Activiteit** beschreven. Op de activiteitenpagina vindt u het volgende detailniveau van wat er te zien is in de grafieken op de pagina **Prestaties**. De filterselecties op deze dashboards worden overgezet naar het andere dashboard, zodat u de bijbehorende informatie kunt zien terwijl u prestatieproblemen probeert te identificeren.

Op de activiteitenpagina staat gedetailleerde informatie over het volgende:

- VizQL-sessies
- Achtergrondtaken
- Dataquery's
- Weergavebelasting
- Langzaamste weergaven

![Het tabblad Activiteiten in de Tableau Resource Monitoring Tool.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-activity-tabs.png)

## VizQL-sessies

Hier ziet u een lijst met alle VizQL-sessies in het geselecteerde tijdsbereik. Een VizQL-sessie is een reeks interacties die een gebruiker met een werkmap op Tableau Server heeft.

Klik op een sessie-ID om een samenvattingsgrafiek en meer details te bekijken, zoals de aanvragen die tijdens de sessie zijn gedaan, de aanvraagduur en gerelateerde werkmapsessies. U kunt ook alle gerelateerde dataquery's, gerapporteerde incidenten en de omgevingsactiviteit gefilterd op dezelfde periode als het tijdsbestek van de VizQL-sessie bekijken.

## Achtergrondtaken

Hier ziet u een lijst met alle achtergrondtaken in het geselecteerde tijdsbestek.

Klik op de begintijd van de taak om meer details over de achtergrondtaak te zien. U krijgt ook een samenvatting te zien waarin de tijd die nodig was om de taak te voltooien, wordt vergeleken met de gemiddelde tijdsduur om vergelijkbare taken te voltooien. U kunt ook alle gerelateerde incidenten zien die zijn gemeld en de algemene omgevingsactiviteit gedurende de tijd dat deze taak werd uitgevoerd.

Klik op de sitenaam voor meer informatie over de site, zoals het aantal werkmappen, weergaven en VizQL-sessies voor elk project op die site.

## Dataquery's

Hier ziet u een lijst met alle dataquery's gedurende het geselecteerde tijdsbestek.

Klik op een query om details over de queryprestaties, de volledige querytekst en de verbindingsdetails te bekijken.

## Weergavebelasting

Hier ziet u de lijst met gerenderde weergaven in het geselecteerde tijdsbereik.

Met het filter **Categorie van de ernst van de laadtijd** kunt u filteren of weergaven veel langer duren om te laden dan normaal. Hierbij wordt gebruikgemaakt van hetzelfde basisconcept en dezelfde vergelijkingen als in de grafiek **Langzaam weergegeven laadverzoeken**. De basislijn wordt vastgesteld door de mediaanwaarde te berekenen van de eerste 10 keer dat een specifieke werkmap wordt weergegeven. Zodra de basislijn is vastgesteld, wordt elke keer dat dezelfde werkmap in de toekomst wordt gerenderd, de laadtijd van de werkmap vergeleken met de eigen basislijn.

De categorieën voor de ernst van de laadtijd zijn als volgt:

- **Normaal:** <=2x basiswaarde
- **Lang:** >=2x basiswaarde
- **Zeer lang:** >=4x basiswaarde
- **Mislukt:** kan niet worden geladen of er is een fout opgetreden
- **Verwerken:** de basisberekening wordt nog uitgevoerd en is nog niet vastgesteld.

## Langzame weergaven

Hier ziet u een lijst met alle weergaven die het langst hebben geduurd, in aflopende volgorde. Deze lijst is gebaseerd op de gemiddelde laadduur en niet op een vergelijking met een basislijn. U kunt deze lijst verfijnen door te filteren op duur, uitgever, site of een specifieke weergave.

- Klik op de weergave voor meer informatie over de laadtijden. U kunt ook alle gerelateerde incidenten bekijken die zijn gemeld en de algemene omgevingsactiviteit gedurende de tijd dat deze taak werd uitgevoerd.
- Klik op de werkmap om meer details over een specifieke werkmap te bekijken.

## Wie kan dit doen?

Elke gebruiker van de Resource Monitoring Tool kan de grafieken bekijken.

## Verwante onderwerpen

- [De prestaties van Tableau Server monitoren met de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-charts.htm)
- [Prestatiegrafieken van Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-performance-charts.htm)
- [Inhoudspagina's van de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-content-pages.htm)