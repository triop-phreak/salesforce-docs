---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a07f4cfcaf62b6567891597159525b21ad93ffd2a122bbeeef6616a5db9af4b3
title: Assortment Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_assortment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb87f2d12a897c1d37e0d9e3c3fbba7a8b111a71965b8eaabc473e5437f11f74
description: An assortment defines the products a store carries and their targets, such as target price and target facing. Use listing modules to set format-specific targets for the same product, and configure assortments in the Retail Execution Planner app.
products:
  - Consumer Goods
release: "264"
---
# Assortment Setup

An assortment defines the products a store carries and their targets, such as target price and target facing. Use listing modules to set format-specific targets for the same product, and configure assortments in the Retail Execution Planner app.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This topic applies to the Consumer Goods Cloud Enhanced Platform Data Model. If you use a different data model, or you aren't sure which one your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

- **[Create an Assortment](https://help.salesforce.com/s/articleView?id=ind.cgre_create_an_assortment.htm&release=264.0.0&type=5)**  
    An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers. The assortments you create on the desktop can be used in the mobile app as well.
- **[Add an Account to an Assortment](https://help.salesforce.com/s/articleView?id=ind.cgre_add_an_account_to_an_assortment.htm&release=264.0.0&type=5)**  
    To make an assortment available to an account, add it to the assortment.
- **[Add Products to an Assortment](https://help.salesforce.com/s/articleView?id=ind.cgre_add_products_to_an_assortment.htm&release=264.0.0&type=5)**  
    On an assortment record, use the Products tab to add products, configure listing modules, and set targets.
- **[Configure Listing Modules](https://help.salesforce.com/s/articleView?id=ind.cgre_configure_listing_modules.htm&release=264.0.0&type=5)**  
    Add listing modules when you need to define different targets for the same product across different store formats.
- **[Set Targets Per Product and Listing Module](https://help.salesforce.com/s/articleView?id=ind.cgre_set_targets_per_product_and_listing_module.htm&release=264.0.0&type=5)**  
    After the listing modules are configured, each product on the assortment repeats once per applicable module:
- **[Customize the Products Grid](https://help.salesforce.com/s/articleView?id=ind.cgre_customize_the_products_grid.htm&release=264.0.0&type=5)**  
    You can configure additional columns (attributes) on the Products grid, from related objects, without custom development. Attribute configuration is specific to an assortment type and an attribute configured for one assortment type doesn't appear on assortments of a different type.