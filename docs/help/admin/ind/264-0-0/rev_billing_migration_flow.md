---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f33925464b835ec93672424d363645cc448fe3de1d9dbbf552cc0aad61a49d2
title: Migrate Billing Data to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_billing_migration_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_billing_migration_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a0cf5c2e812bd76541d7f2ad0217847d3dc9f5cca20306393be9e2aa145993e
description: If you were using your legacy system for billing and want to preserve the full billing history in Revenue Cloud, generate billing schedules and billing schedule groups for the previously billed periods in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Billing Data to Revenue Cloud

If you were using your legacy system for billing and want to preserve the full billing history in Revenue Cloud, generate billing schedules and billing schedule groups for the previously billed periods in Revenue Cloud.

Before you use any of these methods to generate billing schedules and billing schedule groups, consider disabling existing downstream integrations or tax configurations in Revenue Cloud if they have already occurred in your previous systems.

This flowchart shows the different methods using which you can generate billing schedules and billing schedule groups for historical transactions in Revenue Cloud.

![Business process for generating billing schedules and billing schedule groups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/billing_migration_from_migrated_orders_process.png)

## Method 1: Automate Generation from Historical Orders

Use this method to generate billing schedules and billing schedule groups automatically by migrating and activating orders from your legacy system.

1. [Migrate historical orders to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders.htm&type=5&language=en_US).
2. To automatically generate billing schedules and billing schedule groups, activate these types of migrated orders in the sequence they occurred.
    
    - New-sale orders
    - Amended orders
    - Renewed orders
    - Canceled orders
    
    Activating orders in this chronology ensures accurate generation of billing schedules and billing schedule groups.

## Method 2: Use Create Standalone Billing Schedules API

You can use Create Standalone Billing Schedules API to create billing schedules and billing schedule groups from historical orders, assets linked to Revenue Cloud orders, or external assets.

See [Create Standalone Billing Schedules API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules_from_any_transaction.htm), that’s available with the Revenue Cloud Billing license.

## Method 3: Use sObject APIs

You can use sObject APIs to manually create billing schedules and billing schedule groups. If you brought in assets, you can also use the sObject APIs to create billing schedules and billing schedule groups from assets. To get the required permissions for these processes, contact Salesforce Support.

See [Create a Record](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_create.htm).

## Manage Posted Invoices and Settlements

After you generate billing schedules and billing schedule groups, generate posted invoices and migrate any unsettled transactions.

1. To generate invoices from billing schedules and groups for historical periods, use [Invoice Creation API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_invoices_from_billing_schedules.htm) and use the targetDate property to specify the dates for previously billed periods.
    
    Generating invoices prevents future invoice batch runs from processing these billing schedules.
2. If you don’t need these invoices, you can delete them.
3. Optionally, use sObject APIs to migrate any credit memos, debit memos, or payments that haven't been settled in your previous system.