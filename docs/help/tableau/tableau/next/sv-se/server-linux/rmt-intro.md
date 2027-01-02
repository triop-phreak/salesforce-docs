---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1d86b24821fa1637f8541e663820eac32f66860b860f1b997c0e42a06b16e23
title: Om Resource Monitoring Tool
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6625c8c1a0a48c083b37ab649dd742f3361e21c185223d46b7a5a8784594d5a
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableau Resource Monitoring Tool

Det här dokumentet erbjuder en översikt över Tableau Resource Monitoring Tool.

## Vad är Resource Monitoring Tool?

Resource Monitoring Tool är ett verktyg som kan användas för att övervaka hälsan och prestandan på din Tableau Server. Det samlar in data från din Tableau Server och erbjuder en heltäckande översikt över dess hälsa. Det här verktyget låter dig identifiera orsaken till långsamma laddningstider, extraktfel och andra kritiska problem. Du måste ha Advanced Management aktiverad på servern för att använda Resource Monitoring Tool. Mer information om Advanced Management finns i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/itm_intro.htm).

Resource Monitoring Tool har två huvudkomponenter: Resource Monitoring Tool Server (RMT Server) och Agent.

- RMT-servern är där data från Tableau Server sorteras och visas via ett webbgränssnitt. Det är även där du kan konfigurera, övervaka och analysera hälsan och prestanda på en Tableau Server.
- En agent körs på var och en av noderna i ditt Tableau-kluster för att övervaka prestanda och aktivitet. Följande diagram illustrerar interaktionen mellan en Tableau Server-nod och RMT Servern.

![Ett diagram som visar överföringen av maskinvarudata, användningsdata och prestandadata samt motsvarande användarvänliga namn och datastrukturer från en primär server till en nod.](/tableau/next/sv-se/server-linux/sv-se/Img/rmt-data-flows-linux.png)

## Andra artiklar i det här avsnittet