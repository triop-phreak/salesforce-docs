---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3824461f3790da73cd309dae1fe19e425f92eaef546c04ce309fed6d9f4173b
title: Migrate Asset Data to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8c7a9a4f236ee1749347124ccf5d15340c83ead77a5960e728ad06e57632048
description: Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Asset Data to Revenue Cloud

Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.

- **[Assign User Permission to Manage Asset Data](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_permission.htm&release=264.0.0&type=5)**  
    Before users can create and manage asset data in Revenue Cloud, turn on Revenue Cloud and assign your users the required permission.
- **[Method 1: Generate Assets from Historical Orders](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders.htm&release=264.0.0&type=5)**  
    The recommended method for asset data migration to Revenue Cloud is to create, backdate, and activate historical initial-sale orders. With this method, the system generates asset data through standard Revenue Cloud flows, ensuring the highest level of data integrity.
- **[Method 2: Create Assets Directly](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_direct_assets_creation.htm&release=264.0.0&type=5)**  
    Directly creating asset records, bypassing historical orders, is an alternative approach. Use this method only when recreating transactional history isn't possible or when specific business constraints prevent the use of orders.