---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51f550484f3472c6c1408b0599a51d5f09e10471d8d0e7f186066de7f300e217
title: Manage Inventory Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_manage_inventory_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_manage_inventory_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cfe49d4e0cd43c59a290745c18a8d71440ccb5c6adcf8b37532d0f90ab51fe6
description: Use Inventory Allocation to monitor allocation status, adjust quantities as needed, and ensure inventory is correctly reserved, released, or consumed based on business demand.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Inventory Allocation

Use Inventory Allocation to monitor allocation status, adjust quantities as needed, and ensure inventory is correctly reserved, released, or consumed based on business demand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

You can allocate inventory either manually or by using auto allocation, depending on your fulfillment needs.

- **Manual Allocation**: Use manual allocation for complex fulfillment scenarios, such as when inventory must be sourced from multiple warehouses to meet high-volume demand. This allows you to manually select multiple source locations and distribute the required quantity across them. For example, fulfilling an order of 350 units by allocating 150 units from Chicago and 200 units from Dallas.
- **Auto Allocation**: Use auto allocation for standard fulfillment scenarios where a single source location is already defined. The system suggests allocations based on preconfigured Product Fulfillment Locations. Auto-allocation supports only a single source location per destination.

- **[Allocate Inventory](https://help.salesforce.com/s/articleView?id=xcloud.aslm_allocate_inventory.htm&release=264.0.0&type=5)**  
    Allocating inventory allows users to soft reserve available stock for a specific demand source. Users can choose between auto allocation or manual allocation.
- **[Deallocate Inventory](https://help.salesforce.com/s/articleView?id=xcloud.aslm_deallocate_inventory.htm&release=264.0.0&type=5)**  
    Deallocating inventory releases previously reserved stock when it is no longer required. This can occur when an order is canceled, modified, or when allocated quantities need to be made available for other demand sources.
- **[Define Product Fulfillment Locations for Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_product_fulfillment_locations.htm&release=264.0.0&type=5)**  
    To ensure correct inventory sourcing, define fulfillment locations for each product and account combination.