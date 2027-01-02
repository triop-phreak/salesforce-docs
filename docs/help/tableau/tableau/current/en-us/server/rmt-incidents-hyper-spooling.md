---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 297c6edfa87adff992c20a633c9dec5ecf4f180d85c95f5835e99af71098dc06
title: Hyper Spooling Incidents
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f55d2452740c520497216d29157b0a71c0d0112aface4f622c455a79e3df1e2f
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/current/server/en-us/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.