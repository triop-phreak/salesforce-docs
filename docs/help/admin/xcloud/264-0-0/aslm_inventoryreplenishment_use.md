---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0112ea961db665824e0382dac05f681035fe94789824ce95180ecb6024f7e9
title: Managing Inventory Replenishment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6b7b5d785e3b55fc102adea36e1268f08d873285bf6c6bd846afef7b258d4a9
description: Inventory managers track inventory levels, establish inventory replenishment policies, and manage the requests for products across inventory locations. Inventory replenishment policies define how product items are restocked when they reach a minimum stock level. Automated replenishment processes determine the product items to be restocked based on the replenishment policies. The policy with the most closely matching combination of product and location applies to a product item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Managing Inventory Replenishment

Inventory managers track inventory levels, establish inventory replenishment policies, and manage the requests for products across inventory locations. Inventory replenishment policies define how product items are restocked when they reach a minimum stock level. Automated replenishment processes determine the product items to be restocked based on the replenishment policies. The policy with the most closely matching combination of product and location applies to a product item.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note Existing replenishment policies continue to use Quantity On Hand unless you update the Replenishment Quantity Basis field. Review your policies to determine whether switching to Quantity Available better reflects stock that is actually usable, especially if you track unusable quantities through Goods Received Notes or Product Transfers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

- **[Create an Inventory Replenishment Policy](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_policy.htm&release=264.0.0&type=5)**  
    Inventory managers design inventory replenishment policies to define how product items are replenished when they reach predefined levels. Create policies at both a granular level, such as individual products at specific locations, and at a broader level, such as product categories across all locations. Inventory managers define the minimum quantity at which product items must be replenished and the maximum quantity until which product items can be replenished.
- **[CSV File Import for Inventory Replenishment Policies](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_import_csv.htm&release=264.0.0&type=5)**  
    Easily create, update, and upsert data for a large number of inventory replenishment policies by importing CSV files with the policy data. Prepare CSV files with policy data, import the files to Salesforce, map the CSV header columns to the Inventory Replenishment Policy object's fields, and track import operations.
- **[Define Product Fulfillment Locations for Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_product_fullfillment_locations.htm&release=264.0.0&type=5)**  
    Establish designated replenishment source locations for product items at particular locations, of particular products, or both by creating product fulfillment location records. A product item is replenished from the fulfillment location if it's covered by an inventory replenishment policy with the Product Fulfillment Location replenishment source location criterion. With designated replenishment source locations, businesses get better control, reliability, and scalability for their inventory replenishment operations.
- **[How Applicable Inventory Replenishment Policies Are Applied to Product Items](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_resolve_policy.htm&release=264.0.0&type=5)**  
    Inventory replenishment policies determine how and when to restock product items. The inventory replenishment policy that most closely matches a product item applies to the product item. If any policy doesn't exactly match a product item, then the applicable policy is determined through a systematic, hierarchical approach.