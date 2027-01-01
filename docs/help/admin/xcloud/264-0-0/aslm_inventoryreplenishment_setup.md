---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dc59cfc4a9294376c4947c15a97a2088c593cd9d169862884a5ec6992b60b18
title: Inventory Replenishment Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfbee60a84c61f944397088ae1b8dfd1a48031761cc686b0b6d0024f571524ac
description: Set up and configure Inventory Replenishment to automate the replenishment of product items based on inventory replenishment policies. Turn on Inventory Replenishment in Setup, and grant users the required permissions. Build an automated inventory replenishment process by using a predefined flow and a predefined batch job definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Replenishment Setup

Set up and configure Inventory Replenishment to automate the replenishment of product items based on inventory replenishment policies. Turn on Inventory Replenishment in Setup, and grant users the required permissions. Build an automated inventory replenishment process by using a predefined flow and a predefined batch job definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

- **[Inventory Replenishment Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_data_model.htm&release=264.0.0&type=5)**  
    The Inventory Replenishment data model includes objects and fields that you can use to track your inventory, manage inventory replenishment policies, and monitor product requests across inventory locations.
- **[Enable Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_enable.htm&release=264.0.0&type=5)**  
    To set up and use Inventory Replenishment, turn on Inventory Replenishment in Setup.
- **[Inventory Replenishment Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_permission_set.htm&release=264.0.0&type=5)**  
    Salesforce admins and inventory managers require permissions to build an automated replenishment process, create inventory replenishment policies, and manage product requests.
- **[Customize Product Item Page Layout for Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_page_layout.htm&release=264.0.0&type=5)**  
    Help inventory managers easily identify the applicable replenishment policy for each product item by adding the Applicable Inventory Replenishment Policy related list on the product item record page.
- **[Automated Inventory Replenishment Process](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_flow.htm&release=264.0.0&type=5)**  
    Build an inventory replenishment process that automatically replenishes product items based on their applicable inventory replenishment policies. Use a preconfigured batch job definition and create a flow to schedule and invoke the replenishment process.