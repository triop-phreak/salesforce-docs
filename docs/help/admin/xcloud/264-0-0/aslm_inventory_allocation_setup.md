---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82b65ffe70a741a931d5a084f53d0199e6722167f7ee9d7eac6b688710f54615
title: Inventory Allocation Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventory_allocation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d12fa27fc862539e55216b1cb9dc599502c3466c4212368d8eb5f100ab249863
description: Set up and configure Inventory Allocation to automate or manually manage the allocation of product items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Allocation Setup

Set up and configure Inventory Allocation to automate or manually manage the allocation of product items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note

- Inventory Allocation is currently enabled for serialized products only through APIs and is not enabled for batch products.
- Auto allocation is a UI driven feature. APIs are not yet available for the auto allocation workflow.

- **[Inventory Allocation Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_data_model.htm&release=264.0.0&type=5)**  
    The Inventory Allocation data model includes objects and fields that help you track inventory and manage allocations across inventory locations.
- **[Inventory Allocation Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_permissions.htm&release=264.0.0&type=5)**  
    Salesforce admins and inventory managers require specific permissions to configure, create, and manage inventory allocations.
- **[Enable Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_enable.htm&release=264.0.0&type=5)**  
    To set up and use Inventory Allocation, turn on Inventory Allocation in Setup.
- **[Add the Inventory Allocation Component to Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_add_component.htm&release=264.0.0&type=5)**  
    Add the Inventory Allocation component to Order and Work Order record pages, allowing users to view and trigger allocations for products available as line items. The Inventory Allocation component can be added to the record pages using the Lightning App Builder.