---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c752fc71431135c2f396f21d762b029376c768a9e3f4b4433f0b7eff877f15cf
title: Hyper Spooling Incidents
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df0d160065e49cf3b4f3ae11b915f8509319b3764c4a5f92eb652825be7fe23c
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/current/server-linux/en-gb/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.