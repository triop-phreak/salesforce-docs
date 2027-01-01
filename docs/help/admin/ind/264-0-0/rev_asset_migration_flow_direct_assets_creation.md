---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bc12c0d1fa0da2432294b47559b0e8611e855e54ee8e9f87d878527acd2f832
title: "Method 2: Create Assets Directly"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_flow_direct_assets_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_direct_assets_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7efd10ea15cd68c642c635989abb8423d27fa7bb7b99ca75d063a10971093c3e
description: Directly creating asset records, bypassing historical orders, is an alternative approach. Use this method only when recreating transactional history isn't possible or when specific business constraints prevent the use of orders.
products:
  - Revenue Cloud
release: "264"
---
# Method 2: Create Assets Directly

Directly creating asset records, bypassing historical orders, is an alternative approach. Use this method only when recreating transactional history isn't possible or when specific business constraints prevent the use of orders.

- **[Criteria and Process for Direct Asset Creation](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_direct_assets_creation_overview.htm&release=264.0.0&type=5)**  
    Determine whether creating assets directly is better suited for your business scenario rather than the recommended order-led migration path, and understand the process for direct asset creation.
- **[Create Assets and Related Records](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_assets_related_records.htm&release=264.0.0&type=5)**  
    Use the composite API to create multiple Asset records and related records, such as Asset Action, Asset Action Source, Asset State Period, Asset Relationship records.