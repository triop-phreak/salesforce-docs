---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f01f410a2f1588daf58139e0b1d52c684452f3e8c90c38f06acdfc6361ed7f4e
title: "Resources voor ontwikkelaars: REST API's"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8136d7e32d6afc9c780f0afcd36823dc7fa621b47cce3057463295ed070ef568
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resources voor ontwikkelaars: REST API's

Gebruik REST API's van Tableau Server om Tableau te automatiseren en naadloos te integreren in uw bestaande workflows. Met de REST API van Tableau Server krijgt u programmatische toegang om met uw inhoud, gebruikers, sites en nu ook flows te werken. Beheer de inrichting, machtigingen en publicatie in Tableau Server of Tableau Cloud via HTTP. De REST API biedt u toegang tot de functionaliteit achter de databronnen, projecten, werkmappen, sitegebruikers en flows. U kunt deze toegang gebruiken om aangepaste toepassingen te maken of om interacties met serverbronnen te scripten.

De REST API van Tableau ondersteunt de volgende flowfunctionaliteit:

Er zijn nieuwe floweindpunten toegevoegd ter ondersteuning van het publiceren van flows, plannen van flows, uitvoeren van flows op aanvraag, beheren van machtigingen, downloaden van flows en dergelijke. Zie [Flowmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_flow.htm) voor een volledige lijst van alle nieuwe REST API-eindpunten voor flows.

Daarnaast zijn [bestaande eindpunten](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm) bijgewerkt ter ondersteuning van flowfunctionaliteit, zoals het maken van nieuwe schema's voor flows, het maken van nieuwe sites, het bijwerken van bestaande sites en het beheren van standaardmachtigingen.

**Opmerking**: de Databeheer\-licentie is vereist wanneer u REST API gebruikt om flows uit te voeren.