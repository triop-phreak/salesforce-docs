---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1295ab775a8c709b5fa03b6b63782b86c8d13c3757fd3d038cf03c8c3711add3
title: Samenvattingskaart
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29ede37c970711fbf2322113996d9cdb2c1e98c0e1556c12b2d1fcd611ea0078
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Samenvattingskaart

Op de Samenvattingskaart, beschikbaar op het werkbalkmenu Kaarten weergeven/verbergen ![Het pictogram Kaarten tonen/verbergen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/worksheet_windows.png), ziet u een beknopt overzicht met informatie over een selectie of de gehele databron.

Wanneer u data in de weergave selecteert, geven de updates op de Samenvattingskaart u alleen informatie over de data binnen de selectie:

![Er wordt een spreidingsdiagram met een samenvatting weergegeven. Met vijf markeringen geselecteerd. Een tweede versie van de spreidingsdiagram toont een samenvatting voor alleen die 5 markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewmarks_11.png)

Standaard worden op de Samenvattingskaart de som-, gemiddelde-, minimum-, maximum- en mediaanwaarden voor de data in de weergave weergegeven. De waarden op de samenvattingskaart worden bijgewerkt om de waarden voor de huidige geselecteerde datapunten weer te geven. (Het gemiddelde wordt berekend door alle relevante waarden bij elkaar op te tellen en vervolgens door het totale aantal waarden te delen. De mediaan wordt berekend door de waarden van laag naar hoog te sorteren en vervolgens de middelste waarde te selecteren.) De waarde Aantal boven aan de kaart geeft het aantal markeringen in de weergave of selectie aan.

Via het vervolgkeuzemenu voor de Samenvattingskaart kunt u aanvullende statistieken weergeven:

- **Standaardafwijking**
    
    Een meetwaarde voor de spreiding van data rond het gemiddelde, gemeten in dezelfde eenheden als de data zelf. Een steekproef van de standaardafwijking is een objectieve schatting van de standaardafwijking van de populatie, rekening houdend met een kleine correctie. Deze standaardafwijking is inclusief de correctie.
- **Eerste kwartiel**
    
    Een locatiemeetwaarde die vaak samen met andere kwartielen wordt gebruikt om een robuuste maatstaf voor de spreiding te verkrijgen. Robuust betekent in dit geval dat het niet zo gevoelig is voor uitschieters als de standaardafwijking. Het eerste kwartiel is het 25e percentiel, doorgaans de onderste lijn in een boxplot.
- **Derde kwartiel**
    
    Een locatiemeetwaarde die vaak samen met andere kwartielen wordt gebruikt om een robuuste maatstaf voor de spreiding te verkrijgen. Robuust betekent in dit geval dat het niet zo gevoelig is voor uitschieters als de standaardafwijking. Het derde kwartiel is het 75e percentiel, doorgaans de bovenste lijn in een boxplot.
- **Scheefheid**
    
    Een meetwaarde voor de neiging van uw data om extreme waarden aan één kant te hebben. Positieve scheefheid betekent dat de extreme waarden rechts staan, terwijl negatieve scheefheid betekent dat de extreme waarden links staan.
- **Overmatige kurtosis**
    
    Een meetwaarde voor de neiging van uw data om extremere of afwijkende waarden te hebben dan bij een normale verdeling. Een normale verdeling heeft een kurtosis van 3, dus deze waarde is een kurtosis van min drie.