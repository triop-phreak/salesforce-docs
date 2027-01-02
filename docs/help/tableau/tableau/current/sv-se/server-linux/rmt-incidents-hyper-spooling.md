---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d874489f4494c9498aaa376f106c42235f4567a035549db919ccdfbed384c99
title: Incidenter gällande Hyperbuffring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e524ee41865c3790d943c734950a303121f632e768aaf2b31be89b532f53a4a
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande Hyperbuffring

_Incidenter gällande Hyperbuffring_ loggas som varningar när Hyper-frågor buffras till disk. Detta inträffar oftast när det inte finns tillräckligt mycket ledigt minne och datamotorprocessen i Tableau Server går över till att buffra genom att tillfälligt skriva till disken. Avsnittet [Tableau Server datamotor](https://help.tableau.com/current/server-linux/sv-se/data_engine2_intro.htm) innehåller mer detaljerad information i delen om minnesanvändning.

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.