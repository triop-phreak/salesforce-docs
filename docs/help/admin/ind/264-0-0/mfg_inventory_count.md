---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3c77cfae2cd257f1a8505175f204bf6d67c0bab15954790bca35733e0e8f79
title: Set Up Inventory Count in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c408d70a525035d183abe2221e0bb23a331971a5d02e6b1d9d43f409b57dcfc3
description: Inventory Count lets inventory managers plan cycle counts and ad hoc counts across locations, and lets auditors count products with the Salesforce Field Service mobile app, so that system stock matches physical stock.
products:
  - Manufacturing
release: "264"
---
# Set Up Inventory Count in Manufacturing Cloud

Inventory Count lets inventory managers plan cycle counts and ad hoc counts across locations, and lets auditors count products with the Salesforce Field Service mobile app, so that system stock matches physical stock.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17396e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">To turn on Inventory Count:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">To create inventory count plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">Inventory Count Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">To perform inventory counts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17396e72 ">Inventory Count User permission set AND Field Service Mobile</td>

          </tr>
        </tbody>
      </table>

**Use case:** Each quarter, the inventory manager plans a cycle count of high-value spare parts at three warehouses. Auditors count the parts with the mobile app, and the manager reviews discrepancies and count accuracy.

1. Turn on Inventory Count.
    
    See [Enable Inventory Count](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_enable.htm&type=5&language=en_US).
2. Assign the Inventory Count Manager permission set to admins and inventory managers, and the Inventory Count User permission set to auditors.
    
    See [Assign Permissions for Inventory Count](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_permission_set.htm&type=5&language=en_US).
3. Set up the Salesforce Field Service mobile app for auditors.
    
    See [Set Up Field Service App](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_field_service_app.htm&type=5&language=en_US).
4. Define the location hierarchy for the warehouses and locations that you count.
    
    See [Define Location Hierarchy](https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_location_hierarchies_for_inventory_management.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Inventory Count](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_parent.htm&type=5&language=en_US)
- [Inventory Count Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_workflow.htm&type=5&language=en_US)
- [Create Inventory Count Plans](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_create_plan.htm&type=5&language=en_US)