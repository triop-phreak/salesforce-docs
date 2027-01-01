---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46be6dc20d61fca3211bd71b7e663a224c5ad8dfcacc9c5f4003f85eb8b88736
title: MDP Generic Data Stream Type Entities and Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_generic_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_generic_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bff2913ee29f9f6e8ee342f0bf1a28dda6a882d5798a7c6c780df1c471593bb
description: The generic data steam type contains five entities and one hundred custom measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Generic Data Stream Type Entities and Measurements

The generic data steam type contains five entities and one hundred custom measurements.

![Diagram of generic data stream entities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_generic.png)

Entities — The generic data stream type has five entities: one main entity and four peripheral entities. The main entity is always named after the data stream created. The entities have a many-to-many relationship, and each entity has fifty custom attributes.

Measurements — Generic data stream types have one hundred custom measurements. Although generic data stream types have a unique structure, they’re still an integral part of the MDP data model. The main entity maintains a relationship with the overarching entities.

![Diagram showing generic entities relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_generic_entities.png)