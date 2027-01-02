---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 249337f855a143ad3431fe5ca085a8c35bf5ca3c759ed49d7997340e20ed01d6
title: Einstein Discovery-integratie configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d14bcf9e776f07d452897d352129cadaee55167900ead94e768f2e319b892610
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Einstein Discovery-integratie configureren

Vanaf maart 2021 ondersteunt Tableau Cloud de integratie met Einstein Discovery, waardoor voorspellingen van Einstein Discovery beschikbaar worden voor auteurs en kijkers van dashboards. Vanaf versie 2021.2.0 zijn Einstein Discovery-voorspellingen nu ook beschikbaar bij authoring van flows op internet.

Einstein Discovery in Tableau wordt aangestuurd door [salesforce.com](http://salesforce.com/). Bekijk uw overeenkomst met [salesforce.com](http://salesforce.com/) voor de toepasselijke voorwaarden.

Zie [Einstein Discovery-voorspellingen in Tableau integreren](https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_predictions.htm) in de Help bij Tableau Desktop en Webauthoring voor meer informatie over het gebruik van Einstein Discovery-voorspellingen in Tableau, inclusief licentie- en toestemmingsvereisten. Zie voor informatie over het toevoegen van voorspellingen in flows [Einstein Discovery-voorspellingen aan uw flow toevoegen](https://help.tableau.com/current/prep/nl-nl/prep_predictions.htm).

## Einstein Discovery-dashboarduitbreiding

Met de Einstein Discovery-dashboarduitbreiding kunnen werkmapauteurs realtime voorspellingen weergeven in Tableau. De dashboarduitbreiding levert interactief en op aanvraag voorspellingen met behulp van brondata in een Tableau-werkmap en een door Einstein Discovery aangestuurd model dat is geïmplementeerd in Salesforce.

De siteconfiguratie van Tableau Cloud staat standaard opgeslagen OAuth-toegangstokens toe, dus de enige noodzakelijke stap is het configureren van Cross-Origin Resource Sharing (CORS) in de Salesforce-organisatie de host is voor Einstein Discovery. Hiervoor zijn machtigingen in de Salesforce-organisatie vereist. Zie [Vereisten voor toegang - Einstein Discovery](https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_predictions.htm#Requirem) voor meer informatie over de benodigde licenties en machtigingen. Zie [CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Cloud](https://help.tableau.com/current/online/nl-nl/config_cors_sfdc.htm) voor details over het configureren van CORS in Salesforce.

## Einstein Discovery-analyse-uitbreiding

Met de Analyse-uitbreiding van Einstein Discovery kunnen uw gebruikers voorspellingen rechtstreeks in door Tableau berekende velden insluiten. Een tabelberekeningsscript vraagt voorspellingen op van een model dat is geïmplementeerd in Salesforce door de bijbehorende voorspellings-ID en invoerdata door te geven die het model nodig heeft. Gebruik de modelmanager in Salesforce om automatisch een Tableau-tabelberekeningsscript te genereren en plak dat script vervolgens in een berekend veld voor gebruik in een Tableau-werkmap.

De siteconfiguratie van Tableau Cloud staat standaard opgeslagen OAuth-toegangstokens toe, dus de enige noodzakelijke stap is het configureren van Cross-Origin Resource Sharing (CORS) in de Salesforce-organisatie de host is voor Einstein Discovery. Hiervoor zijn beheerdersmachtigingen in de Salesforce-organisatie vereist. Zie [CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Cloud](https://help.tableau.com/current/online/nl-nl/config_cors_sfdc.htm) voor details.

## Einstein Discovery Tableau Prep-uitbreiding

_Ondersteund in Tableau Server en Tableau Cloud vanaf versie 2021.2.0_

Met de Einstein Discovery Tableau Prep-uitbreiding kunnen gebruikers Einstein-voorspellingen rechtstreeks in hun flows insluiten bij het authoring van flows op internet.

De siteconfiguratie van Tableau Cloud staat standaard opgeslagen OAuth-toegangstokens toe, dus de enige noodzakelijke stap is het inschakelen van Tableau Prep-uitbreidingen voor de server. Hiervoor zijn beheerdersmachtigingen in de Salesforce-organisatie vereist. Zie [Tableau Prep-uitbreidingen inschakelen](https://help.tableau.com/current/server/nl-nl/web_author_flows.htm) voor details.

## Andere artikelen in deze sectie