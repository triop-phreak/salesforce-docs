---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 447e784b041104e89a3fd06c00a75b3592f97f096c1d6f4254ddd341fcdf2805
title: Set Up Inventory Allocation in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ddc228a4ccb868d937c0dd2577b1a589b12c6ad644fa7455413bc61fca8ca25
description: Inventory Allocation soft-reserves inventory for demand such as sales orders and work orders, while keeping visibility into on-hand, allocated, and available inventory, so that stock isn’t overcommitted even during high-volume transactions.
products:
  - Manufacturing
release: "264"
---
# Set Up Inventory Allocation in Manufacturing Cloud

Inventory Allocation soft-reserves inventory for demand such as sales orders and work orders, while keeping visibility into on-hand, allocated, and available inventory, so that stock isn’t overcommitted even during high-volume transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46082e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">To turn on Inventory Allocation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">Customize Application AND System Administrator profile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">To allocate and deallocate inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">Inventory Allocation User, Inventory Search and Transfer, and Criteria-Based Search and Filter permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">For partner users to manage allocations in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46082e69 ">Inventory Allocation for Experience Cloud, Inventory Search for Experience Cloud, and Criteria-Based Search and Filter for Experience Cloud permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A spare parts order and an urgent work order both need the same pump seals. The order manager allocates seals to each from different warehouses, so both can be fulfilled and available stock stays accurate.

1. Review the inventory allocation data model and permissions, and assign the permission sets.
    
    See [Inventory Allocation Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_data_model.htm&type=5&language=en_US).
    
    See [Inventory Allocation Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_permissions.htm&type=5&language=en_US).
2. Turn on Inventory Allocation.
    
    See [Enable Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_enable.htm&type=5&language=en_US).
3. Add the Inventory Allocation component to the record pages for orders and work orders.
    
    See [Add the Inventory Allocation Component to Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_add_component.htm&type=5&language=en_US).
4. Define the product fulfillment locations that inventory can be allocated from.
    
    See [Define Product Fulfillment Locations for Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_product_fulfillment_locations.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Inventory Allocation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation.htm&type=5&language=en_US)
- [Inventory Allocation Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventory_allocation_workflow.htm&type=5&language=en_US)