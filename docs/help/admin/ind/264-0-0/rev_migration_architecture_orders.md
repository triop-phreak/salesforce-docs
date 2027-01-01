---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c48c5eff433409eb0d890da71c6d8d1c7d72ba67cbca4e713e8923e5f8958d5
title: Order Architecture Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_architecture_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba127d63251944faecb652b72aa5a6a2f2bae8270cb540c642b20a912f0a68aa
description: A key question that many customers consider is whether to rearchitect the modeling of orders in Revenue Cloud to better use new capabilities.
products:
  - Revenue Cloud
release: "264"
---
# Order Architecture Changes

A key question that many customers consider is whether to rearchitect the modeling of orders in Revenue Cloud to better use new capabilities.

## Customer Asset Lifecycle Management (CALM) in Revenue Cloud

Migrating subscriptions into the Customer Asset Lifecycle Management (CALM) model of Revenue Cloud typically requires the most upfront planning of any migration activity.

Each asset has related records that you must account for, such as [asset actions](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetaction.htm), [asset action sources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetactionsource.htm), [asset state periods](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetstateperiod.htm), [asset relationships](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetrelationship.htm). Every amendment, renewal, suspension, or cancellation creates an Asset Action record that chains through the asset's history. Sequence history chains correctly. Migrating records out of order can affect the lifecycle audit trail and your ability to process future amendments. Validate sequencing carefully in your sandbox before running a production migration. This sequential history chains provides a complete, auditable lifecycle record, and makes renewals, upsells, and mid-term changes simpler.

Companies that rearchitected their asset data model during the Revenue Cloud migration report better subscription management, cleaner renewal automation, and improved revenue visibility after go-live.

## Redesign of the Quote to Order Process

CPQ's quote-to-order process is typically linear, moving through configure, price, quote, approve, and order stages. Revenue Cloud's architecture enables a more flexible experience.

- Agentforce can generate a draft quote from a natural language description in seconds, reducing the time a sales rep spends in the UI.
- Dynamic pricing procedures replace stacked, sequentially ordered price rules, eliminating calculation delays that were a common pain point in CPQ.
- Screen flows and headless APIs enable guided selling experiences without requiring custom Apex.

Before migrating, audit every approval workflow in CPQ. Many companies find that approval rules implemented to work around CPQ's pricing limitations are no longer needed in Revenue Cloud. Simplify approval workflows before migration begins.

## Redesign of Renewals

Renewals are an area where many companies report significant operational overhead. Revenue Cloud's asset lifecycle model changes the renewal management flow.

- Assets managed in CALM automatically surface renewal dates, co-term opportunities, and upsell signals.
- Multi-year ramped deals, known as ramp deals in Revenue Cloud and MDQ in CPQ, have cleaner native support in Revenue Cloud.
- Cotermination of assets with contract end dates, term extension, renewal of expired assets, and early renewals have native support in Revenue Cloud, unlike CPQ.

After you make the required architecture and technical changes, understand the [automation level of your assets](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_automation_scope.htm&release=264.0.0&type=5 "Use this table to understand the level of automation for each data component during migration, and the data component that requires manual effort or expert review.") and then [migrate your asset data](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&release=264.0.0&type=5 "Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.").

#### See Also

- [Manage Orders in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_orders_in_revenue_lifecycle_management.htm&language=en_US)
- [Agentforce for Revenue Quote Management](https://help.salesforce.com/s/articleView?id=ind.qocal_agentforce_quote_mgmt.htm&language=en_US)
- [Amend, Renew, and Cancel Assets in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_assets_in_revenue_lifecycle_management.htm&language=en_US)
- [Manage Your CPQ Orders](https://help.salesforce.com/s/articleView?id=sales.cpq_manage_orders.htm&language=en_US)