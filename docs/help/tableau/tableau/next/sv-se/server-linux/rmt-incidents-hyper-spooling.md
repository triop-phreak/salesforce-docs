---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd6208507b5bef42d2d869a01297e4ddf217ab10e2a42441b8d9c6b700f03b20
title: Incidenter gällande Hyperbuffring
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42781497d70a289410cc0fe36cc13a66881d7406b6f1e9544ec2f44442000254
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande Hyperbuffring

_Incidenter gällande Hyperbuffring_ loggas som varningar när Hyper-frågor buffras till disk. Detta inträffar oftast när det inte finns tillräckligt mycket ledigt minne och datamotorprocessen i Tableau Server går över till att buffra genom att tillfälligt skriva till disken. Avsnittet [Tableau Server datamotor](https://help.tableau.com/v0.0/server-linux/sv-se/data_engine2_intro.htm) innehåller mer detaljerad information i delen om minnesanvändning.

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.