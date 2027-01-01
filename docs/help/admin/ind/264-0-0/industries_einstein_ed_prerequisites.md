---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f055aa61cfc5db324b873cab8978f47ff8506981575d9d940b5cd6a6c43e4cfa
title: Prerequisites for Einstein Discovery Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 250c14162488b37670d35a688635de7c819e3c86b705804131e43488f6c86034
description: Irrespective of whether you use external data or data from the Consumer Goods Cloud schema, configure the required objects before you use the templates to load the data and generate predictions.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Einstein Discovery Predictions

Irrespective of whether you use external data or data from the Consumer Goods Cloud schema, configure the required objects before you use the templates to load the data and generate predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

- If you use the Consumer Goods Cloud schema, configure these objects in CRM Analytics.
    - Account
    - ProductCatalog
    - ProductCategory
    - Product2
    - ProductCategoryProduct
    - RetailLocationGroup
    - RetailStore
    - Visit
    - Promotion
    - PromotionProduct
    - PromotionChannel
    - RetailVisit
    - StoreProduct
- If you use an external object, configure and prepare the Point of Sales schema.
- If you use the Point of Sales data in [CSV format](https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_create.htm&type=5&language=en_US), upload the CSV file to your Salesforce org to create a dataset. If you are creating the app for the second time or later, use the same dataset that you created from the CSV file, which you uploaded earlier.
    
    Ensure that the data in your CSV file contains these fields.

 
| Field Name | Description |
| --- | --- |
| Product ID | Maps to a valid record in the product object. |
| Store ID | Maps to a valid record in the retail store object. |
| Year Week | Format of the business year and week: yyyyww. |
| Revenue | Revenue details of the product (product\_id) in the store (store\_id) during the given year and week (yyyyww). |
| Sales Unit | Number of units of the product (product\_id) sold in the store (store\_id) during the given year and week (yyyyww). |