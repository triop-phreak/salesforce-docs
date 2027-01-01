---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 411536bfd5bfb29016c5cd1088db8f6bd0a41bc92bca2281af110e2d0fb066d7
title: Master Data Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_master_data_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_master_data_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abac9f1e1a33223949c20dc7613cd1f95f86dfb5bf59895173467fb31228c6c9
description: Configure the Internal Organization Unit (IOU), product, customer, and field-team data that Retail Execution uses.
products:
  - Consumer Goods
release: "264"
---
# Master Data Management

Configure the Internal Organization Unit (IOU), product, customer, and field-team data that Retail Execution uses.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This topic applies to the Consumer Goods Cloud Enhanced Platform Data Model. If you use a different data model, or you aren't sure which one your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Complete the setup in dependency order so that products, stores, territories, and assortments are available to users.

- **[Set Up Internal Organization Units and Users](https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_internal_organization_units_and_users.htm&release=264.0.0&type=5)**  
    An internal organization unit (IOU) represents an organizational unit in your business. Associate users with an IOU to make them available to Retail Execution.
- **[Set Up the Product Catalog](https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_the_product_catalog.htm&release=264.0.0&type=5)**  
    Create the catalog, categories, products, and units of measure before assigning products to assortments.
- **[Create Retail Listing Modules](https://help.salesforce.com/s/articleView?id=ind.cgre_create_retail_listing_modules.htm&release=264.0.0&type=5)**  
    If you classify stores by format, create retail listing modules before you create store classifications. You can define modules for different store sizes.
- **[Create Accounts and the Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.cgre_create_accounts_and_the_account_hierarchy.htm&release=264.0.0&type=5)**  
    Create an account for each customer organization and store. Link the accounts to IOUs and define the relationships between hierarchy levels.
- **[Set Up Territories and Account Team Assignments](https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_territories_and_account_team_assignments.htm&release=264.0.0&type=5)**  
    Use Enterprise Territory Management to organize sales coverage and assign users and accounts to territories.
- **[Create and Assign Assortments](https://help.salesforce.com/s/articleView?id=ind.cgre_create_and_assign_assortments.htm&release=264.0.0&type=5)**  
    Create assortments after the product catalog, listing modules, and account hierarchy are in place.
- **[Register Store Assets](https://help.salesforce.com/s/articleView?id=ind.cgre_register_store_assets.htm&release=264.0.0&type=5)**  
    Register assets on the store account when you want field users to track them during visits.