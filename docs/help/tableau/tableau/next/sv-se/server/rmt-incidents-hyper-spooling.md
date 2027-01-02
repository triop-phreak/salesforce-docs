---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a0eff87b4cfcd5a5e9fa2d06df684902c25371c4579e0afde55aa5eb0ad2b6a
title: Incidenter gällande Hyperbuffring
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f146219d6621998cb4b0db937ba6ccb7f2e80f7ea5530d83be64918da501d964
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande Hyperbuffring

_Incidenter gällande Hyperbuffring_ loggas som varningar när Hyper-frågor buffras till disk. Detta inträffar oftast när det inte finns tillräckligt mycket ledigt minne och datamotorprocessen i Tableau Server går över till att buffra genom att tillfälligt skriva till disken. Avsnittet [Tableau Server datamotor](https://help.tableau.com/v0.0/server/sv-se/data_engine2_intro.htm) innehåller mer detaljerad information i delen om minnesanvändning.

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.