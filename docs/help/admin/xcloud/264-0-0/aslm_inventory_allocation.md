---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98454688ba38c47ca15892b02fb0cf87f2cbae1042bde8aa54c03895d007b9cd
title: Inventory Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventory_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e63da23468218645988998cf63e849cd93733122ef49bd8e9d803e2bbf92d6b3
description: Inventory Allocation enables organizations to soft reserve inventory for diverse demand sources such as Sales Orders and Work Orders, while maintaining visibility into on-hand, allocated, and available inventory. It ensures inventory is reserved, prevents over commitment, and provides accurate inventory visibility even during high-volume, concurrent transactions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Allocation

Inventory Allocation enables organizations to soft reserve inventory for diverse demand sources such as Sales Orders and Work Orders, while maintaining visibility into on-hand, allocated, and available inventory. It ensures inventory is reserved, prevents over commitment, and provides accurate inventory visibility even during high-volume, concurrent transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note Inventory allocations are soft reservations. The system doesn't prevent allocated quantities from being used in other processes, such as product transfers. Those transactions consider only the Quantity on Hand.

- **[Inventory Allocation Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_workflow.htm&release=264.0.0&type=5)**  
    Salesforce admins enable and configure Inventory Allocation by turning on required features, assigning user permissions, and adding the Inventory Allocation component to Order and Work Order record pages. Order managers create inventory allocations, define product fulfillment locations to automate source selection, and track allocations on product item records.
- **[Inventory Allocation Setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_setup.htm&release=264.0.0&type=5)**  
    Set up and configure Inventory Allocation to automate or manually manage the allocation of product items.
- **[Manage Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_manage_inventory_allocation.htm&release=264.0.0&type=5)**  
    Use Inventory Allocation to monitor allocation status, adjust quantities as needed, and ensure inventory is correctly reserved, released, or consumed based on business demand.