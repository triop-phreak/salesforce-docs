---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d566b2bf9f6518a28b651886f63fb810ce1b80f81d149ca6026955fbd6bf2341
title: Maintain Data Integrity with Historical Order Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_flow_from_orders_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6505880930c6ea8c497617296fbfa9b4d897b9eabbfe3ac7e1a76412bafeb251
description: Generate assets from historical orders to establish a precise transactional lineage that ensures accurate calculations for future amendments, renewals, and cancellations. This approach uses standard Revenue Cloud flows to minimize manual record creation while maintaining stable, reconcilable data across the asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Maintain Data Integrity with Historical Order Migration

Generate assets from historical orders to establish a precise transactional lineage that ensures accurate calculations for future amendments, renewals, and cancellations. This approach uses standard Revenue Cloud flows to minimize manual record creation while maintaining stable, reconcilable data across the asset lifecycle.

Migrating the full order history chronologically to create a reliable foundation for complex lifecycle management and billing schedules regardless of your specific billing implementation.

## Benefits of Generating Assets from Historical Orders

In Revenue Cloud, the historical lineage of an asset determines the calculation of future transactions. For example, an asset created from a single order for a quantity of 10 behaves differently than an asset created from an initial sale of 5 units followed by a positive amendment of 5 units. An accurate calculation of quantities and pricing for future negative amendments, cancellations, and renewals depends on this transactional history.

There are several key advantages to this approach.

- The system generates assets through standard Revenue Cloud flows.
- This approach minimizes the manual effort to edit Asset Action, Asset Action Source records, Asset State Period, and Asset Relationship records.
- Revenue Cloud uses built-in logic to calculate amendments, renewals, and cancellations.
- Future amendments remain stable and reconcilable.

## Process Flow: Asset Generation from Historical Orders

Migrate data by recreating historical initial-sale orders and generating assets from those orders. This approach applies to initial-sale orders, subsequent amendments, and billing schedules.

The order-based strategy is the recommended path for all companies.

![Business process for migrating assets from historical orders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/asset_migration_from_orders_process.png)

1. If your asset data references Product and Price Book Entry records, create these records first.
    
    See [Create Products and Price Book Entries](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries_and_products.htm&release=264.0.0&type=5 "Before you migrate asset data, create Product and Price Book Entry records that the asset data references. Use the composite graph and sObject API to create these records.").
2. Create all historical orders, including initial-sale orders and all subsequent amendments.
    
    See [Create Orders and Related Records](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_orders_related_records.htm&release=264.0.0&type=5 "Use the composite API to create multiple Order records and related records, including App Usage Assignment, Order Action, Order Item, Order Item Relationship records.").
3. Activate orders in the chronological order that they occurred to make sure that assets and billing schedules are generated with the correct lineage.
    
    See [Automate Asset Creation from Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&release=264.0.0&type=5 "To ensure assets related to an order remain current, use flows to create and update them. When you activate Revenue Cloud orders, create a record-triggered flow that invokes the Create or Update Asset from Order flow action. Customize the flow or add more conditions to perform other actions.").