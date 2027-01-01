---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03afcb021f97edbd5db1631edd54fa1d749924766c4a090b24650d52ee6c8ab9
title: How Salesforce Personalization Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99bfb12f3acddafe8b08e735eb1c2249307dfdedd60b0bac528bc074eaa7bfd3
description: Salesforce Personalization uses Data 360 to isolate, organize, and prepare data for use as personalized content. Data 360 data spaces provide logical partitions to organize the data for profile unification, calculated insights, and marketing.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# How Salesforce Personalization Works

Salesforce Personalization uses Data 360 to isolate, organize, and prepare data for use as personalized content. Data 360 data spaces provide logical partitions to organize the data for profile unification, calculated insights, and marketing.

A data space contains data graphs that use data model objects (DMOs) to build precalculated views of your data. Personalization uses these data graphs to obtain and deliver personalized content to users or site visitors. Personalization uses its own DMOs when making decisions about which individuals are eligible to receive a personalization and when determining which personalized content to provide.

Personalization is delivered in the following ways.

- A Customer 360 Personalization application that centralizes connected and personalized experiences across clouds.
- Personalization as a Service that uses Data 360 to provide real-time personalization functionality to Salesforce customers across channels.

![Diagram shows how Personalization works. The base layer is a data lake, with Data 360, the Personalization app, and additional layers showing implementation options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_basics_overview_works.png)

#### See Also

- [_Implementation Guide:_ Salesforce Personalization (PDF)](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/mktg_sp_implementation_guide.pdf)
- [_Salesforce Help:_ Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [_Salesforce Help:_ Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US)