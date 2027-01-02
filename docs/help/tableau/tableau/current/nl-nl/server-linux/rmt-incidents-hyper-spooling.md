---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec8e0594c033cebd2a31ced8a56bfb48b91906efa605ee233c72555405573390
title: Hyper Spooling-incidenten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84209d1c41cd915c223a09ad124046eb9d0167b998ddbbaaf39c66148222a1ba
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper Spooling-incidenten

_Hyper Spooling_\-incidenten worden geregistreerd als waarschuwing wanneer Hyper-query's op het station in de wachtrij worden geplaatst. Dit gebeurt meestal wanneer er onvoldoende geheugen beschikbaar is en het Tableau Server Data Engine-proces overschakelt naar plaatsen in de wachtrij door tijdelijk gegevens naar een station te schrijven. In het onderwerp [Tableau Server-data-engine](https://help.tableau.com/current/server-linux/nl-nl/data_engine2_intro.htm) wordt dit gedetailleerder beschreven in het gedeelte over geheugengebruik.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.