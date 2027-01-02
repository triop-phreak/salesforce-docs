---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b60a33231a0bd64d526b697c54e8ac9986d977504b30ea20a7b662e2c3de93ac
title: Problemen met prognoses oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51138f7636113ab9c4019d3e3190705d8816562690c9325575ab5a4096e9ed8b
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met prognoses oplossen

In dit onderwerp worden enkele problemen besproken die kunnen optreden bij het gebruik van prognoses in Tableau.

## Null-prognoses

Er ontstaat een null-prognose wanneer u prognoses gebruikt en de weergave op een dergelijke manier wijzigt die niet compatibel is met prognoses. De meest duidelijke indicatie dat u te maken heeft met een null-prognose, is dat er geen prognosedata in uw weergave worden getoond en dat de tekst Geen prognose wordt weergegeven. Wijs dit bericht aan met de muis om te zien waarom Tableau geen prognose kan maken:

![Er kan geen prognose worden berekend omdat de optie 'Ontbrekende waarden invullen met nullen' niet is geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/forecast_null_indicator2.png)

Een andere indicatie is dat in het veld Prognose-indicator op de kaart Markeringen werkelijke waarden worden getoond, maar geen geschatte waarden:

![Een blauw vierkant geeft de actuele data in een voorspellingsindicator weer.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/forecast_null_indicator.png)

Om een null-prognose te diagnosticeren, opent u het dialoogvenster Prognose beschrijven vanuit het menu Analyse (**Analyse >** **Prognose>** Prognose beschrijven) om het foutbericht te zien. Raadpleeg vervolgens [Fouten in prognoses oplossen](https://help.tableau.com/current/pro/desktop/nl-nl/forecast_resolve_errors.htm) voor een mogelijke oplossing.

Tableau geeft het foutbericht ook weer in het dialoogvenster Prognose-opties (**Analyse >** **Prognose >** Prognose-opties).

Omdat er geen prognose kan worden berekend voor een tijdreeks met null-datumwaarden er middenin, kunnen acties waarmee data expliciet of impliciet worden gefilterd, leiden tot een null-prognose. De opdrachten Alleen deze behouden en Uitsluiten in de knopinfo zijn voorbeelden van acties waarmee data impliciet kunnen worden gefilterd. In sommige gevallen worden deze opdrachten verwijderd wanneer een prognose wordt weergegeven. Als u bijvoorbeeld een tijdreeks van de verkopen voor elk kwartaal van 2008 tot en met 2012 hebt en u sluit de verkoopwaarde voor het tweede kwartaal van 2010 uit, krijgt u een null-prognose omdat de tijdreeks onregelmatig is. Als u daarentegen het eerste kwartaal van 2008 uitsluit, verkort u de tijdreeks, maar deze blijft wel regelmatig. Het is dus nog steeds mogelijk om een geldige prognose te maken.