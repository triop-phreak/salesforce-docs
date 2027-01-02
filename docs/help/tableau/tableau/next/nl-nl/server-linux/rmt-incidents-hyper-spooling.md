---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1f6214b9779b1d81df121177c6c55a1542b369f530b3910b0a9e60ea15168aa
title: Hyper Spooling-incidenten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6c726893c8e7a2d6b42928b14adcef02b2176672530c2e46c906ecc68de4545
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper Spooling-incidenten

_Hyper Spooling_\-incidenten worden geregistreerd als waarschuwing wanneer Hyper-query's op het station in de wachtrij worden geplaatst. Dit gebeurt meestal wanneer er onvoldoende geheugen beschikbaar is en het Tableau Server Data Engine-proces overschakelt naar plaatsen in de wachtrij door tijdelijk gegevens naar een station te schrijven. In het onderwerp [Tableau Server-data-engine](https://help.tableau.com/v0.0/server-linux/nl-nl/data_engine2_intro.htm) wordt dit gedetailleerder beschreven in het gedeelte over geheugengebruik.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.