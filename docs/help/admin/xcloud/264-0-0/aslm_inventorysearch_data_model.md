---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3024d06fbf3416eae4f6c41f67f9065090e09fcd7227f06ca3887167804830
title: Inventory Search and Transfer Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorysearch_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88093ff2a6a0904f194c263a5c0e80908be9d3c9c1563533f1da643778236e0f
description: The Inventory Search and Transfer data model includes objects and fields that you can use to store information about your inventory, inventory locations, and accounts, and build a search experience for your inventory.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Search and Transfer Data Model

The Inventory Search and Transfer data model includes objects and fields that you can use to store information about your inventory, inventory locations, and accounts, and build a search experience for your inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Data model showing objects related to inventory search and transfer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/inventorysearch_data_model.png)

Product Inventory Searchable Field

A dataset on inventory information that's the basis for searching product inventory. Contains multiple fields from Product Item and related objects.

Product

A stock-keeping unit in the product portfolio, such as a product model and a part type. A product has a commercial value and can be sold to a customer.

Product Item

The stock of a product at a particular location. A product item is associated with an inventory location, such as a warehouse or a distribution lot, and a product. A product item tracks quantity for a product at a location, including quantity on hand, allocated, unusable, and available. Unusable quantities can be broken down further by type using Product Item Quantity Detail records, and related transactions are tracked in Product Item Additional Transaction.

Inventory Operation

A record that groups one or more related product transfers into a single logical inventory movement. An inventory operation captures the source location, destination location, and operation type shared by the movement; each related product transfer captures the item-level detail.

Production Batch

A batch identifier for a product, used to group and track inventory that's managed by batch rather than individually.

Product Batch Item

The stock of a production batch at a particular location. A product batch item is associated with an inventory location and a production batch. Tracks quantity on hand, allocated, unusable, and available for a specific batch at a location.

Product Item Quantity Detail

Tracks a breakdown of a product item's unusable quantity by type (for example, part of the quantity is damaged and part is expired).

Product Batch Item Quantity Detail

Tracks the same quantity breakdown by type for a product batch item.

Product Item Additional Transaction

Records transactions affecting a product item's or product batch item's quantity state (such as Unusable). Includes Transaction Type, Transaction Status, Transaction Date, and Quantity, along with Product Item State and Unusable Quantity Type.

Business Brand

A business brand under which a company sells its products. A business brand differentiates products by product usage or market segment.

Location

A location where your company works, such as an inventory location.

Associated Location

A link between an account and a location.

Account

An individual account, which is an organization or person involved with your company.