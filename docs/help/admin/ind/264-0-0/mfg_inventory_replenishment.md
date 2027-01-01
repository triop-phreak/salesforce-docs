---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08be660939ee77108329f7b072a747ead57a883edd4977c5dde3a5ed14aeeebb
title: Set Up Inventory Replenishment in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_replenishment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_replenishment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d079607ef72cf08221952bd08cbd8999625e69fea2ca6fb0878422fd05e7fd0
description: Inventory Replenishment automates the restocking of product items when they reach predefined thresholds. Inventory managers set policies that define how items are restocked, where from, and by how much, and an automated process applies them.
products:
  - Manufacturing
release: "264"
---
# Set Up Inventory Replenishment in Manufacturing Cloud

Inventory Replenishment automates the restocking of product items when they reach predefined thresholds. Inventory managers set policies that define how items are restocked, where from, and by how much, and an automated process applies them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51315e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51315e72 ">To turn on Inventory Replenishment and build the automated process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51315e72 ">Inventory Replenishment permission set AND Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51315e72 ">To create inventory replenishment policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51315e72 ">Inventory Replenishment permission set</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer wants every service van to carry at least five filter kits. A replenishment policy raises a product request from the regional warehouse whenever a van’s stock drops below five.

1. Review the inventory replenishment data model.
    
    See [Inventory Replenishment Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_data_model.htm&type=5&language=en_US).
2. Turn on Inventory Replenishment.
    
    See [Enable Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_enable.htm&type=5&language=en_US).
3. Assign the Inventory Replenishment permission set.
    
    See [Assign Permissions for Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_permission_set.htm&type=5&language=en_US).
4. Customize the page layouts for replenishment objects.
    
    See [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_page_layout.htm&type=5&language=en_US).
5. Build the automated process that finds product items to replenish and applies policies.
    
    See [Build an Automated Process](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_flow.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_parent.htm&type=5&language=en_US)
- [Inventory Replenishment Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_workflow.htm&type=5&language=en_US)
- [Create Inventory Replenishment Policies](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_policy.htm&type=5&language=en_US)