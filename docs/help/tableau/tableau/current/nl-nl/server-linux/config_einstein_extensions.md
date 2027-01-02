---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34eb5272b9557379fa7c37d2e86f9911116ecaf47dff5b5a336ddccb7cac8a2b
title: Einstein Discovery-integratie configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebf338ed16c536f5f3760da20382286c35b2b62e2044392d557afe2b3d370c87
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Einstein Discovery-integratie configureren

Vanaf versie 2021.1.0 ondersteunt Tableau Server integratie met Einstein Discovery, waardoor Einstein Discovery-voorspellingen beschikbaar worden voor auteurs en kijkers van werkmappen en dashboards. Vanaf versie 2021.2.0 zijn Einstein Discovery-voorspellingen nu ook beschikbaar bij authoring van flows op internet.

Einstein Discovery in Tableau wordt aangestuurd door [salesforce.com](http://salesforce.com/). Bekijk uw overeenkomst met [salesforce.com](http://salesforce.com/) voor de toepasselijke voorwaarden.

Voor de integratie van Einstein Discovery met Tableau Server zijn er verschillende noodzakelijke configuratiestappen, waaronder enkele in Tableau Server, en enkele in de Salesforce-organisatie waarin Einstein Discovery wordt uitgevoerd. In dit overzicht worden deze stappen beschreven voor Dashboard-uitbreidingen, Analytics-uitbreidingen en Tableau Prep-uitbreidingen, en vindt u links naar specifieke onderwerpen met stappen voor het voltooien van de serverconfiguratie.

Zie [Einstein Discovery-voorspellingen in Tableau integreren](https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_predictions.htm) in de Help bij Tableau Desktop en webauthoring voor meer informatie over het gebruik van Einstein Discovery-voorspellingen in Tableau, inclusief licentie- en toestemmingsvereisten. Zie voor informatie over het toevoegen van voorspellingen in flows [Einstein Discovery-voorspellingen aan uw flow toevoegen](https://help.tableau.com/current/prep/nl-nl/prep_predictions.htm).

## Einstein Discovery-dashboarduitbreidingen

Met de Einstein Discovery-dashboarduitbreiding kunnen werkmapauteurs realtime voorspellingen weergeven in Tableau. De dashboarduitbreiding levert interactief en op aanvraag voorspellingen met behulp van brondata in een Tableau-werkmap en een door Einstein Discovery aangestuurd model dat is geïmplementeerd in Salesforce.

Om Tableau Server te configureren voor de Einstein Discovery-dashboarduitbreiding moet u het volgende doen:

1. In Tableau Server:
    1. Schakel opgeslagen OAuth-tokens in voor dataverbindingen en uitbreidingen in Tableau Server. [Opgeslagen toegangstokens toestaan](https://help.tableau.com/current/server-linux/nl-nl/allow_saved_tokens.htm)
    2. Schakel Dashboard-uitbreidingen voor de server in. Zie [Dashboard- en visualisatie-uitbreidingen in Tableau Server beheren](https://help.tableau.com/current/server-linux/nl-nl/dashboard_extensions_server.htm)
2. In Salesforce, in de organisatie waarin Einstein Discovery wordt uitgevoerd:
    1. [CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/config_cors_sfdc.htm).
    2. Maak in Salesforce, in de organisatie waarin Tableau CRM wordt uitgevoerd, een verbonden app. Zie [Stap 1: configureer app-integratie in Salesforce](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#createSF-connectedApp).
3. Configureer in Tableau Server de server voor opgeslagen SF OAuth-referenties met behulp van informatie uit de verbonden app. [Stap 2: configureer Tableau Server voor Salesforce.com OAuth](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery-analyse-uitbreidingen

Met de Analyse-uitbreiding van Einstein Discovery kunnen uw gebruikers voorspellingen rechtstreeks in door Tableau berekende velden insluiten. Een tabelberekeningsscript vraagt voorspellingen op van een model dat is geïmplementeerd in Salesforce door de bijbehorende voorspellings-ID en invoerdata door te geven die het model nodig heeft. Gebruik de modelmanager in Salesforce om automatisch een Tableau-tabelberekeningsscript te genereren en plak dat script vervolgens in een berekend veld voor gebruik in een Tableau-werkmap.

Om Tableau Server te configureren voor de Einstein Discovery-analyse-uitbreiding moet u het volgende doen:

1. In Tableau Server:
    1. Schakel opgeslagen OAuth-tokens in voor dataverbindingen en uitbreidingen in Tableau Server. [Opgeslagen toegangstokens toestaan](https://help.tableau.com/current/server-linux/nl-nl/allow_saved_tokens.htm)
    2. Schakel analyse-uitbreidingen voor de server in en configureer een verbindingstype. Zie: [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_r_tabpy.htm)
2. Maak in Salesforce, in de organisatie waarin Einstein Discovery wordt uitgevoerd, een verbonden app. Zie [Stap 1: configureer app-integratie in Salesforce](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#createSF-connectedApp).
3. Configureer in Tableau Server de server voor opgeslagen SF OAuth-referenties met behulp van informatie uit de verbonden app. [Stap 2: configureer Tableau Server voor Salesforce.com OAuth](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Tableau Prep-uitbreidingen

_Ondersteund in Tableau Server en Tableau Cloud vanaf versie 2021.2.0_

Met de Einstein Discovery Tableau Prep-uitbreiding kunnen gebruikers Einstein-voorspellingen rechtstreeks in hun flows insluiten bij het authoring van flows op internet.

Om Tableau Server of Tableau Cloud te configureren voor de Einstein Discovery Tableau Prep-uitbreiding moet u het volgende doen:

1. In Tableau Server:
    1. Schakel opgeslagen OAuth-tokens in voor dataverbindingen en uitbreidingen in Tableau Server. Zie [Opgeslagen toegangstokens toestaan](https://help.tableau.com/current/server-linux/nl-nl/allow_saved_tokens.htm)
    2. Schakel Tableau Prep-uitbreidingen voor de server in. Zie [Tableau Prep-uitbreidingen inschakelen](https://help.tableau.com/current/server-linux/nl-nl/web_author_flows.htm#prep_extensions).
2. Maak in Salesforce, in de organisatie waarin Einstein Discovery wordt uitgevoerd, een verbonden app. Zie [Stap 1: configureer app-integratie in Salesforce](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#createSF-connectedApp).
3. Configureer in Tableau Server de server voor opgeslagen SF OAuth-referenties met behulp van informatie uit de verbonden app. [Stap 2: configureer Tableau Server voor Salesforce.com OAuth](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Andere artikelen in deze sectie