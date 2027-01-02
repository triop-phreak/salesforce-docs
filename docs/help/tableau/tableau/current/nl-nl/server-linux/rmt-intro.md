---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14858655157cb17b300e27fa461bbc4284002847d39f8ce85c99b08c9c5b46b6
title: Over Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82796630f124ff19347b5dea5aa7288d0c4126169cfaa8ef809d2b2132c68079
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Resource Monitoring Tool van Tableau

Dit document geeft u een overzicht van de Resource Monitoring Tool van Tableau.

## Wat is Resource Monitoring Tool?

De Resource Monitoring Tool is een hulpmiddel waarmee u de status en prestaties van uw Tableau Server kunt bewaken. Hiermee worden data van uw Tableau Server verzameld voor een uitgebreid overzicht van de status van Tableau Server. Met deze tool kunt u de oorzaak van langzame laadtijden, extractiefouten en andere kritieke problemen identificeren. Om de Resource Monitoring Tool te gebruiken, moet Advanced Management zijn ingeschakeld op uw server. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

De Resource Monitoring Tool bestaat uit twee hoofdcomponenten: Resource Monitoring Tool Server (RMT Server) en Agent.

- De RMT-server is de plek waar de data van Tableau Server worden verzameld en via een webinterface worden aangeboden. Hier kunt u de status en prestaties van Tableau Server ook configureren, bewaken en analyseren.
- Er wordt een agent uitgevoerd op elk knooppunt in uw Tableau-cluster om de prestaties en activiteit te bewaken. Het volgende diagram illustreert de interactie tussen een Tableau Server-knooppunt en de RMT Server.

![Een diagram dat de overdracht van hardware-, gebruiks- en prestatiegegevens en de bijbehorende gebruiksvriendelijke namen en datastructuren van een primaire server naar een knooppunt illustreert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-data-flows-linux.png)

## Andere artikelen in deze sectie