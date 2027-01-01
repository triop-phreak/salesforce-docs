---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e15b7adfb4a3aaf54851ba0bb8cb4e469870451fb8b2f5cb0f8be121ee424458
title: MDP Ecommerce Data Stream Type Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_ecomm_consider.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_ecomm_consider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88967315bd04549390650902665be1a3c8f5ddf086a4b28d521e3f05ad8257b
description: Keep these considerations in mind when using the ecommerce data stream type.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Ecommerce Data Stream Type Considerations

Keep these considerations in mind when using the ecommerce data stream type.

- Because the ecommerce data stream type includes the product data stream type, you no longer need to use the product data stream type.
- Your data from the product data stream type is migrated for you. It’s recommended that you change the mapping of Revenue to either Order Total Revenue or Order Item Revenue to have one revenue field for all future connectors.
- You can connect your ecommerce data with your advertising data using the Campaign Name field at either the order level data or order item level data.
- If your ecommerce data contains a large number of rows, map your data to the product level or category level. You can also use Data Lakes to pull in granular data, query it, and then import using TotalConnect.