---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ead94f84fb6e7d9912e996637edf654b10f70f3bf27e941371f200d5095d62c6
title: Managing and Performing Inventory Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorycount_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4b6e5914d0f14d5ff3899a8b1450b019567431b6a7b9e3d2c364cc54d7efd00
description: Inventory count managers plan and schedule inventory counts by creating inventory count plans. They add product items to be counted to count plans and assign them to inventory auditors. Inventory auditors perform counts for serialized and non-serialized products at designated inventory locations by using the Salesforce Field Service mobile app. Inventory managers can track count progress and captured quantities.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Managing and Performing Inventory Counts

Inventory count managers plan and schedule inventory counts by creating inventory count plans. They add product items to be counted to count plans and assign them to inventory auditors. Inventory auditors perform counts for serialized and non-serialized products at designated inventory locations by using the Salesforce Field Service mobile app. Inventory managers can track count progress and captured quantities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

- **[How Inventory Count Information Is Represented](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_data_model.htm&release=264.0.0&type=5)**  
    Inventory count records store information about your inventory, inventory count plans, and counted inventory at inventory locations. Different records represent different aspects of the inventory count lifecycle, such as activities to count products at designated locations, the schedules of counting sets of products, and the serial numbers of counted products.
- **[Create an Inventory Count Plan](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_create_plan.htm&release=264.0.0&type=5)**  
    Inventory managers can create cycle and ad hoc inventory counts for different inventory locations. Schedule count plans for different locations based on your operational needs, regulatory requirements, and business cycles. To reduce administrative overhead, you can use Location Hierarchies to perform inventory counts across hierarchical structures, such as warehouses or service fleets, without creating separate plans for each room, aisle, or vehicle belonging to the location for which the inventory plan was created. Set a schedule for counts for a plan by specifying when counts start and end, how often counts occur, and the window for performing each count. The schedules of inventory count plans determine the schedules of inventory count assessments.
- **[Add Product Items to an Inventory Count Plan](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_add_product_items_to_plan.htm&release=264.0.0&type=5)**  
    Inventory managers can easily add product items to inventory count plans and assign the inventory auditors to count the product items. For each set of product items added to a count plan, inventory managers define if the count is a blind count and provide count instructions to auditors. After product items are added to count plans, Inventory Count Plan Item records are created. These records are created or updated: Inventory Count Assessment and Inventory Count Product Item.
- **[Perform Inventory Count by Using Salesforce Field Service Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_count_products.htm&release=264.0.0&type=5)**  
    Inventory auditors can record inventory counts for serialized and non-serialized products at inventory locations by using the Salesforce Field Service mobile app. Quickly capture counts by entering count details or scanning product barcodes. Note the reasons for count discrepancies and key instructions, observations, or contextual details. If you count products in batches, or if the counting is interrupted, save your count progress intermittently and resume your count later.