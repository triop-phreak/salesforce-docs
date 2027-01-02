---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7cfc96e4d41768e4905c93560726d5f667c26f8dbbe3f43da08f4c00519244c
title: Hyper Spooling-incidenten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 072ca5524823476ca3dc3cadc9d57343e775236748669dd2229f9e57f50fb44b
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper Spooling-incidenten

_Hyper Spooling_\-incidenten worden geregistreerd als waarschuwing wanneer Hyper-query's op het station in de wachtrij worden geplaatst. Dit gebeurt meestal wanneer er onvoldoende geheugen beschikbaar is en het Tableau Server Data Engine-proces overschakelt naar plaatsen in de wachtrij door tijdelijk gegevens naar een station te schrijven. In het onderwerp [Tableau Server-data-engine](https://help.tableau.com/current/server/nl-nl/data_engine2_intro.htm) wordt dit gedetailleerder beschreven in het gedeelte over geheugengebruik.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.