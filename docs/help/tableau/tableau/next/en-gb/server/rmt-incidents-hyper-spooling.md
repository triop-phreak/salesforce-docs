---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a408224916657ef4942dd08a85ab30b521c8f82edc8a439c0da6ac0cbaaed98
title: Hyper Spooling Incidents
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81b877fc5e1a9f0186108b1660ca88c7008bc935dc6cf009a3064c56d18048fc
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/v0.0/server/en-gb/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.