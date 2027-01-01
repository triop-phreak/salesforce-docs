---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c7f7d7f8a6e2e734858fbd58c8507d647aba821f97ea0a8da53137e0bc8e86
title: "Method 1: Generate Assets from Historical Orders"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_flow_from_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf74ae1363569cfa76b25fed525003fff0688374b67c76015e25b5991aa11f36
description: The recommended method for asset data migration to Revenue Cloud is to create, backdate, and activate historical initial-sale orders. With this method, the system generates asset data through standard Revenue Cloud flows, ensuring the highest level of data integrity.
products:
  - Revenue Cloud
release: "264"
---
# Method 1: Generate Assets from Historical Orders

The recommended method for asset data migration to Revenue Cloud is to create, backdate, and activate historical initial-sale orders. With this method, the system generates asset data through standard Revenue Cloud flows, ensuring the highest level of data integrity.

- **[Maintain Data Integrity with Historical Order Migration](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders_overview.htm&release=264.0.0&type=5)**  
    Generate assets from historical orders to establish a precise transactional lineage that ensures accurate calculations for future amendments, renewals, and cancellations. This approach uses standard Revenue Cloud flows to minimize manual record creation while maintaining stable, reconcilable data across the asset lifecycle.
- **[Create Orders and Related Records](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_orders_related_records.htm&release=264.0.0&type=5)**  
    Use the composite API to create multiple Order records and related records, including App Usage Assignment, Order Action, Order Item, Order Item Relationship records.
- **[Create Assets for Orders](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_assets_from_orders.htm&release=264.0.0&type=5)**  
    After you create the necessary orders, use a Salesforce Flow to automatically generate the corresponding assets.