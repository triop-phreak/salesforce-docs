---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e225d954cf6f726cd547c73bea4c277d5457b95054ca2ac64ccd168a27c8b6c
title: Create Custom Fields and Add Custom Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9d78fa34bb4f636ce9884377ee8035a965c69a474a1d103814a5b6158670097
description: After extending the definition, add the actual fields to Salesforce objects and the corresponding attributes to the context.
products:
  - Revenue Cloud
release: "264"
---
# Create Custom Fields and Add Custom Attributes

After extending the definition, add the actual fields to Salesforce objects and the corresponding attributes to the context.

1. [Create custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US): Use Object Manager to add fields to relevant sales objects (for example, Quote, Order, Product).
2. [Add attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US): Add corresponding attributes and tag names to the extended context definition ensuring you set the proper Input or Output direction and stay within per-node attribute and 3-level depth limits.
3. [Map attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&language=en_US): Map these attributes to the custom fields on the entity.
4. [Link Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_context_definitions.htm&language=en_US)**:** In Pricing Procedures, deactivate your procedure, select your extended context definition in the Context Definition field, set the start date after the definition creation time, activate, and assign it in Revenue Settings.