---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 986b127ccce9046b5b1dbf1fee07c20e94e7d62f9768cedd6a1a2c2f6af06420
title: Hyper Spooling-incidenten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9715b44d6e57a33cac4838637217ecd73a85b9ef91fa677d6b91eb61957eed83
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper Spooling-incidenten

_Hyper Spooling_\-incidenten worden geregistreerd als waarschuwing wanneer Hyper-query's op het station in de wachtrij worden geplaatst. Dit gebeurt meestal wanneer er onvoldoende geheugen beschikbaar is en het Tableau Server Data Engine-proces overschakelt naar plaatsen in de wachtrij door tijdelijk gegevens naar een station te schrijven. In het onderwerp [Tableau Server-data-engine](https://help.tableau.com/v0.0/server/nl-nl/data_engine2_intro.htm) wordt dit gedetailleerder beschreven in het gedeelte over geheugengebruik.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.