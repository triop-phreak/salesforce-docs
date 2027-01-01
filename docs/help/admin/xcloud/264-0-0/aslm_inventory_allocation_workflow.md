---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d1309c346c4cf8f17ae7b5db7e47cb6ea3d26267775eebacd640a71189259fe
title: Inventory Allocation Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventory_allocation_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f2733bed800b642dc1d1bc8904999643ea6851fc674c3bcd58ae501e820eafc
description: Salesforce admins enable and configure Inventory Allocation by turning on required features, assigning user permissions, and adding the Inventory Allocation component to Order and Work Order record pages. Order managers create inventory allocations, define product fulfillment locations to automate source selection, and track allocations on product item records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Allocation Workflow

Salesforce admins enable and configure Inventory Allocation by turning on required features, assigning user permissions, and adding the Inventory Allocation component to Order and Work Order record pages. Order managers create inventory allocations, define product fulfillment locations to automate source selection, and track allocations on product item records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

## Salesforce Admin

Salesforce admins configure and enable Inventory Allocation.

- Enable Inventory Search and Transfer
- Enable Inventory Allocation
- Add the Inventory Allocation component to Order and Work Order record pages using the Lightning App Builder.
- Assign required user permissions to the appropriate users.

To help your partner users allocate inventory, set up an Experience Cloud site. To learn more, see [Experience Cloud](https://help.salesforce.com/s/articleView?id=sf.networks_overview.htm&language=en_US&type=5).

## Order Manager

Order managers create and track inventory allocations.

- Create inventory allocations directly from demand records such as orders.
- Track and modify the allocated inventory.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note Ensure Product Fulfillment Locations are defined to automate the determination of source locations for allocations. Currently, you can only mention one inventory source location if you are using auto allocation. If you want to select multiple locations at once, you need to use the Manual allocation process.