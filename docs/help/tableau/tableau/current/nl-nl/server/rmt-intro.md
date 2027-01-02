---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4abea88d2b9ef0f81cc3f9c6b03f9f3b62688c6fa369ffa5bdeaa1a320cf29bc
title: Over Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7743f52b6f21a82afbac32262d1ff04ac56084ac4781353f072fcbb1c71f8fb2
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Resource Monitoring Tool van Tableau

Dit document geeft u een overzicht van de Resource Monitoring Tool van Tableau.

## Wat is Resource Monitoring Tool?

De Resource Monitoring Tool is een hulpmiddel waarmee u de status en prestaties van uw Tableau Server kunt bewaken. Hiermee worden data van uw Tableau Server verzameld voor een uitgebreid overzicht van de status van Tableau Server. Met deze tool kunt u de oorzaak van langzame laadtijden, extractiefouten en andere kritieke problemen identificeren. Om de Resource Monitoring Tool te gebruiken, moet Advanced Management zijn ingeschakeld op uw server. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

De Resource Monitoring Tool bestaat uit twee hoofdcomponenten: Resource Monitoring Tool Server (RMT Server) en Agent.

- De RMT-server is de plek waar de data van Tableau Server worden verzameld en via een webinterface worden aangeboden. Hier kunt u de status en prestaties van Tableau Server ook configureren, bewaken en analyseren.
- Er wordt een agent uitgevoerd op elk knooppunt in uw Tableau-cluster om de prestaties en activiteit te bewaken. Het volgende diagram illustreert de interactie tussen een Tableau Server-knooppunt en de RMT Server.

![Een diagram dat de dataflow van een primaire server naar een knooppunt illustreert.](/tableau/current/nl-nl/server/nl-nl/Img/rmt-data-flow.png)

## Andere artikelen in deze sectie