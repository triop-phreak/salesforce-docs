---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88f5cbf5dd4847cc4e6b4ae65f4b5aaa0e887445fb9bcb6e93df12df02d18691
title: Generic Data Stream Type Entities and Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_generic_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_generic_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c011ac9d9a0fccf3fe7e8a2986b810889acbc0fcedd4525083698a013f270c
description: The generic data steam type contains five entities and one hundred custom measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Generic Data Stream Type Entities and Measurements

The generic data steam type contains five entities and one hundred custom measurements.

![Diagram of generic data stream entities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_generic.png)

Entities — The generic data stream type has five entities: one main entity and four peripheral entities. The main entity is always named after the data stream created. The entities have a many-to-many relationship, and each entity has fifty custom attributes.

Measurements — Generic data stream types have one hundred custom measurements. Although generic data stream types have a unique structure, they’re still an integral part of the Marketing Cloud Intelligence data model. The main entity maintains a relationship with the overarching entities.

![Diagram showing generic entities relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_generic_entities.png)