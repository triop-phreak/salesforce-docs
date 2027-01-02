---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01eb67bb0fe6bb084967eb37ad15d6d9fe96ff9dd0e8f9473ec65db3cae4b7a3
title: Hyper Spooling Incidents
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8287112feb56867fd6ce5f2b88cd8e2d5a7955d8b70730c0059d4cd587823710
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/v0.0/server-linux/en-gb/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.