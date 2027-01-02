---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 806e325f932d5e86accbfcd1a241403c1e0b1a678987d5db8ec8f4420b54cd47
title: Hyper Spooling Incidents
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e253a21385c85e6ff0cb122f66958b60e0657443fe2581015d40f560ffa55d04
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/v0.0/server/en-us/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.