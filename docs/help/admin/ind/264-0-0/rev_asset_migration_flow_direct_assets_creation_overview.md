---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b1d425982bb7926471e02746d63a0e176eb1b67430cb8befd31be0991c67c51
title: Criteria and Process for Direct Asset Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_flow_direct_assets_creation_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_direct_assets_creation_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89958973c093c3f8a418080f1fe933c913f3788e03d774459229249ead661d44
description: Determine whether creating assets directly is better suited for your business scenario rather than the recommended order-led migration path, and understand the process for direct asset creation.
products:
  - Revenue Cloud
release: "264"
---
# Criteria and Process for Direct Asset Creation

Determine whether creating assets directly is better suited for your business scenario rather than the recommended order-led migration path, and understand the process for direct asset creation.

## Criteria for Direct Asset Creation

Evaluate your data availability and business constraints to determine whether to create assets directly instead of the recommended order-led approach.

Process Flow: Direct Asset Generation   
| Business Scenario | Create Assets Directly? | Rationale |
| --- | --- | --- |
| Historical orders can be created and activated. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) No | Order-based migration preserves standard behavior and is the safest path. |
| A full order history exists, but the data volume is large. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) No | Scale isn’t a technical blocker. Load and activate orders sequentially regardless of volume. |
| Billing in Revenue Cloud is available but historical billing is finalized. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) No | Create orders and activate them to generate billing schedules. If necessary, offset duplicate invoices with credit memos. |
| Partial order data exists, but the amendment history is missing. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) Only if unavoidable | Missing history risks incorrect lifecycle behavior. Attempt to reconstruct the history before choosing direct creation. |
| Orders can't be recreated due to legal implications or data-loss constraints. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_checkmark.png) Yes | This strategy is necessary when recreating history is impossible. |
| The goal is a delta-only migration, without legacy transactions. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Rare | Acceptable only if you validate that future amendments and billing references will remain functional. |
| The project timeline doesn't allow for rebuilding order history. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) No | Time pressure isn't a valid reason. Missing history increases downstream risk and rework. |
| Proof-of-concept or dry-run migration. | ![Help Icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Limited | Acceptable for testing mechanics, but not for the final migration to a production org. |

## Process Flow: Direct Asset Generation

Create Asset records without migrating historical orders.

1. If your asset data references Product and Price Book Entry records, create these records first.
    
    See [Create Products and Price Book Entries](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries_and_products.htm&release=264.0.0&type=5 "Before you migrate asset data, create Product and Price Book Entry records that the asset data references. Use the composite graph and sObject API to create these records.").
2. Create assets.
    
    See [Create Assets and Related Records](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_assets_related_records.htm&release=264.0.0&type=5 "Use the composite API to create multiple Asset records and related records, such as Asset Action, Asset Action Source, Asset State Period, Asset Relationship records.").