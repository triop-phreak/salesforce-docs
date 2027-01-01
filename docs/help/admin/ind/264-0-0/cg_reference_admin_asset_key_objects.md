---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf1fb699152f9afd5074491fb4407971c319f3c65d8f2150c838d13ffacc5aa7
title: Assets and Point of Sale Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_asset_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_asset_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fb9f8e4acf0eb754244ddb88872bd39bcb7e2d12e188df1407a0e204477646d
description: Manage assets by using Asset and Point of Sale (POS) objects and relationships.
products:
  - Consumer Goods
release: "264"
---
# Assets and Point of Sale Key Objects

Manage assets by using Asset and Point of Sale (POS) objects and relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects to manage assets and POS.

![Objects under Asset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_asset_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Account | Account | Information on customers with whom you conduct business. An account can be a retailer, distributor, wholesaler, or consumer. |
| Asset | Asset | Manufacturers can place items of value, such as a fridge or coolant at customers' locations to stock perishable items or products based on specific conditions. You can regularly track assets to evaluate their condition. |
| Asset Audit | cgcloud\_\_Asset\_Audit\_\_c | Information about the condition of an asset at the customer location. Sales reps can verify the asset’s condition during store visits and raise a customer task for repair or replacement. |
| Asset Template | cgcloud\_\_Asset\_Template\_\_c | Characteristics that you require to create an asset of a specific type. For example, single doors, multiple doors, or mini-fridges are templates to create an asset-type refrigerator. |
| Customer Task | cgcloud\_\_Account\_Task\_\_c | Customer-specific tasks such as repair, replacement, or service for an asset that you create during asset audit. |
| POS | cgcloud\_\_POS\_\_c | Location (other than primary shelf) within the retail store where users place products for promotion or to increase sales. For example: shelf, sales counter, freezer, or vending machine. |
| POS Template | cgcloud\_\_POS\_Template\_\_c | A template that creates and defines the type of Point of Sale. For example: premium beverages or snack shelves. |
| Sales Organization | cgcloud\_\_Sales\_Organization\_\_c | Business segments that you use to structure your data and business processes by your organizational unit. You can base business segmentation on geographical territories, product division, or account team. |