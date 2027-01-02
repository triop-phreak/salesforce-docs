---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17e91df0872aede90ec0801b80f87971e34859c4c83e5586519cd0a520db57ea
title: Incidenter gällande Hyperbuffring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83afab34faa6f76d43177def45bbacfd467844fc629a21bafcbc5a993010aab1
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande Hyperbuffring

_Incidenter gällande Hyperbuffring_ loggas som varningar när Hyper-frågor buffras till disk. Detta inträffar oftast när det inte finns tillräckligt mycket ledigt minne och datamotorprocessen i Tableau Server går över till att buffra genom att tillfälligt skriva till disken. Avsnittet [Tableau Server datamotor](https://help.tableau.com/current/server/sv-se/data_engine2_intro.htm) innehåller mer detaljerad information i delen om minnesanvändning.

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.