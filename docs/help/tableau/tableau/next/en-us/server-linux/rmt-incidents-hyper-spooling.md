---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aff6b1739368a991dc003be2f766d15cb14dae621f5c66eaffc2a072b051caba
title: Hyper Spooling Incidents
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e882712bb61dda95e4a5d36213e6e204c9f6f989c816de95f628c9bd549a884
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hyper Spooling Incidents

_Hyper Spooling_ incidents will be logged as a warning when Hyper queries are spooled to disk. Typically, this happens when there is not enough available memory and the Tableau Server Data Engine process shifts to spooling by temporarily writing to disk. The [Tableau Server Data Engine](https://help.tableau.com/v0.0/server-linux/en-us/data_engine2_intro.htm) topic describes this in more detail in the memory usage section.

## Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.