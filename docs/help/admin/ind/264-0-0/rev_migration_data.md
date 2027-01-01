---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f5f632a28c8a20aef3e6ff2946dc090c346771aa0caf1385d214f713ae6a86
title: Migrate Data to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d4535df0da1c4cb2ca46ce6a5862bad7f718e8c31f2ee85b9a12e515c15be9f
description: Learn how to migrate specific types of data to Revenue Cloud. Understand the migration approaches, procedures, and considerations, including related records and their dependencies.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Data to Revenue Cloud

Learn how to migrate specific types of data to Revenue Cloud. Understand the migration approaches, procedures, and considerations, including related records and their dependencies.

- **[Migrate Product Data to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_product_migration.htm&release=264.0.0&type=5)**  
    Migrating your product catalog from Salesforce CPQ to Revenue Cloud is more than a data transfer. It's an architectural evolution from a metadata-heavy configuration to an attribute-driven model. By transitioning to Revenue Cloud, you can eliminate catalog bloat, simplify bundle maintenance, and decouple how a product is defined from how it is sold.
- **[Migrate Asset Data to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&release=264.0.0&type=5)**  
    Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.
- **[Migrate Billing Data to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_billing_migration_flow.htm&release=264.0.0&type=5)**  
    If you were using your legacy system for billing and want to preserve the full billing history in Revenue Cloud, generate billing schedules and billing schedule groups for the previously billed periods in Revenue Cloud.